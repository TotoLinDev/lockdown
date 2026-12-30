/** Tall architecture: brick drums, square keeps, tiled roofs, lit windows and flags. */
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { hash, mat } from './kit'
import { patch } from './surface'

/** size of one stone in the wall pattern */
const BRICK_W = 0.17, BRICK_H = 0.088, TILE_H = 0.075

export interface Look { stone: number; roof: number; cloth: number; moss: number }

const cache = new Map<string, Record<'stone' | 'roof' | 'cloth', THREE.MeshStandardMaterial>>()
function materials(look: Look) {
  const key = Object.values(look).join()
  let set = cache.get(key)
  if (!set) {
    const varyings = { vertexHead: 'varying vec3 vAt, vFace; varying vec2 vWall; attribute vec2 wall;', vertexEnd: 'vAt = transformed; vFace = normal; vWall = wall;' }
    set = {
      stone: patch(new THREE.MeshStandardMaterial({ color: look.stone, roughness: 0.93, side: THREE.DoubleSide }), 'brick', { moss: { value: new THREE.Color(look.moss) } }, {
        ...varyings,
        head: 'varying vec3 vAt, vFace; varying vec2 vWall; uniform vec3 moss; float rand2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
        color: `
          vec4 gr = grainAt(vAt * 0.7, vFace), big = grainAt(vAt * 0.16 + 0.2, vFace);
          vec2 w = vWall / vec2(${BRICK_W}, ${BRICK_H});
          float row = floor(w.y);
          w.x += mod(row, 2.0) * 0.5 + rand2(vec2(row, 3.0)) * 0.3;
          vec2 f = fract(w), id = vec2(floor(w.x), row);
          float edge = min(min(f.x, 1.0 - f.x) * ${BRICK_W}, min(f.y, 1.0 - f.y) * ${BRICK_H}) + (gr.g - 0.5) * 0.012;
          float face = smoothstep(0.002, 0.014, edge);
          float one = rand2(id);
          diffuseColor.rgb *= mix(0.58, 1.0, face) * (0.8 + 0.34 * one) * (0.7 + 0.65 * gr.r) * (0.78 + 0.22 * gr.b) * (0.72 + 0.6 * big.r);
          // rain stains from the top, moss at the foot
          diffuseColor.rgb = mix(diffuseColor.rgb, moss * (0.4 + gr.g), smoothstep(0.55, 0.75, big.r + (1.0 - smoothstep(0.0, 0.9, vAt.y)) * 0.22 + (gr.g - 0.5) * 0.3) * 0.6);
          float relief = face * (0.8 + 0.5 * one) + gr.g * 0.25;`,
        normal: 'normal = bumped(-vViewPosition, normal, relief, 0.011);',
      }),
      roof: patch(new THREE.MeshStandardMaterial({ color: look.roof, roughness: 0.62, side: THREE.DoubleSide }), 'tiles', {}, {
        ...varyings,
        head: 'varying vec3 vAt, vFace; varying vec2 vWall; float rand2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
        color: `
          vec2 w = vec2(vWall.x, vWall.y / ${TILE_H});
          float row = floor(w.y);
          w.x += mod(row, 2.0) * 0.5;
          vec2 f = fract(w);
          float one = rand2(vec2(floor(w.x), row));
          // each course overlaps the one below with a rounded lip
          float lip = smoothstep(0.0, 0.22, f.y - 0.32 * pow(abs(f.x - 0.5) * 2.0, 2.0));
          diffuseColor.rgb *= (0.3 + 0.7 * lip) * (0.62 + 0.65 * one) * (0.7 + 0.6 * grainAt(vAt * 0.5, vFace).r);
          float relief = lip * (1.3 - f.y);`,
        normal: 'normal = bumped(-vViewPosition, normal, relief, 0.016);',
      }),
      cloth: patch(new THREE.MeshStandardMaterial({ color: look.cloth, roughness: 0.8, side: THREE.DoubleSide, emissive: look.cloth, emissiveIntensity: 0.18 }), 'cloth', {}, {
        vertexHead: 'attribute vec2 wall; varying float vFold;',
        vertex: `float along = wall.x;
          float fold = sin(along * 9.0 - clock * 6.0 + position.x * 2.0 + position.z * 3.0);
          transformed.z += fold * 0.05 * along * 2.4; transformed.y += cos(along * 7.0 - clock * 5.0) * 0.018 * along - along * along * 0.12;
          vFold = fold * min(1.0, along * 4.0);`,
        head: 'varying float vFold;',
        color: 'diffuseColor.rgb *= 0.85 + 0.35 * vFold;',
      }),
    }
    cache.set(key, set)
  }
  return set
}

