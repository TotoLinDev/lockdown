/** Particles, smoke, rubble, coins, lightning and shock rings. */
import * as THREE from 'three'
import { shared } from './kit'
import { grainMap } from './textures'

const MAX = 3600
const PUFFS = 320
const CHUNKS = 560
const COINS = 420
const SPARKS = 1500

interface P {
  x: number; y: number; z: number
  vx: number; vy: number; vz: number
  life: number; max: number; size: number; gravity: number
}

export interface Burst {
  count?: number
  color: number
  speed?: number
  up?: number
  life?: number
  size?: number
  gravity?: number
  spread?: number
}

interface Puff { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; size: number }
interface Chunk extends Puff { rx: number; ry: number; spin: number }
/** `fly` runs from 0 to 1 on the way to the purse; until then the coin lies about */
interface Coin extends Chunk { fly: number; sx: number; sy: number; sz: number }

// Rings and lightning come and go all the time. Their shapes and materials stay, because
// throwing away the last material of a kind also throws away its shader.
const spareRings: THREE.MeshBasicMaterial[] = []
const ringMaterial = () => new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, side: THREE.DoubleSide, depthWrite: false })
/** radius 1; bright at the front, trailing off inwards */
const ringShape = () => shared('fx-ring', () => {
  const geo = new THREE.RingGeometry(0.62, 1, 48, 6), at = geo.attributes.position
  const glow = new Float32Array(at.count * 3)
  for (let i = 0; i < at.count; i++) {
    const k = Math.max(0, (Math.hypot(at.getX(i), at.getY(i)) - 0.62) / 0.38)
    glow.fill(k > 0.9 ? 0 : k ** 2.6 * 1.5, i * 3, i * 3 + 3)
  }
  geo.setAttribute('color', new THREE.BufferAttribute(glow, 3))
  return geo
})
const boltShape = new THREE.BoxGeometry(1, 1, 1)
const NOWHERE = new THREE.Matrix4().makeScale(0, 0, 0)
/** Many copies of one shape, all hidden until they are given a place. */
function flock(geo: THREE.BufferGeometry, material: THREE.Material, room: number): THREE.InstancedMesh {
  const im = new THREE.InstancedMesh(geo, material, room)
  im.frustumCulled = false
  for (let i = 0; i < room; i++) im.setMatrixAt(i, NOWHERE)
  return im
}

export class Fx {
  readonly root = new THREE.Group()
  private parts: P[] = []
  private head = 0
  private pos = new Float32Array(MAX * 3)
  private col = new Float32Array(MAX * 3)
  private size = new Float32Array(MAX)
  private geo = new THREE.BufferGeometry()
  private uniforms = { scale: { value: 60 } }
  private transient: { o: THREE.Mesh; life: number; max: number }[] = []
  private color = new THREE.Color()

