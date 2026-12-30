/** Puts an island together: ground, rocks, plants, relics, water and the sky around it. */
import * as THREE from 'three'
import type { Game } from '../engine/game'
import { box, hash, mat, mesh, octa } from './kit'
import { PALETTES } from './palette'
import { boulder, broadleaf, bush, conifer, outcrop, plantMeshes, rootMesh, ruin, stoneMesh, type Plants } from './scenery'
import { cloudSea } from './sky'
import { clock } from './surface'
import { buildTerrain, type Terrain } from './terrain'
import { grainMap, groundMaps } from './textures'

export interface Island {
  root: THREE.Group
  terrain: Terrain
  animate: (t: number, dt: number) => void
  /** frees what was made for this island alone */
  dispose: () => void
}

/** Water sliding over the rim and breaking into spray. */
function waterfall(x: number, z: number, tint: THREE.Color): THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const geo = new THREE.PlaneGeometry(1, 1, 8, 40)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = 0.5 - pos.getY(i)
    // a spring breaking out of the cliff just under the turf
    pos.setXYZ(i, u * (0.3 + v * 0.55) + x, -0.13 - v ** 1.4 * 6.2, z + 0.02 + Math.sqrt(v) * 0.5 - u * u * 0.12)
  }
  const water = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { grain: grainMap, clock, tint: { value: tint } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D grain; uniform float clock; uniform vec3 tint;
      void main() {
        float down = 1.0 - vUv.y;
        float a = texture2D(grain, vec2(vUv.x * 0.55, vUv.y * 0.42 + clock * 0.42)).g;
        float b = texture2D(grain, vec2(vUv.x * 1.1 + 0.3, vUv.y * 0.7 + clock * 0.62)).r;
        float streak = smoothstep(0.38, 0.72, a * 0.6 + b * 0.5);
        float edge = smoothstep(0.0, 0.16 + down * 0.2, vUv.x) * smoothstep(1.0, 0.84 - down * 0.2, vUv.x);
        float alpha = edge * mix(0.75, 0.0, smoothstep(0.35, 1.0, down)) * smoothstep(0.0, 0.03, down) * (0.35 + 0.75 * streak);
        gl_FragColor = vec4(mix(vec3(0.16, 0.3, 0.4), vec3(0.92, 0.97, 1.0), streak * 0.85 + down * 0.15) * tint, alpha);
      }`,
  }))
  water.renderOrder = 2
  return water
}

export function buildIsland(g: Game, renderer: THREE.WebGLRenderer): Island {
  const p = PALETTES[g.island.biome]
  const root = new THREE.Group()
  const ox = g.w / 2, oz = g.h / 2
  const at = (c: number, r: number) => g.tiles[r * g.w + c]
  const land = (c: number, r: number) => c >= 0 && r >= 0 && c < g.w && r < g.h && at(c, r) !== 0
  const night = g.island.biome === 'storm'

  const terrain = buildTerrain(g, p, groundMaps(renderer, p))
  root.add(...terrain.meshes)

  const stones: THREE.BufferGeometry[] = []
  /** the island's torn-off root: crags hanging deepest under the middle */
  const roots: THREE.BufferGeometry[] = []
  const inland = (c: number, r: number) => {
    for (let d = 1; d <= 4; d++) for (let dr = -d; dr <= d; dr++) for (let dc = -d; dc <= d; dc++) if (!land(c + dc, r + dr)) return d - 1
    return 4
  }
  const plants: Plants = { wood: [], leaves: [] }
  let lanterns = 0
  let fall: [number, number] | null = null
  for (let r = 0; r < g.h; r++) for (let c = 0; c < g.w; c++) {
    if (!land(c, r)) continue
    const i = r * g.w + c, t = at(c, r), x = c + 0.5 - ox, z = r + 0.5 - oz, n = hash(c, r)
    const deep = inland(c, r)
    roots.push(boulder(c * 5 + r * 11 + 400, 3)
      .applyMatrix4(new THREE.Matrix4().compose(
        new THREE.Vector3(x + (n - 0.5) * 0.3, -1.45 - deep * 0.5, z + (hash(r, c) - 0.5) * 0.3),
        new THREE.Quaternion().setFromEuler(new THREE.Euler((n - 0.5) * 0.5, n * 6, (hash(r, c) - 0.5) * 0.5)),
        new THREE.Vector3(0.78, 1.05 + deep * 0.55 + n * 0.5, 0.78))))
    if (t === 2) {
      const crowded = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => land(c + a, r + b) && at(c + a, r + b) === 2).length
      stones.push(...outcrop(x, z, c * 17 + r * 5 + 1, crowded, p))
      if (n > 0.55) {
        for (let k = 0; k < 3; k++) {
          const shard = mesh(octa, mat(0xbfa8ff, 0x7c4dff, 1.1, 0.15, 'smooth'), x + 0.32 + k * 0.05, 0.12 + (k === 1 ? 0.07 : 0), z - 0.3 + k * 0.07, 0.045, 0.17 + (k === 1 ? 0.08 : 0), 0.045)
          shard.rotation.set((k - 1) * 0.25, 0, (k - 1) * -0.35)
          root.add(shard)
        }
      }
      continue
    }
    if (t === 3) {
      (night ? conifer : broadleaf)(plants, x + (hash(r, c) - 0.5) * 0.12, z + (n - 0.5) * 0.12, c * 13 + r * 7, p)
      if (n > 0.4) bush(plants, x + 0.34, z + 0.3, c + r * 3, p.moss)
      continue
    }
    if (i === g.core || g.spawns.includes(i)) continue

    // the rim collects what does not belong on a battlefield
    const ex = !land(c - 1, r) ? -0.42 : !land(c + 1, r) ? 0.42 : 0
    const ez = !land(c, r - 1) ? -0.42 : !land(c, r + 1) ? 0.42 : 0
    if (hash(c + 31, r) > 0.8) {
      const s = 0.05 + n * 0.06
      stones.push(...[boulder(c * 3 + r, 1)].map(b => {
        b.scale(s, s * 0.7, s).translate(x + n * 0.6 - 0.3, 0, z - n * 0.5 + 0.25)
        const count = b.attributes.position.count, shade = new THREE.Color(p.rock)
        b.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: count }, () => shade.toArray()).flat(), 3))
        return b
      }))
    }
    if (!ex && !ez) continue
    const roll = hash(c + 17, r + 5)
    if (hash(c + 3, r + 11) > 0.86 && lanterns < 9) {
      lanterns++
      const lx = x + ex, lz = z + ez
      root.add(mesh(box, mat(0x3b2a20, 0, 1, 0.9, 'wood'), lx, 0.24, lz, 0.045, 0.52, 0.045))
      root.add(mesh(box, mat(0x3b2a20, 0, 1, 0.9, 'wood'), lx + 0.06, 0.48, lz, 0.16, 0.035, 0.035))
      root.add(mesh(box, mat(0x2a2624, 0, 1, 0.45, 'metal'), lx + 0.12, 0.445, lz, 0.09, 0.02, 0.09))
      root.add(mesh(box, mat(0xffd9a0, 0xff9a35, 4, 0.5, 'smooth'), lx + 0.12, 0.385, lz, 0.062, 0.09, 0.062, false))
    } else if (roll > 0.84) stones.push(...ruin(x + ex * 0.9, z + ez * 0.9, c * 5 + r, p.paving))
    else if (roll > 0.5) bush(plants, x + ex, z + ez, c * 7 + r, night ? p.leaf[1] : roll > 0.68 ? p.moss : p.grass[1])
  }
  for (let r = g.h - 1; r >= 0 && !fall; r--) for (let c = Math.floor(g.w * 0.3); c < g.w; c++) if (land(c, r)) { fall = [c, r]; break }

  const drift: { o: THREE.Object3D; y: number; k: number }[] = []
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2 + hash(k) * 0.4, s = 0.2 + hash(k, 4) * 0.5
    const rock = stoneMesh([boulder(k + 60, 4)].map(b => {
      b.scale(s, s * 0.85, s)
      const shade = new THREE.Color(p.rock).multiplyScalar(0.75)
      b.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: b.attributes.position.count }, () => shade.toArray()).flat(), 3))
      return b
    }), p)
    const y = -1.6 - hash(k, 2) * 2.6
    rock.position.set(Math.cos(a) * (ox + 2 + hash(k, 7) * 2), y, Math.sin(a) * (oz + 2 + hash(k, 8) * 2))
    drift.push({ o: rock, y, k })
    root.add(rock)
  }

  root.add(rootMesh(roots, p))
  if (stones.length) root.add(stoneMesh(stones, p))
  if (plants.leaves.length) root.add(...plantMeshes(plants, p, night))
  if (fall) root.add(waterfall(fall[0] + 0.5 - ox, fall[1] + 1 - oz, new THREE.Color(p.sun).lerp(new THREE.Color(0xffffff), 0.4).multiplyScalar(night ? 0.5 : 0.9)))
  root.add(cloudSea(p))

  return {
    root, terrain,
    dispose() {
      terrain.dispose()
      root.traverse(o => {
        if (!(o instanceof THREE.Mesh) || o.userData.shared) return
        o.geometry.dispose()
        ;(o.material as THREE.Material).dispose()
      })
    },
    animate(t, dt) {
      clock.value = t
      terrain.wear.update(dt)
      for (const d of drift) {
        d.o.position.y = d.y + Math.sin(t * 0.6 + d.k) * 0.25
        d.o.rotation.y = t * 0.06 + d.k
      }
    },
  }
}