type Kind = 'stone' | 'roof' | 'cloth' | 'wood' | 'glow' | 'dark'

/** Collects pieces and turns them into one mesh per material. */
export class Mason {
  private parts: Record<Kind, THREE.BufferGeometry[]> = { stone: [], roof: [], cloth: [], wood: [], glow: [], dark: [] }
  constructor(private origin = new THREE.Vector3()) {}

  /** Everything added next is placed relative to this point. */
  from(x: number, y: number, z: number): this { this.origin.set(x, y, z); return this }

  private add(kind: Kind, geo: THREE.BufferGeometry, wall: (i: number, u: number, v: number) => [number, number]) {
    const uv = geo.attributes.uv, data = new Float32Array(uv.count * 2)
    for (let i = 0; i < uv.count; i++) data.set(wall(i, uv.getX(i), uv.getY(i)), i * 2)
    geo.setAttribute('wall', new THREE.BufferAttribute(data, 2))
    geo.deleteAttribute('uv')
    geo.translate(this.origin.x, this.origin.y, this.origin.z)
    const flat = geo.index ? geo.toNonIndexed() : geo
    if (flat !== geo) geo.dispose()
    this.parts[kind].push(flat)
  }

  /** Round wall. `ruin` breaks the top off unevenly by up to that much. */
  drum(x: number, y: number, z: number, bottom: number, top: number, h: number, ruin = 0, seed = 1): this {
    const sides = Math.max(12, Math.round(bottom * 34))
    const geo = new THREE.CylinderGeometry(top, bottom, h, sides, ruin ? 8 : 1, true).translate(x, y + h / 2, z)
    const around = Math.max(4, Math.round(Math.PI * 2 * bottom / BRICK_W)) * BRICK_W
    if (ruin) {
      const pos = geo.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const a = Math.atan2(pos.getZ(i) - z, pos.getX(i) - x), up = (pos.getY(i) - y) / h
        // whole courses are missing, so the break runs in steps
        const bite = (0.5 + 0.5 * Math.sin(a * 1.0 + seed)) * 0.75 + hash(Math.round(a * 5) + seed, seed) * 0.35
        pos.setY(i, y + up * (h - Math.round(bite * ruin / BRICK_H) * BRICK_H))
      }
      geo.computeVertexNormals()
    }
    const pos = geo.attributes.position
    // the oldest walls were laid in bigger blocks
    const coarse = ruin ? 0.55 : 1
    this.add('stone', geo, (i, u) => [Math.round(u * around * coarse / BRICK_W * 100) / 100 * BRICK_W, pos.getY(i) * coarse])
    if (!ruin) this.cap(x, y + h, z, top)
    return this
  }

  private cap(x: number, y: number, z: number, r: number) {
    this.add('stone', new THREE.CircleGeometry(r, 18).rotateX(-Math.PI / 2).translate(x, y, z), (_, u, v) => [u * r * 2, v * r * 2])
  }

  block(x: number, y: number, z: number, w: number, h: number, d: number, turn = 0, kind: Kind = 'stone', tilt = 0): this {
    const geo = new THREE.BoxGeometry(w, h, d)
    const size: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]
    const at = y - h / 2
    geo.rotateZ(tilt).rotateY(turn).translate(x, y, z)
    this.add(kind, geo, (i, u, v) => { const [a, b] = size[Math.floor(i / 4)]; return [u * a, v * b + at] })
    return this
  }

  /** Battlements on a round or square top. */
  crown(x: number, y: number, z: number, r: number, size = 0.1): this {
    const n = Math.max(6, Math.round(Math.PI * 2 * r / (size * 2)))
    this.drum(x, y - size * 0.9, z, r * 0.94, r * 1.1, size * 0.9)
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2
      this.block(x + Math.cos(a) * r * 1.02, y + size * 0.55, z + Math.sin(a) * r * 1.02, size * 0.7, size * 1.1, size * 1.05, -a)
    }
    return this
  }
  battlement(x: number, y: number, z: number, w: number, d: number, size = 0.1): this {
    this.block(x, y + size * 0.1, z, w + size * 0.9, size * 0.7, d + size * 0.9)
    for (const [len, side, along] of [[w, d, 0], [d, w, 1]] as const) {
      const n = Math.max(2, Math.round(len / (size * 2)))
      for (let k = 0; k <= n; k++) for (const s of [-1, 1]) {
        const p = -len / 2 + len * k / n, q = s * side / 2
        this.block(x + (along ? q : p), y + size, z + (along ? p : q), size, size * 1.2, size)
      }
    }
    return this
  }

  cone(x: number, y: number, z: number, r: number, h: number): this {
    const slant = Math.hypot(r, h), around = Math.max(8, Math.round(r * 60))
    const geo = new THREE.ConeGeometry(r, h, 20, 6, true).translate(x, y + h / 2, z)
    // slightly bell-shaped, as old spires are
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const up = (pos.getY(i) - y) / h, pull = 1 - Math.sin(up * Math.PI) * 0.16
      pos.setXYZ(i, x + (pos.getX(i) - x) * pull, pos.getY(i), z + (pos.getZ(i) - z) * pull)
    }
    geo.computeVertexNormals()
    this.add('roof', geo, (_, u, v) => [u * around, v * slant])
    this.block(x, y + h, z, 0.018, 0.2, 0.018, 0, 'dark')
    return this
  }

  /** Pitched roof over a hall lying along x. */
  gable(x: number, y: number, z: number, w: number, d: number, h: number, turn = 0): this {
    const slant = Math.hypot(d / 2, h), lean = Math.atan2(h, d / 2)
    for (const s of [-1, 1]) {
      const geo = new THREE.PlaneGeometry(w * 1.08, slant * 1.12).rotateX(-Math.PI / 2 + s * -lean)
        .translate(0, h / 2, s * d / 4).rotateY(turn).translate(x, y, z)
      this.add('roof', geo, (_, u, v) => [u * w * 13, (s > 0 ? v : 1 - v) * slant])
    }
    for (const s of [-1, 1]) {
      const tri = new THREE.BufferGeometry()
      tri.setAttribute('position', new THREE.Float32BufferAttribute([s * w / 2, 0, -d / 2, s * w / 2, 0, d / 2, s * w / 2, h, 0], 3))
      tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, d, 0, d / 2, h], 2))
      tri.computeVertexNormals()
      tri.rotateY(turn).translate(x, y, z)
      this.add('stone', tri, (_, u, v) => [u, v + y])
    }
    return this
  }

  /** Lit slit windows round a drum. */
  windows(x: number, y: number, z: number, r: number, n: number, turn = 0, h = 0.13): this {
    for (let k = 0; k < n; k++) {
      const a = turn + k / n * Math.PI * 2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r
      this.block(px, y, pz, 0.05, h * 1.5, 0.105, -a)
      this.block(x + Math.cos(a) * (r + 0.02), y, z + Math.sin(a) * (r + 0.02), 0.03, h, 0.05, -a, 'glow')
    }
    return this
  }

  flag(x: number, y: number, z: number, pole = 0.5, size = 1): this {
    this.block(x, y + pole / 2, z, 0.02, pole, 0.02, 0, 'dark')
    const geo = new THREE.PlaneGeometry(0.42 * size, 0.2 * size, 10, 2)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const along = pos.getX(i) / size + 0.21
      // swallowtail
      if (along > 0.4 && Math.abs(pos.getY(i)) < 0.01) pos.setX(i, pos.getX(i) - 0.1 * size)
    }
    geo.translate(0.21 * size, 0, 0).translate(x, y + pole - 0.1 * size, z)
    this.add('cloth', geo, (_, u) => [u * 0.42, 0])
    return this
  }

  geometries(): [Kind, THREE.BufferGeometry][] {
    return (Object.entries(this.parts) as [Kind, THREE.BufferGeometry[]][]).filter(([, list]) => list.length).map(([kind, list]) => {
      const out = mergeGeometries(list)!
      list.forEach(g => g.dispose())
      return [kind, out]
    })
  }

  static meshes(geometries: [Kind, THREE.BufferGeometry][], look: Look): THREE.Mesh[] {
    const set = materials(look)
    return geometries.map(([kind, geo]) => {
      const material = kind === 'wood' ? mat(0x6e4f38, 0, 1, 0.9, 'wood')
        : kind === 'dark' ? mat(0x2c2a2c, 0, 1, 0.5, 'metal')
        : kind === 'glow' ? mat(0xffd9a0, 0xff9a35, 3.6, 0.5, 'smooth') : set[kind]
      const m = new THREE.Mesh(geo, material)
      m.castShadow = kind !== 'glow'
      m.receiveShadow = true
      // materials are cached across islands, the geometry is not
      m.userData.keepMaterial = true
      return m
    })
  }
}