  // smoke drifts and thickens; it hides what is behind it, unlike the sparks
  private puffs: Puff[] = Array.from({ length: PUFFS }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0 }))
  private puffHead = 0
  private puffPos = new Float32Array(PUFFS * 3)
  private puffLook = new Float32Array(PUFFS * 2)
  private puffCol = new Float32Array(PUFFS * 3)
  private puffGeo = new THREE.BufferGeometry()

  // rubble falls, bounces and comes to rest
  private chunks: Chunk[] = Array.from({ length: CHUNKS }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0, rx: 0, ry: 0, spin: 0 }))
  private chunkHead = 0
  private rubble = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: 0.75, flatShading: true }), CHUNKS)

  // coins spill out, bounce, glint for a moment and are drawn into the purse
  private coins: Coin[] = Array.from({ length: COINS }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0, rx: 0, ry: 0, spin: 0, fly: 0, sx: 0, sy: 0, sz: 0 }))
  private coinHead = 0
  private gold = flock(new THREE.CylinderGeometry(1, 1, 0.3, 12), new THREE.MeshStandardMaterial({ color: 0xffd257, emissive: 0xffa61a, emissiveIntensity: 0.55, metalness: 0.7, roughness: 0.24 }), COINS)
  /** where coins fly to; without a purse they fade where they lie */
  purse: THREE.Vector3 | null = null
  /** called for every coin that reaches the purse */
  onCoin: () => void = () => {}

  // lightning: jagged lines of thin boxes, a white core inside a glow
  private zaps: { life: number; core: THREE.Matrix4[]; glow: THREE.Matrix4[] }[] = []
  private zapCore = flock(boltShape, new THREE.MeshBasicMaterial({ color: 0xffffff }), SPARKS)
  private zapGlow = flock(boltShape, new THREE.MeshBasicMaterial({ color: 0xa487ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }), SPARKS)
  private m = new THREE.Matrix4()
  private q = new THREE.Quaternion()
  private e = new THREE.Euler()
  private v = new THREE.Vector3()
  private s = new THREE.Vector3()

  constructor() {
    for (let i = 0; i < MAX; i++) this.parts.push({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0, gravity: 0 })
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3))
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1))
    const points = new THREE.Points(this.geo, new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float size; attribute vec3 color; uniform float scale; varying vec3 vC;
        void main() {
          vC = color;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * scale;
        }`,
      fragmentShader: `
        varying vec3 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          if (d > 0.5) discard;
          gl_FragColor = vec4(vC * 1.6, smoothstep(0.5, 0.05, d));
        }`,
    }))
    points.frustumCulled = false
    points.renderOrder = 6
    this.root.add(points)

    this.puffGeo.setAttribute('position', new THREE.BufferAttribute(this.puffPos, 3))
    this.puffGeo.setAttribute('look', new THREE.BufferAttribute(this.puffLook, 2))
    this.puffGeo.setAttribute('color', new THREE.BufferAttribute(this.puffCol, 3))
    const smoke = new THREE.Points(this.puffGeo, new THREE.ShaderMaterial({
      uniforms: { ...this.uniforms, grain: grainMap },
      transparent: true, depthWrite: false,
      vertexShader: `
        attribute vec2 look; attribute vec3 color; uniform float scale; varying vec4 vC; varying float vSeed;
        void main() {
          vC = vec4(color, look.y); vSeed = position.x + position.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = look.x * scale;
        }`,
      fragmentShader: `
        varying vec4 vC; varying float vSeed; uniform sampler2D grain;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float n = texture2D(grain, gl_PointCoord * 0.35 + vSeed * 0.02).r;
          float a = smoothstep(0.5, 0.12, length(p) + (n - 0.5) * 0.45);
          gl_FragColor = vec4(vC.rgb * (0.75 + 0.6 * (0.5 - gl_PointCoord.y) + (n - 0.5) * 0.5), a * vC.a);
        }`,
    }))
    smoke.frustumCulled = false
    smoke.renderOrder = 5
    this.rubble.frustumCulled = false
    this.rubble.castShadow = true
    this.m.makeScale(0, 0, 0)
    for (let i = 0; i < CHUNKS; i++) {
      this.rubble.setMatrixAt(i, this.m)
      this.rubble.setColorAt(i, this.color)
    }
    this.gold.castShadow = true
    this.root.add(smoke, this.rubble, this.gold, this.zapCore, this.zapGlow)
  }

  dispose() {
    for (const im of [this.rubble, this.gold, this.zapCore, this.zapGlow]) im.dispose()
    for (const t of this.transient) spareRings.push(t.o.material as THREE.MeshBasicMaterial)
    this.root.traverse(o => {
      if (!o.userData.shared && (o instanceof THREE.Mesh || o instanceof THREE.Points)) {
        o.geometry.dispose()
        ;(o.material as THREE.Material).dispose()
      }
    })
  }

  /** One of each short-lived thing, for building shaders ahead of time. */
  samples(): THREE.Object3D[] {
    const ring = ringMaterial()
    spareRings.push(ring)
    return [new THREE.Mesh(ringShape(), ring)]
  }

  /** pixels per world unit, so points keep their size at any resolution */
  setScale(pixelsPerUnit: number) { this.uniforms.scale.value = pixelsPerUnit }

  burst(x: number, y: number, z: number, b: Burst) {
    const n = b.count ?? 10
    this.color.setHex(b.color)
    for (let k = 0; k < n; k++) {
      const i = this.head
      this.head = (this.head + 1) % MAX
      const p = this.parts[i]
      const a = Math.random() * Math.PI * 2, s = (b.speed ?? 1.5) * (0.35 + Math.random() * 0.65)
      const spread = b.spread ?? 0.1
      p.x = x + (Math.random() - 0.5) * spread
      p.y = y + (Math.random() - 0.5) * spread
      p.z = z + (Math.random() - 0.5) * spread
      p.vx = Math.cos(a) * s
      p.vz = Math.sin(a) * s
      p.vy = (b.up ?? 1) * (0.3 + Math.random() * 0.7)
      p.max = p.life = (b.life ?? 0.6) * (0.6 + Math.random() * 0.4)
      p.size = (b.size ?? 0.14) * (0.6 + Math.random() * 0.6)
      p.gravity = b.gravity ?? 3
      this.col.set([this.color.r, this.color.g, this.color.b], i * 3)
    }
  }

  smoke(x: number, y: number, z: number, b: { count: number; color: number; size: number; life: number; out?: number; up?: number }) {
    this.color.setHex(b.color)
    for (let k = 0; k < b.count; k++) {
      const i = this.puffHead
      this.puffHead = (this.puffHead + 1) % PUFFS
      const p = this.puffs[i], a = (k + Math.random()) / b.count * Math.PI * 2, out = (b.out ?? 1) * (0.6 + Math.random() * 0.5)
      Object.assign(p, { x: x + Math.cos(a) * 0.12, y, z: z + Math.sin(a) * 0.12, vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: (b.up ?? 0.4) * (0.5 + Math.random()), size: b.size * (0.7 + Math.random() * 0.6) })
      p.life = p.max = b.life * (0.7 + Math.random() * 0.5)
      const shade = 0.8 + Math.random() * 0.35
      this.puffCol.set([this.color.r * shade, this.color.g * shade, this.color.b * shade], i * 3)
    }
  }

  /** Something breaks into pieces that scatter, bounce and settle; `dx`, `dz` is the way the blow drives them. */
  shatter(x: number, y: number, z: number, b: { count: number; color: number; size: number; speed: number; dx?: number; dz?: number }) {
    for (let k = 0; k < b.count; k++) {
      const i = this.chunkHead
      this.chunkHead = (this.chunkHead + 1) % CHUNKS
      const a = Math.random() * Math.PI * 2, out = b.speed * (0.3 + Math.random() * 0.8)
      const c = this.chunks[i]
      Object.assign(c, {
        x: x + Math.cos(a) * 0.08, y: y + (Math.random() - 0.5) * 0.2, z: z + Math.sin(a) * 0.08,
        vx: Math.cos(a) * out + (b.dx ?? 0) * Math.random(), vz: Math.sin(a) * out + (b.dz ?? 0) * Math.random(), vy: b.speed * (0.8 + Math.random() * 1.3),
        size: b.size * (0.45 + Math.random() * 0.75), rx: Math.random() * 6, ry: Math.random() * 6, spin: (Math.random() - 0.5) * 26,
      })
      c.life = c.max = 1.1 + Math.random() * 0.7
      this.rubble.setColorAt(i, this.color.setHex(b.color).multiplyScalar(0.7 + Math.random() * 0.8))
    }
    this.rubble.instanceColor!.needsUpdate = true
  }

  /** Gold bursts out of something; each piece ends up in the purse. */
  spill(x: number, y: number, z: number, count: number, wide = 1) {
    for (let k = 0; k < count; k++) {
      const c = this.coins[this.coinHead]
      this.coinHead = (this.coinHead + 1) % COINS
      const a = Math.random() * Math.PI * 2, out = wide * (0.5 + Math.random() * 1.1)
      Object.assign(c, {
        x, y, z, vx: Math.cos(a) * out, vz: Math.sin(a) * out, vy: 3.2 + Math.random() * 2.4 * Math.sqrt(wide),
        size: 0.082 + Math.random() * 0.016, rx: Math.random() * 6, ry: Math.random() * 6, spin: 9 + Math.random() * 16, fly: 0,
      })
      // they leave one after another, so the purse rattles instead of clicking once
      c.life = c.max = 0.75 + Math.random() * 0.4 + Math.min(1, k * 0.022)
    }
  }

  private moveCoins(dt: number) {
    let moving = false
    for (let i = 0; i < COINS; i++) {
      const c = this.coins[i]
      if (c.life <= 0 && c.fly <= 0) continue
      moving = true
      let size = c.size
      if (c.life > 0) {
        c.life -= dt
        c.vy -= 13 * dt
        c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt
        if (c.y < 0.06 && c.vy < 0) {
          c.y = 0.06
          c.vy = c.vy < -1 ? -c.vy * 0.45 : 0
          c.vx *= 0.55; c.vz *= 0.55; c.spin *= 0.6
        }
        if (c.life <= 0 && this.purse) Object.assign(c, { fly: 1e-6, sx: c.x, sy: c.y, sz: c.z, spin: 14 })
        else if (!this.purse) size *= Math.min(1, Math.max(0, c.life) * 5)
      } else {
        c.fly += dt / 0.5
        if (c.fly >= 1 || !this.purse) {
          c.fly = 0
          size = 0
          if (this.purse) this.onCoin()
        } else {
          // a small hop first, then faster and faster
          const k = c.fly * c.fly * c.fly, hop = Math.sin(c.fly * Math.PI) * 0.9
          c.x = c.sx + (this.purse.x - c.sx) * k
          c.y = c.sy + (this.purse.y - c.sy) * k + hop
          c.z = c.sz + (this.purse.z - c.sz) * k
        }
      }
      c.rx += c.spin * dt
      this.gold.setMatrixAt(i, this.m.compose(this.v.set(c.x, c.y, c.z), this.q.setFromEuler(this.e.set(c.rx, c.ry, 0)), this.s.setScalar(size)))
    }
    if (moving) this.gold.instanceMatrix.needsUpdate = true
  }

  ring(x: number, y: number, z: number, radius: number, color: number, life = 0.35, opacity = 0.7) {
    const material = spareRings.pop() ?? ringMaterial()
    material.color.setHex(color)
    material.opacity = opacity
    const m = new THREE.Mesh(ringShape(), material)
    m.rotation.x = -Math.PI / 2
    m.position.set(x, y, z)
    m.scale.setScalar(radius * 0.45)
    m.userData = { opacity, radius, shared: true }
    this.root.add(m)
    this.transient.push({ o: m, life, max: life })
  }

  /** Jagged lightning through the given points. */
  lightning(points: THREE.Vector3[]) {
    const zap = { life: 0.16, core: [] as THREE.Matrix4[], glow: [] as THREE.Matrix4[] }
    const seg = new THREE.Object3D()
    for (let s = 0; s < points.length - 1; s++) {
      const a = points[s], b = points[s + 1]
      let prev = a
      const joints = 6
      for (let j = 1; j <= joints; j++) {
        const next = a.clone().lerp(b, j / joints)
        if (j < joints) next.add(new THREE.Vector3((Math.random() - 0.5) * 0.34, (Math.random() - 0.5) * 0.34, (Math.random() - 0.5) * 0.34))
        seg.position.copy(prev).lerp(next, 0.5)
        seg.lookAt(next)
        for (const [list, width] of [[zap.glow, 0.11], [zap.core, 0.034]] as const) {
          seg.scale.set(width, width, prev.distanceTo(next))
          seg.updateMatrix()
          list.push(seg.matrix.clone())
        }
        prev = next
      }
      this.burst(b.x, b.y, b.z, { count: 6, color: 0xa487ff, speed: 1.4, life: 0.3, size: 0.12 })
    }
    this.zaps.push(zap)
  }

  private drawZaps(dt: number) {
    this.zaps = this.zaps.filter(z => (z.life -= dt) > 0)
    for (const [im, which] of [[this.zapCore, 'core'], [this.zapGlow, 'glow']] as const) {
      let n = 0
      for (const z of this.zaps) for (const m of z[which]) if (n < SPARKS) im.setMatrixAt(n++, m)
      // never empty: drawing one hidden piece keeps the shader ready
      if (!n) im.setMatrixAt(n++, NOWHERE)
      im.count = n
      im.instanceMatrix.needsUpdate = true
    }
  }

  update(dt: number) {
    for (let i = 0; i < MAX; i++) {
      const p = this.parts[i]
      if (p.life <= 0) { this.size[i] = 0; continue }
      p.life -= dt
      p.vy -= p.gravity * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.z += p.vz * dt
      this.pos[i * 3] = p.x
      this.pos[i * 3 + 1] = p.y
      this.pos[i * 3 + 2] = p.z
      this.size[i] = p.size * Math.max(0, p.life / p.max)
    }
    for (let i = 0; i < PUFFS; i++) {
      const p = this.puffs[i]
      if (p.life <= 0) { this.puffLook[i * 2] = 0; continue }
      p.life -= dt
      const drag = Math.exp(-dt * 3.2)
      p.vx *= drag; p.vz *= drag; p.vy *= Math.exp(-dt * 1.2)
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt
      const age = 1 - Math.max(0, p.life) / p.max
      this.puffPos.set([p.x, p.y, p.z], i * 3)
      this.puffLook[i * 2] = p.size * (0.5 + Math.sqrt(age) * 1.1)
      this.puffLook[i * 2 + 1] = 0.6 * Math.min(1, age * 12) * (1 - age) ** 1.4
    }
    for (const name of ['position', 'color', 'look']) this.puffGeo.getAttribute(name).needsUpdate = true
    let moving = false
    for (let i = 0; i < CHUNKS; i++) {
      const c = this.chunks[i]
      if (c.life <= 0) continue
      moving = true
      c.life -= dt
      c.vy -= 11 * dt
      c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt
      const floor = c.size * 0.55
      if (c.y < floor && c.vy < 0) {
        c.y = floor
        c.vy = c.vy < -0.9 ? -c.vy * 0.42 : 0
        c.vx *= 0.6; c.vz *= 0.6; c.spin *= 0.5
      }
      c.rx += c.spin * dt; c.ry += c.spin * 0.7 * dt
      const s = c.size * Math.min(1, Math.max(0, c.life) * 4)
      this.m.compose(this.v.set(c.x, c.y, c.z), this.q.setFromEuler(this.e.set(c.rx, c.ry, 0)), this.s.set(s, s * 0.8, s * 1.15))
      this.rubble.setMatrixAt(i, this.m)
    }
    if (moving) this.rubble.instanceMatrix.needsUpdate = true
    for (const name of ['position', 'color', 'size']) this.geo.getAttribute(name).needsUpdate = true
    this.moveCoins(dt)
    this.drawZaps(dt)
    this.transient = this.transient.filter(t => {
      const m = t.o.material as THREE.MeshBasicMaterial
      t.life -= dt
      if (t.life <= 0) {
        this.root.remove(t.o)
        spareRings.push(m)
        return false
      }
      const k = t.life / t.max
      t.o.scale.setScalar((0.45 + (1 - k) * 0.6) * t.o.userData.radius)
      m.opacity = t.o.userData.opacity * k
      return true
    })
  }
}
