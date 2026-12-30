/** Keeps the 3D scene in step with the game. Reads the game, never changes it. */
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { FullScreenQuad, Pass } from 'three/examples/jsm/postprocessing/Pass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { ENEMIES, TOWERS, type EnemyKind, type TowerKind } from '../engine/data'
import { canBuild, routeFrom, type Game, type GameEvent, type Tower } from '../engine/game'
import { BEACON_TIP } from './buildings'
import { buildIsland, CITADEL, type Island } from './island'
import { Pacer } from './pace'
import { PALETTES } from './palette'
import { environment } from './sky'
import { prepareGrain } from './textures'
import { animateEnemy, beaconModel, enemyModel, riftModel, towerModel, type EnemyModel, type TowerModel } from './models'
import { Fx } from './fx'
import { gust, moveAir } from './surface'
import { box, ico, mat, mesh } from './kit'

export interface Cell { c: number; r: number }

const TOWER_SIZE = 1.25
const ENEMY_SIZE = 1.3
const AZIMUTH = 0.46
const ELEVATION = 0.76

/**
 * Draws the scene. Only this step is anti-aliased: smoothing every later step as
 * well, as the stock composer does, took more time than the scene itself.
 */
class ScenePass extends Pass {
  private smooth = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 })
  private copy = new FullScreenQuad(new THREE.ShaderMaterial({
    uniforms: { from: { value: this.smooth.texture } }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'varying vec2 vUv; uniform sampler2D from; void main() { vec4 c = texture2D(from, vUv); // one bad pixel would spread through the glow and black out the screen\n gl_FragColor = dot(c.rgb, vec3(1.0)) < 1e4 ? c : vec4(0.0, 0.0, 0.0, 1.0); }',
  }))
  constructor(private scene: THREE.Scene, private camera: THREE.Camera) {
    super()
    this.needsSwap = false
  }
  setSize(w: number, h: number) { this.smooth.setSize(w, h) }
  render(renderer: THREE.WebGLRenderer, _: THREE.WebGLRenderTarget, read: THREE.WebGLRenderTarget) {
    renderer.setRenderTarget(this.smooth)
    renderer.clear()
    renderer.render(this.scene, this.camera)
    renderer.setRenderTarget(read)
    this.copy.render(renderer)
  }
}