/* ---------- designs ---------- */

/** The citadel behind the beacon. Stands on y = 0, about five cells tall. */
export function citadel(m: Mason): Mason {
  // keep with corner turrets
  m.block(0, 1.2, -0.1, 1.15, 2.4, 1.05)
  m.battlement(0, 2.4, -0.1, 1.15, 1.05)
  for (const [x, z] of [[-0.58, -0.62], [0.58, -0.62], [-0.58, 0.42], [0.58, 0.42]]) {
    m.drum(x, 0, z, 0.21, 0.19, 2.75).crown(x, 2.75, z, 0.2, 0.075).cone(x, 2.86, z, 0.23, 0.62)
    m.windows(x, 2.1, z, 0.19, 5, x)
  }
  for (const y of [1.0, 1.7]) for (const x of [-0.26, 0, 0.26]) {
    m.block(x, y, 0.43, 0.12, 0.26, 0.05).block(x, y, 0.455, 0.06, 0.18, 0.03, 0, 'glow')
  }
  for (const y of [1.0, 1.7]) for (const z of [-0.32, 0.12]) m.block(-0.58, y, z, 0.05, 0.26, 0.12).block(-0.605, y, z, 0.03, 0.18, 0.06, 0, 'glow')
  // great tower rising from the keep
  m.drum(0.08, 2.4, -0.18, 0.37, 0.31, 1.35).crown(0.08, 3.75, -0.18, 0.33, 0.09)
  m.drum(0.08, 3.75, -0.18, 0.22, 0.2, 0.42).cone(0.08, 4.15, -0.18, 0.29, 0.95)
  m.windows(0.08, 3.1, -0.18, 0.345, 6, 0.4, 0.17).windows(0.08, 3.95, -0.18, 0.2, 6, 0.1)
  m.flag(0.08, 5.0, -0.18, 0.45, 1.15)
  // hall and chapel at its feet
  m.block(0.98, 0.42, 0.38, 0.72, 0.84, 0.6).gable(0.98, 0.84, 0.38, 0.72, 0.6, 0.42)
  for (const x of [0.8, 1.14]) m.block(x, 0.46, 0.69, 0.05, 0.2, 0.03, 0, 'glow')
  // curtain wall with round towers
  const ring: [number, number][] = [[-1.28, 0.1], [-0.92, 1.12], [0.42, 1.34], [1.46, 0.86], [1.5, -0.5]]
  ring.forEach(([x, z], k) => {
    const h = 1.15 + (k % 2) * 0.3
    m.drum(x, -0.3, z, 0.27, 0.24, h + 0.3).crown(x, h, z, 0.25, 0.085)
    if (k % 2) m.cone(x, h + 0.1, z, 0.3, 0.7)
    else m.flag(x, h, z, 0.5, 0.8)
    m.windows(x, h - 0.32, z, 0.245, 5, k)
    const next = ring[k + 1]
    if (!next) return
    const dx = next[0] - x, dz = next[1] - z, len = Math.hypot(dx, dz), turn = -Math.atan2(dz, dx)
    m.block(x + dx / 2, 0.28, z + dz / 2, len, 1.1, 0.14, turn)
    const n = Math.floor(len / 0.2)
    for (let j = 1; j < n; j++) m.block(x + dx * j / n, 0.89, z + dz * j / n, 0.1, 0.12, 0.15, turn)
  })
  return m
}

/** Arched stone bridge between two points at ground level. */
export function bridge(m: Mason, ax: number, az: number, bx: number, bz: number): Mason {
  const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz), turn = -Math.atan2(dz, dx), n = Math.max(8, Math.round(len / 0.13))
  const nx = -dz / len, nz = dx / len
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n, x = ax + dx * t, z = az + dz * t
    const rise = Math.sin(t * Math.PI) * 0.2
    // the arch underneath is thinnest in the middle
    const deep = 0.16 + (Math.abs(t - 0.5) * 2) ** 2.6 * 1.0
    m.block(x, rise - deep / 2, z, len / n * 1.04, deep, 0.5, turn)
    for (const s of [-1, 1]) m.block(x + nx * s * 0.24, rise + 0.08, z + nz * s * 0.24, len / n * 1.04, 0.16, 0.06, turn)
    if (k % 4 === 0) for (const s of [-1, 1]) m.block(x + nx * s * 0.24, rise + 0.2, z + nz * s * 0.24, 0.1, 0.12, 0.1, turn)
  }
  return m
}

/** The beacon's own tower; the crystal floats over `BEACON_TIP`. */
export const BEACON_TIP = 2.85
export function beaconTower(m: Mason): Mason {
  m.drum(0, 0.35, 0, 0.44, 0.33, 1.55).crown(0, 1.9, 0, 0.37, 0.09)
  m.windows(0, 0.95, 0, 0.395, 5, 0.6, 0.16).windows(0, 1.5, 0, 0.36, 5, 1.2, 0.14)
  // buttresses
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2 + 0.3
    m.block(Math.cos(a) * 0.47, 0.72, Math.sin(a) * 0.47, 0.2, 0.75, 0.13, -a)
    m.block(Math.cos(a) * 0.42, 1.16, Math.sin(a) * 0.42, 0.14, 0.2, 0.1, -a, 'stone', 0.5)
  }
  m.drum(0, 1.9, 0, 0.16, 0.13, 0.22)
  return m
}