/** Lens and film: soft focus towards the edges, warm lights, cool shadows, a little grain. */
const lens = {
  uniforms: { tDiffuse: { value: null as THREE.Texture | null }, texel: { value: new THREE.Vector2() }, seed: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 texel; uniform float seed; varying vec2 vUv;
    void main() {
      float blur = smoothstep(0.24, 0.52, abs(vUv.y - 0.5)) * 2.4;
      vec3 c = vec3(0.0);
      float total = 0.0;
      if (blur < 0.05) { c = texture2D(tDiffuse, vUv).rgb; total = 1.0; }
      else for (int i = -3; i <= 3; i++) {
        for (int j = -1; j <= 1; j++) {
          float w = 1.0 - abs(float(i)) * 0.2 - abs(float(j)) * 0.25;
          c += texture2D(tDiffuse, vUv + vec2(float(j), float(i)) * texel * blur).rgb * w;
          total += w;
        }
      }
      gl_FragColor = vec4(c / total, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      c = gl_FragColor.rgb;
      float light = dot(c, vec3(0.3, 0.59, 0.11));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.42);
      c *= mix(vec3(0.93, 0.98, 1.09), vec3(1.05, 1.0, 0.93), smoothstep(0.1, 0.75, light));
      float vignette = smoothstep(1.0, 0.3, length((vUv - 0.5) * vec2(1.05, 0.95)));
      c *= mix(0.5, 1.0, vignette);
      c += (fract(sin(dot(gl_FragCoord.xy + seed, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.022;
      gl_FragColor = vec4(c, 1.0);
    }`,
}

interface TowerView extends TowerModel { level: number; recoil: number; age: number; dropped: boolean }
interface EnemyView extends EnemyModel { bar: THREE.Group; fill: THREE.Mesh; lastHp: number; pop: number }

const ghostly = new Map<THREE.Material, THREE.Material>()
/** The see-through twin of a material. Made once: a new one per move would rebuild its shader. */
function seeThrough(source: THREE.Material): THREE.Material {
  let m = ghostly.get(source)
  if (!m) {
    m = source.clone()
    m.onBeforeCompile = source.onBeforeCompile
    m.customProgramCacheKey = source.customProgramCacheKey
    m.transparent = true
    m.opacity = 0.55
    ghostly.set(source, m)
  }
  return m
}

/** color of the pieces a creature breaks into */
const BODY: Record<EnemyKind, number> = {
  drifter: 0x5a3f7c, skitter: 0xa8325f, bulwark: 0x6b6588, splitter: 0xff86c2, mote: 0xff86c2, gale: 0x5f8ad8, mender: 0x2f6b55, tempest: 0x4a3a78,
}

/** the visitor asked their system for less movement */
const still = matchMedia('(prefers-reduced-motion: reduce)')

export class View {
  private readonly renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.OrthographicCamera(-10, 10, 6, -6, 0.1, 200)
  private composer: EffectComposer
  private readonly bloom: UnrealBloomPass
  private readonly tilt: ShaderPass
  private sun = new THREE.DirectionalLight(0xffffff, 2)
  private hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 1)
  private lamps: THREE.PointLight[] = []

  private game!: Game
  private island: Island | null = null
  private world = new THREE.Group()
  private fx = new Fx()
  private towers = new Map<number, TowerView>()
  private enemies = new Map<number, EnemyView>()
  private shots = new Map<number, THREE.Object3D>()
  private beacon = beaconModel()
  private rifts: ReturnType<typeof riftModel>[] = []
  private readonly routeMesh: THREE.InstancedMesh
  private readonly previewMesh: THREE.InstancedMesh
  private road: THREE.Vector3[][] = []
  private preview: THREE.Vector3[][] = []
  private ghost: THREE.Group | null = null
  private ghostKey = ''
  private readonly cursor: THREE.Mesh
  private readonly range: THREE.Group
  private layoutKey = ''
  private t = 0
  private shake = 0
  private punch = 0
  /** one light is kept free for muzzle flashes and explosions */
  private flash = new THREE.PointLight(0xffa050, 0, 6, 1.5)
  private pacer = new Pacer(Math.min(devicePixelRatio, 1.6))
  private lastFrame = 0
  private warm = false
  /** models still to be drawn once, hidden inside the island: a graphics chip finishes a shader on its first use */
  private unseen: THREE.Object3D[] = []
  private aiming = 0
  private camHome = new THREE.Vector3()
  /** size of one grid cell on screen, in pixels */
  cellPixels = 40
  private insets = { top: 90, bottom: 110, left: 0 }
  private barBg = new THREE.MeshBasicMaterial({ color: 0x14102a, depthTest: false, transparent: true, opacity: 0.85 })
  private barFg = new THREE.MeshBasicMaterial({ color: 0xff3d7f, depthTest: false, transparent: true, toneMapped: false })
  private barBoss = new THREE.MeshBasicMaterial({ color: 0xffc65c, depthTest: false, transparent: true, toneMapped: false })
  private barGeo = new THREE.PlaneGeometry(1, 1)

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(this.pacer.ratio)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05

    prepareGrain(this.renderer)
    this.sun.castShadow = true
    this.sun.shadow.mapSize.set(2048, 2048)
    Object.assign(this.sun.shadow.camera, { left: -13, right: 13.5, top: 13, bottom: -11, near: 1, far: 48 })
    this.sun.shadow.bias = -0.0006
    this.sun.shadow.normalBias = 0.025
    this.sun.shadow.radius = 3
    this.scene.add(this.sun, this.hemi)
    // a fixed pool: adding lights later would rebuild every shader
    this.scene.add(this.flash)
    for (let i = 0; i < 8; i++) {
      const lamp = new THREE.PointLight(0xffffff, 0, 4.5, 1.6)
      this.lamps.push(lamp)
      this.scene.add(lamp)
    }

    const arrow = new THREE.BufferGeometry()
    arrow.setAttribute('position', new THREE.Float32BufferAttribute([
      0.17, 0, 0, -0.08, 0, -0.14, -0.02, 0, 0, 0.17, 0, 0, -0.02, 0, 0, -0.08, 0, 0.14,
    ], 3))
    const chevrons = (color: number, opacity: number) => {
      const im = new THREE.InstancedMesh(arrow, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }), 500)
      im.frustumCulled = false
      im.count = 0
      return im
    }
    this.routeMesh = chevrons(0xff5c95, 0.8)
    this.previewMesh = chevrons(0xfff2b0, 0.95)

    this.cursor = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.94), new THREE.MeshBasicMaterial({ color: 0x31e6d0, transparent: true, opacity: 0.4, depthWrite: false }))
    this.cursor.rotation.x = -Math.PI / 2
    this.cursor.visible = false

    this.range = new THREE.Group()
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshBasicMaterial({ color: 0x9f7bff, transparent: true, opacity: 0.14, depthWrite: false }))
    const edge = new THREE.Mesh(new THREE.RingGeometry(0.975, 1, 64), new THREE.MeshBasicMaterial({ color: 0xd9ccff, transparent: true, opacity: 0.85, depthWrite: false }))
    disc.rotation.x = edge.rotation.x = -Math.PI / 2
    this.range.add(disc, edge)
    this.range.visible = false

    this.composer = new EffectComposer(this.renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false }))
    this.composer.addPass(new ScenePass(this.scene, this.camera))
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.55, 0.55, 0.86)
    this.composer.addPass(this.bloom)
    this.tilt = new ShaderPass(lens)
    this.composer.addPass(this.tilt)
  }

  load(game: Game) {
    this.game = game
    this.scene.remove(this.world)
    this.island?.dispose()
    this.aiming = 0
    this.fx.dispose()
    this.dropGhost()
    this.world = new THREE.Group()
    this.towers.clear()
    this.enemies.clear()
    this.shots.clear()
    this.fx = new Fx()
    this.layoutKey = ''
    this.ghostKey = ''
    this.preview = []

    const p = PALETTES[game.island.biome]
    this.scene.background = new THREE.Color(p.cloudShade)
    this.scene.environment = environment(this.renderer, p)
    this.scene.environmentIntensity = 0.35
    this.sun.color.setHex(p.sun)
    this.sun.position.set(...p.sunFrom)
    this.sun.intensity = p.sunPower
    this.hemi.color.setHex(p.hemiSky)
    this.hemi.groundColor.setHex(p.hemiGround)
    this.hemi.intensity = p.hemiPower

    this.island = buildIsland(game, this.renderer)
    this.beacon = beaconModel()
    this.beacon.root.position.copy(this.cellPos(game.core))
    this.beacon.root.scale.setScalar(1.05)
    this.rifts = game.spawns.map(s => {
      const rift = riftModel()
      rift.root.position.copy(this.cellPos(s))
      this.world.add(rift.root)
      return rift
    })
    this.world.add(this.island.root, this.beacon.root, this.fx.root, this.routeMesh, this.previewMesh, this.cursor, this.range)
    this.scene.add(this.world)
    this.lamps.forEach(l => { l.intensity = 0 })
    if (this.pacer.newBattle()) this.applyRatio()
    else this.resize()
    this.warmUp()
  }

  setInsets(top: number, bottom: number, left = 0) {
    this.insets = { top, bottom, left }
    this.resize()
  }

  /** Fit the whole island between the HUD bars at any window shape. */
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight
    this.renderer.setSize(w, h, false)
    this.composer.setSize(w, h)
    const ratio = this.renderer.getPixelRatio()
    this.tilt.uniforms.texel.value.set(1 / (w * ratio), 1 / (h * ratio))
    if (!this.game) return

    const dir = new THREE.Vector3(Math.sin(AZIMUTH) * Math.cos(ELEVATION), Math.sin(ELEVATION), Math.cos(AZIMUTH) * Math.cos(ELEVATION))
    this.camera.position.copy(dir).multiplyScalar(40)
    this.camera.lookAt(0, 0, 0)
    this.camera.updateMatrixWorld()
    const inverse = this.camera.matrixWorldInverse
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
    const g = this.game
    for (let r = 0; r < g.h; r++) {
      for (let c = 0; c < g.w; c++) {
        if (!g.tiles[r * g.w + c]) continue
        for (const [dx, dz, y] of [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1.1], [1, 1, -1.6]]) {
          const v = new THREE.Vector3(c + dx - g.w / 2, y, r + dz - g.h / 2).applyMatrix4(inverse)
          minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x)
          minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y)
        }
      }
    }
    // the citadel belongs in the picture too
    const cx0 = g.core % g.w + 0.5 - g.w / 2 + CITADEL.x, cz0 = Math.floor(g.core / g.w) + 0.5 - g.h / 2 + CITADEL.z
    for (const [dx, dz, y] of [[-CITADEL.r, 0, 0], [CITADEL.r, 0, 0], [0, CITADEL.r, -0.6], [0, 0, CITADEL.h]]) {
      const v = new THREE.Vector3(cx0 + dx, y, cz0 + dz).applyMatrix4(inverse)
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x)
      minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y)
    }
    const usable = Math.max(200, h - this.insets.top - this.insets.bottom)
    const unit = Math.max((maxX - minX) / ((w - this.insets.left) * 0.95), (maxY - minY) / usable) // world units per pixel
    const cx = (minX + maxX) / 2 - this.insets.left / 2 * unit
    const cy = (minY + maxY) / 2 + (this.insets.top - this.insets.bottom) / 2 * unit
    Object.assign(this.camera, { left: cx - w / 2 * unit, right: cx + w / 2 * unit, top: cy + h / 2 * unit, bottom: cy - h / 2 * unit })
    this.camera.updateProjectionMatrix()
    this.camHome.copy(this.camera.position)
    this.cellPixels = 1 / unit
    this.fx.setScale(ratio / unit)
    // the glow is soft anyway: half size looks the same
    this.bloom.setSize(w * 0.5, h * 0.5)
  }

  private cellPos(i: number): THREE.Vector3 {
    return new THREE.Vector3((i % this.game.w) + 0.5 - this.game.w / 2, 0, Math.floor(i / this.game.w) + 0.5 - this.game.h / 2)
  }
  private at(x: number, y: number, height = 0): THREE.Vector3 {
    return new THREE.Vector3(x - this.game.w / 2, height, y - this.game.h / 2)
  }

  /** Screen position of a point in game coordinates. */
  project(x: number, y: number, height: number): { x: number; y: number } {
    const v = this.at(x, y, height).project(this.camera)
    return { x: (v.x + 1) / 2 * this.canvas.clientWidth, y: (1 - v.y) / 2 * this.canvas.clientHeight }
  }

  /** Grid cell under the pointer. Tall buildings are picked by their bodies too. */
  pick(clientX: number, clientY: number): Cell | null {
    const rect = this.canvas.getBoundingClientRect()
    const ndc = new THREE.Vector2((clientX - rect.left) / rect.width * 2 - 1, -(clientY - rect.top) / rect.height * 2 + 1)
    const ray = new THREE.Raycaster()
    ray.setFromCamera(ndc, this.camera)
    // one solid block per building: a click between two timbers still means the tower
    const body = new THREE.Box3(), at = new THREE.Vector3()
    let found: Cell | null = null, nearest = Infinity
    for (const t of this.game.towers) {
      const v = this.towers.get(t.id)
      const half = t.kind === 'wall' ? 0.48 : 0.42, height = t.kind === 'wall' ? 0.75 : (v?.tip ?? 1) * TOWER_SIZE + 0.15
      const p = this.at(t.c + 0.5, t.r + 0.5)
      body.min.set(p.x - half, 0, p.z - half)
      body.max.set(p.x + half, height, p.z + half)
      if (!ray.ray.intersectBox(body, at)) continue
      const far = at.distanceTo(ray.ray.origin)
      if (far < nearest) { nearest = far; found = { c: t.c, r: t.r } }
    }
    if (found) return found
    const point = new THREE.Vector3()
    if (!ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), point)) return null
    const c = Math.floor(point.x + this.game.w / 2), r = Math.floor(point.z + this.game.h / 2)
    return c >= 0 && r >= 0 && c < this.game.w && r < this.game.h ? { c, r } : null
  }

  /** Ghost building, its range, and the road walkers would take if it were real. */
  hover(cell: Cell | null, kind: TowerKind | null) {
    const g = this.game
    const key = cell && kind ? `${kind}:${cell.c},${cell.r}:${this.layoutKey}` : ''
    const free = cell && kind && !g.at[cell.r * g.w + cell.c] && g.tiles[cell.r * g.w + cell.c] === 1
    this.cursor.visible = !!(cell && g.tiles[cell.r * g.w + cell.c] === 1)
    this.aiming = cell && kind ? 1 : 0
    if (cell) this.cursor.position.copy(this.at(cell.c + 0.5, cell.r + 0.5, 0.02))
    const why = free ? canBuild(g, kind!, cell!.c, cell!.r, true) : null
    const affordable = kind ? g.gold >= TOWERS[kind].cost[0] : true
    ;(this.cursor.material as THREE.MeshBasicMaterial).color.setHex(why || !affordable ? 0xff3d5a : 0x31e6d0)
    if (key === this.ghostKey) return
    this.ghostKey = key
    this.dropGhost()
    this.preview = []
    if (!free) return
    const model = towerModel(kind!, 0, cell!.c + cell!.r * 3)
    model.root.traverse(o => {
      if (!(o instanceof THREE.Mesh)) return
      o.material = seeThrough(o.material as THREE.Material)
      o.castShadow = false
    })
    model.root.position.copy(this.at(cell!.c + 0.5, cell!.r + 0.5))
    if (kind !== 'wall') model.root.scale.setScalar(TOWER_SIZE)
    this.ghost = model.root
    this.world.add(this.ghost)
    if (!why) this.preview = g.spawns.map(s => this.path(routeFrom(g, s, { kind: kind!, ...cell! })))
  }

  /** everything a ghost is made of is shared with later ones */
  private dropGhost() {
    if (this.ghost) this.world.remove(this.ghost)
    this.ghost = null
  }

  /** Builds the shaders of everything that can appear later, so nothing stutters on arrival. */
  private warmUp() {
    if (this.warm) return
    this.warm = true
    const all = new THREE.Group()
    for (const kind of Object.keys(TOWERS) as TowerKind[]) for (let level = 0; level < 3; level++) {
      const { root } = towerModel(kind, level)
      all.add(root)
      if (level) continue
      const ghost = root.clone()
      ghost.traverse(o => { if (o instanceof THREE.Mesh) o.material = seeThrough(o.material as THREE.Material) })
      all.add(ghost)
    }
    for (const kind of Object.keys(ENEMIES) as EnemyKind[]) all.add(enemyModel(kind).root)
    all.add(...this.fx.samples())
    // shaders differ between the screen and the buffer the scene is drawn into
    const before = this.renderer.getRenderTarget()
    this.renderer.setRenderTarget(this.composer.renderTarget1)
    this.renderer.compileAsync(all, this.camera, this.scene)
      .then(() => { this.unseen = [...all.children] }, () => { /* they are built on first use instead */ })
    this.renderer.setRenderTarget(before)
  }

  get memory() { return { ...this.renderer.info.memory } }

  showRange(x: number, y: number, radius: number) {
    this.range.visible = radius > 0
    this.range.position.copy(this.at(x, y, 0.035))
    this.range.scale.setScalar(radius || 1)
  }
  hideRange() { this.range.visible = false }

  private path(cells: number[]): THREE.Vector3[] {
    return cells.map(i => this.cellPos(i).setY(0.05))
  }

  private drawChevrons(mesh: THREE.InstancedMesh, roads: THREE.Vector3[][]) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0)
    let n = 0
    const spacing = 0.55
    for (const road of roads) {
      let carry = (this.t * 0.9) % spacing
      for (let i = 0; i < road.length - 1 && n < 500; i++) {
        const a = road[i], b = road[i + 1]
        const len = a.distanceTo(b)
        q.setFromAxisAngle(up, -Math.atan2(b.z - a.z, b.x - a.x))
        for (; carry < len && n < 500; carry += spacing) {
          m.compose(a.clone().lerp(b, carry / len), q, s)
          mesh.setMatrixAt(n++, m)
        }
        carry -= len
      }
    }
    mesh.count = n
    mesh.instanceMatrix.needsUpdate = true
  }

  handle(events: GameEvent[]) {
    const g = this.game
    for (const ev of events) {
      if (ev.type === 'upgrade') {
        const p = this.at(ev.tower.c + 0.5, ev.tower.r + 0.5)
        this.fx.burst(p.x, 0.3, p.z, { count: 46, color: 0xffd166, speed: 0.9, up: 4.2, life: 1, gravity: 1.2, size: 0.15 })
        this.fx.ring(p.x, 0.08, p.z, 1, 0xffd166, 0.5, 0.9)
        this.light(p.x, 1.4, p.z, 0xffc860, 16)
        gust(p.x, p.z, 0.55)
      } else if (ev.type === 'sell') {
        const p = this.at(ev.tower.c + 0.5, ev.tower.r + 0.5)
        this.fx.burst(p.x, 0.3, p.z, { count: 20, color: 0xffc65c, speed: 1.2, up: 2.4, life: 0.8 })
      } else if (ev.type === 'shot') {
        const view = this.towers.get(ev.tower.id)
        if (view) {
          view.recoil = 1
          if (ev.tower.kind === 'mortar') {
            const p = view.root.position
            const y = view.tip * TOWER_SIZE
            this.fx.burst(p.x, y, p.z, { count: 14, color: 0xffa040, speed: 1.6, life: 0.3 })
            this.fx.smoke(p.x, y, p.z, { count: 4, color: 0xb8b0aa, size: 0.5, life: 0.9, out: 0.5, up: 0.7 })
            this.light(p.x, y, p.z, 0xffa050, 12)
          }
        }
      } else if (ev.type === 'arc') {
        const view = this.towers.get(ev.tower.id)
        const start = this.at(ev.tower.c + 0.5, ev.tower.r + 0.5, (view?.tip ?? 1) * TOWER_SIZE)
        this.fx.lightning([start, ...ev.points.map(p => this.at(p.x, p.y, p.flies ? 0.95 : 0.4))], 0xa487ff)
      } else if (ev.type === 'pulse') {
        const s = TOWERS.frost.levels[ev.tower.level]
        const p = this.at(ev.tower.c + 0.5, ev.tower.r + 0.5)
        this.fx.ring(p.x, 0.09, p.z, s.range, 0x7ff6ff, 0.55, 0.45)
        this.fx.burst(p.x, 0.5, p.z, { count: 8, color: 0x9ffaff, speed: s.range * 1.2, up: 0.2, life: 0.7, gravity: 0.2, size: 0.1 })
      } else if (ev.type === 'explode') {
        const p = this.at(ev.x, ev.y)
        this.fx.burst(p.x, 0.2, p.z, { count: 44, color: 0xff8a2a, speed: 3.4, up: 3.4, life: 0.6, size: 0.2 })
        this.fx.burst(p.x, 0.25, p.z, { count: 1, color: 0xfff0c0, speed: 0, up: 0, life: 0.16, size: 2.2, gravity: 0, spread: 0 })
        this.fx.smoke(p.x, 0.25, p.z, { count: 9, color: 0x6f625a, size: 0.85, life: 1.3, out: 1.7, up: 0.9 })
        this.fx.shatter(p.x, 0.15, p.z, { count: 9, color: 0x6a5038, size: 0.055, speed: 2.4 })
        this.fx.ring(p.x, 0.08, p.z, ev.radius * 1.15, 0xffc078, 0.4)
        this.light(p.x, 0.9, p.z, 0xff9040, 34)
        gust(p.x, p.z, 1.1)
        this.shake = Math.max(this.shake, 0.09)
      } else if (ev.type === 'hit') {
        const p = this.at(ev.x, ev.y)
        this.fx.burst(p.x, ev.flies ? 0.95 : 0.4, p.z, { count: 5, color: 0x8ffff0, speed: 1.2, life: 0.25, size: 0.1 })
      } else if (ev.type === 'death') {
        const p = this.at(ev.enemy.x, ev.enemy.y)
        const boss = !!ENEMIES[ev.enemy.kind].boss
        const small = ev.enemy.kind === 'mote' || ev.enemy.kind === 'skitter'
        const y = ENEMIES[ev.enemy.kind].flies ? 1.2 : 0.4
        this.fx.shatter(p.x, y, p.z, { count: boss ? 60 : small ? 6 : 11, color: BODY[ev.enemy.kind], size: boss ? 0.17 : small ? 0.055 : 0.085, speed: boss ? 4.2 : 2 })
        this.fx.burst(p.x, y, p.z, { count: 1, color: 0xffb0d8, speed: 0, up: 0, life: 0.13, size: boss ? 5 : 1.15, gravity: 0, spread: 0 })
        this.fx.burst(p.x, y, p.z, { count: boss ? 160 : 16, color: 0xff4d94, speed: boss ? 5 : 2.2, up: boss ? 5 : 2, life: boss ? 1.4 : 0.55, size: boss ? 0.26 : 0.15 })
        this.fx.smoke(p.x, y, p.z, { count: boss ? 26 : 3, color: 0x4a3560, size: boss ? 1.7 : 0.5, life: boss ? 2 : 0.7, out: boss ? 2.6 : 0.6 })
        gust(p.x, p.z, boss ? 2.4 : 0.35)
        if (boss) {
          this.fx.ring(p.x, 0.1, p.z, 4, 0xffb0d0, 0.9, 0.9)
          this.light(p.x, 1.5, p.z, 0xff6ab0, 90)
          this.shake = 0.4
          this.punch = 1
        }
      } else if (ev.type === 'spawn') {
        const p = this.at(ev.enemy.x, ev.enemy.y)
        this.fx.burst(p.x, 0.6, p.z, { count: 8, color: 0xff3d7f, speed: 1, up: 0.8, life: 0.5 })
      } else if (ev.type === 'leak') {
        const p = this.cellPos(g.core)
        this.fx.burst(p.x, BEACON_TIP, p.z, { count: 50, color: 0xff2d55, speed: 3, up: 2, life: 0.8, size: 0.2 })
        this.fx.ring(p.x, 0.5, p.z, 1.8, 0xff2d55, 0.5, 0.9)
        this.light(p.x, 2, p.z, 0xff2d55, 40)
        gust(p.x, p.z, 1)
        this.shake = Math.max(this.shake, 0.2)
      } else if (ev.type === 'waveEnd') {
        // the beacon breathes out: a wave of air runs across the whole island
        const p = this.cellPos(g.core)
        gust(p.x, p.z, 1.9)
        this.fx.ring(p.x, 0.12, p.z, 5, 0x9ff5ff, 0.9, 0.5)
        this.fx.burst(p.x, BEACON_TIP, p.z, { count: 60, color: 0x9ff5ff, speed: 3, up: 2.5, life: 1.2, size: 0.16, gravity: 1 })
        this.light(p.x, BEACON_TIP, p.z, 0x8fe8ff, 40)
      } else if (ev.type === 'won') {
        const p = this.cellPos(g.core)
        for (const color of [0x7c4dff, 0x31e6d0, 0xffd166]) this.fx.burst(p.x, BEACON_TIP, p.z, { count: 90, color, speed: 5, up: 6, life: 2, size: 0.22, gravity: 4 })
      }
    }
  }

  private light(x: number, y: number, z: number, color: number, power: number) {
    if (this.flash.intensity > power) return
    this.flash.position.set(x, y, z)
    this.flash.color.setHex(color)
    this.flash.intensity = power
  }

  private syncTowers(dt: number) {
    const g = this.game
    const alive = new Set<number>()
    let key = ''
    for (const t of g.towers) {
      alive.add(t.id)
      key += `${t.id}.${t.level};`
      let v = this.towers.get(t.id)
      if (!v || v.level !== t.level) {
        const fresh = !v
        if (v) this.world.remove(v.root)
        v = { ...towerModel(t.kind, t.level, t.c + t.r * 3), level: t.level, recoil: 0, age: fresh ? 0 : 0.2, dropped: !fresh }
        v.root.position.copy(this.at(t.c + 0.5, t.r + 0.5))
        this.towers.set(t.id, v)
        this.world.add(v.root)
      }
      const size = t.kind === 'wall' ? 1 : TOWER_SIZE
      v.age += dt
      // new buildings drop out of the sky, land hard and settle like a spring
      const fall = Math.max(0, 1 - (v.age / 0.17) ** 2)
      v.root.position.y = fall * 1.7
      if (!v.dropped && fall === 0) {
        v.dropped = true
        const p = v.root.position
        this.fx.smoke(p.x, 0.1, p.z, { count: 13, color: 0xb9a78c, size: 0.6, life: 0.9, out: 2.3, up: 0.35 })
        this.fx.shatter(p.x, 0.1, p.z, { count: 7, color: 0x7a6248, size: 0.045, speed: 1.7 })
        this.fx.ring(p.x, 0.06, p.z, 0.95, 0xfff2d8, 0.3, 0.6)
        gust(p.x, p.z, 0.9)
        this.shake = Math.max(this.shake, 0.05)
      }
      const settle = v.age < 1.2 && v.dropped ? Math.exp(-(v.age - 0.17) * 7) * Math.cos((v.age - 0.17) * 26) * 0.24 : 0
      v.root.scale.set(size * (1 + settle * 0.7), size * (1 - settle), size * (1 + settle * 0.7))
      this.aim(v, t, dt)
    }
    for (const [id, v] of this.towers) {
      if (alive.has(id)) continue
      this.world.remove(v.root)
      this.towers.delete(id)
    }
    key ||= 'bare'
    if (key !== this.layoutKey) {
      const roads = g.spawns.map(s => routeFrom(g, s))
      this.island!.terrain.wear.set(roads, !this.layoutKey)
      this.layoutKey = key
      this.road = roads.map(r => this.path(r))
    }
  }

  private aim(v: TowerView, t: Tower, dt: number) {
    if (v.turret) {
      const want = -t.aim
      const diff = Math.atan2(Math.sin(want - v.turret.rotation.y), Math.cos(want - v.turret.rotation.y))
      v.turret.rotation.y += diff * Math.min(1, dt * 14)
      v.recoil = Math.max(0, v.recoil - dt * 6)
      v.turret.position.x = -Math.cos(t.aim) * v.recoil * 0.08
      v.turret.position.z = -Math.sin(t.aim) * v.recoil * 0.08
    }
    v.spin.forEach(o => {
      if (t.kind === 'arc') { o.rotation.y += dt * 3; o.rotation.x += dt * 2 }
      else o.rotation.z += dt * 1.4
    })
  }

  private syncEnemies(dt: number) {
    const g = this.game
    const alive = new Set<number>()
    for (const e of g.enemies) {
      alive.add(e.id)
      const def = ENEMIES[e.kind]
      let v = this.enemies.get(e.id)
      if (!v) {
        const model = enemyModel(e.kind)
        const bar = new THREE.Group()
        const width = def.boss ? 1.4 : 0.56
        const bg = new THREE.Mesh(this.barGeo, this.barBg)
        bg.scale.set(width + 0.05, def.boss ? 0.16 : 0.11, 1)
        bg.renderOrder = 10
        const fill = new THREE.Mesh(this.barGeo, def.boss ? this.barBoss : this.barFg)
        fill.renderOrder = 11
        fill.userData.width = width
        bar.add(bg, fill)
        bar.position.y = model.height
        model.root.add(bar)
        model.root.scale.setScalar(def.boss ? 1.15 : ENEMY_SIZE)
        model.body.rotation.y = -e.heading
        v = { ...model, bar, fill, lastHp: e.hp, pop: 0 }
        this.enemies.set(e.id, v)
        this.world.add(v.root)
      }
      v.root.position.copy(this.at(e.x, e.y))
      const diff = Math.atan2(Math.sin(-e.heading - v.body.rotation.y), Math.cos(-e.heading - v.body.rotation.y))
      v.body.rotation.y += diff * Math.min(1, dt * 10)
      if (e.hp < v.lastHp - 1) v.pop = 1
      v.lastHp = e.hp
      v.pop = Math.max(0, v.pop - dt * 8)
      v.body.scale.setScalar(1 + v.pop * 0.14)
      animateEnemy(e.kind, v, this.t * (e.slowT > 0 ? 0.5 : 1), e.id)
      if (e.slowT > 0 && Math.random() < dt * 7) {
        this.fx.burst(v.root.position.x, 0.4, v.root.position.z, { count: 1, color: 0x9ffaff, speed: 0.3, up: 0.4, life: 0.6, gravity: 0, size: 0.11 })
      }
      const k = Math.max(0, e.hp / e.maxHp)
      v.bar.visible = k < 0.999 || !!def.boss
      v.bar.quaternion.copy(this.camera.quaternion)
      const width = v.fill.userData.width as number
      v.fill.scale.set(Math.max(0.001, width * k), def.boss ? 0.1 : 0.065, 1)
      v.fill.position.x = -width * (1 - k) / 2
    }
    for (const [id, v] of this.enemies) {
      if (alive.has(id)) continue
      this.world.remove(v.root)
      this.enemies.delete(id)
    }
  }

  private syncShots() {
    const alive = new Set<number>()
    for (const s of this.game.shots) {
      alive.add(s.id)
      let o = this.shots.get(s.id)
      if (!o) {
        o = s.kind === 'mortar'
          ? mesh(ico, mat(0x2b2440, 0xff7a1f, 1.6), 0, 0, 0, 0.13)
          : mesh(box, mat(0xd8fff8, 0x31e6d0, 2.6), 0, 0, 0, 0.36, 0.045, 0.045, false)
        const from = this.game.at[Math.floor(s.y0) * this.game.w + Math.floor(s.x0)]
        o.userData.from = (from && this.towers.get(from.id)?.tip || 0.8) * TOWER_SIZE
        this.shots.set(s.id, o)
        this.world.add(o)
      }
      const p = Math.min(1, s.t / s.dur)
      const x = s.x0 + (s.x1 - s.x0) * p, y = s.y0 + (s.y1 - s.y0) * p
      const from = o.userData.from as number
      const height = s.kind === 'mortar' ? from * (1 - p) + 0.1 + Math.sin(p * Math.PI) * 1.9 : from + (0.4 - from) * p
      o.position.copy(this.at(x, y, height))
      o.rotation.y = -Math.atan2(s.y1 - s.y0, s.x1 - s.x0)
      if (s.kind === 'mortar' && Math.random() < 0.7) {
        this.fx.burst(o.position.x, o.position.y, o.position.z, { count: 1, color: 0xff8a2a, speed: 0.1, up: 0.1, life: 0.3, gravity: 0, size: 0.12 })
      }
    }
    for (const [id, o] of this.shots) {
      if (alive.has(id)) continue
      this.world.remove(o)
      this.shots.delete(id)
    }
  }

  private lights() {
    let n = 0
    const set = (p: THREE.Vector3, height: number, color: number, power: number) => {
      if (n >= this.lamps.length) return
      const l = this.lamps[n++]
      l.position.set(p.x, height, p.z)
      l.color.setHex(color)
      l.intensity = power * (0.92 + Math.sin(this.t * 9 + n * 2.3) * 0.08)
    }
    set(this.beacon.root.position, BEACON_TIP + 0.5, 0x9f7bff, 16)
    for (const r of this.rifts) set(r.root.position, 1.2, 0xff3d7f, 8)
    const glowing = [...this.game.towers].filter(t => t.kind !== 'wall').sort((a, b) => b.level - a.level)
    for (const t of glowing) {
      const v = this.towers.get(t.id)
      if (!v) continue
      const color = t.kind === 'arc' ? 0x9f7bff : t.kind === 'frost' ? 0x4ff0ff : 0xffb878
      set(v.root.position, v.tip * TOWER_SIZE + 0.45, color, t.kind === 'bolt' || t.kind === 'mortar' ? 1.8 : 3.4)
    }
    while (n < this.lamps.length) this.lamps[n++].intensity = 0
  }

  private keepPace() {
    const now = performance.now(), took = now - this.lastFrame
    this.lastFrame = now
    if (!this.unseen.length && this.pacer.frame(took)) this.applyRatio()
  }
  private applyRatio() {
    this.renderer.setPixelRatio(this.pacer.ratio)
    this.composer.setPixelRatio(this.pacer.ratio)
    this.resize()
  }

  get stats() { return { ratio: this.renderer.getPixelRatio(), calls: this.renderer.info.render.calls, triangles: this.renderer.info.render.triangles } }

  render(dt: number) {
    this.keepPace()
    this.t += dt
    const g = this.game
    this.syncTowers(dt)
    this.syncEnemies(dt)
    this.syncShots()
    this.island!.animate(this.t, dt)
    const grid = this.island!.terrain.grid
    grid.value += (this.aiming - grid.value) * Math.min(1, dt * 8)
    this.tilt.uniforms.seed.value = (this.t * 60) % 97

    this.beacon.crystal.rotation.y += dt * 0.9
    this.beacon.crystal.position.y = BEACON_TIP + Math.sin(this.t * 1.8) * 0.08
    this.beacon.rings[0].rotation.set(Math.PI / 2 + Math.sin(this.t) * 0.35, this.t * 0.7, 0)
    this.beacon.rings[1].rotation.set(Math.PI / 2 - Math.cos(this.t * 0.8) * 0.3, -this.t * 0.5, 0)
    for (const r of this.rifts) {
      if (Math.random() < dt * 14) this.fx.burst(r.root.position.x, 1, r.root.position.z, { count: 1, color: 0xff5c95, speed: 0.5, up: 0.7, life: 1.1, gravity: -0.3, spread: 1.1 })
    }
    if (Math.random() < dt * 10) {
      this.fx.burst((Math.random() - 0.5) * g.w, Math.random() * 2, (Math.random() - 0.5) * g.h, { count: 1, color: PALETTES[g.island.biome].mote, speed: 0.25, up: 0.3, life: 3, gravity: -0.02, size: 0.08 })
    }

    this.drawChevrons(this.routeMesh, this.road)
    this.drawChevrons(this.previewMesh, this.preview)
    ;(this.routeMesh.material as THREE.MeshBasicMaterial).opacity = this.preview.length ? 0.3 : g.phase === 'build' ? 0.9 : 0.4

    moveAir(dt)
    this.flash.intensity *= Math.exp(-dt * 11)
    if (this.flash.intensity < 0.05) this.flash.intensity = 0
    this.lights()
    this.fx.update(dt)
    this.shake = Math.max(0, this.shake - dt * 0.7)
    this.camera.position.copy(this.camHome)
    if (this.shake > 0 && !still.matches) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake
      this.camera.position.y += (Math.random() - 0.5) * this.shake
    }
    this.punch = Math.max(0, this.punch - dt * 1.6)
    const zoom = still.matches ? 1 : 1 + this.punch * this.punch * 0.045
    if (this.camera.zoom !== zoom) { this.camera.zoom = zoom; this.camera.updateProjectionMatrix() }
    const next = this.unseen.pop()
    if (next) {
      next.position.copy(this.at(this.game.w / 2, this.game.h / 2, -1))
      next.scale.setScalar(0.001)
      this.world.add(next)
    }
    this.composer.render(dt)
    if (next) this.world.remove(next)
  }
}