/** A tower that fell long ago. */
export function brokenTower(m: Mason, x: number, z: number, r: number, h: number, seed: number): Mason {
  m.drum(x, -0.05, z, r * 1.08, r, h, h * 0.75, seed)
  m.drum(x, -0.05, z, r * 0.86, r * 0.8, h * 0.94, h * 0.75, seed)
  for (let k = 0; k < 9; k++) {
    const a = hash(seed, k) * 6.3, d = r * (1.05 + hash(seed, k + 20) * 0.45), s = 0.09 + hash(seed, k + 40) * 0.1
    m.block(x + Math.cos(a) * d, s * 0.35, z + Math.sin(a) * d, s * 1.5, s, s, a * 2, 'stone', (hash(seed, k + 9) - 0.5) * 0.7)
  }
  return m
}

/** A lonely watchtower for the small islands drifting by. */
export function watchtower(m: Mason, h: number): Mason {
  m.drum(0, -0.1, 0, 0.27, 0.21, h).crown(0, h - 0.1, 0, 0.24, 0.075).cone(0, h, 0, 0.29, 0.66)
  m.windows(0, h * 0.62, 0, 0.225, 4, 0.3).windows(0, h * 0.3, 0, 0.245, 3, 1)
  m.block(0.36, 0.16, 0.1, 0.42, 0.4, 0.34).gable(0.36, 0.36, 0.1, 0.42, 0.34, 0.24)
  return m
}
