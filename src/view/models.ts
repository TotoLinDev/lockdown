/** Every model in the game is built here from primitives. No asset files. */
import * as THREE from 'three'
import type { EnemyKind, TowerKind } from '../engine/data'
import { BEACON_TIP, beaconTower, Mason, type Look } from './buildings'
import { box, cone, cyl, dodeca, ico, mat, mesh, octa, shared, torus } from './kit'
import { masonryRing, masonryWall, rockMaterial } from './scenery'
import { clock } from './surface'
import { grainMap } from './textures'

const STONE = 0xa39a8c
const GOLD = 0xffc65c
const timber = () => mat(0x7d5a40, 0, 1, 0.85, 'wood')
const brass = () => mat(0xd9a648, 0, 1, 0.32, 'metal')
const iron = () => mat(0x5a5c66, 0, 1, 0.42, 'metal')

const LOOK: Look = { stone: 0xb0a48e, roof: 0x3f6470, cloth: 0x7a3fd0, moss: 0x55652c }
type Built = ReturnType<Mason['geometries']>
const built = new Map<string, Built>()
/** Brickwork is laid once per design and reused. */
function brickwork(key: string, lay: (m: Mason) => Mason): THREE.Mesh[] {
  let parts = built.get(key)
  if (!parts) built.set(key, parts = lay(new Mason()).geometries())
  return Mason.meshes(parts, LOOK).map(m => { m.userData.shared = true; return m })
}

let masonry: THREE.MeshStandardMaterial | null = null
/** fitted stone, shared by every building */
const stonework = (geo: THREE.BufferGeometry) => mesh(geo, masonry ??= rockMaterial(0x5a6238, 0.35))
const VIOLET = 0x7c4dff
const TEAL = 0x31e6d0
const PINK = 0xff3d7f

export interface TowerModel {
  root: THREE.Group
  /** turns toward the target */
  turret: THREE.Object3D | null
  /** floats and spins */
  spin: THREE.Object3D[]
  /** height of the glowing part, for lights and beams */
  tip: number
}

function plinth(root: THREE.Group, level: number) {
  root.add(stonework(shared('plinth', () => masonryRing(0.45, 2, 0.12, 0.07, STONE, 3))))
  for (let i = 0; i < level; i++) {
    root.add(mesh(box, mat(GOLD, GOLD, 0.6), -0.16 + i * 0.16, 0.18, 0.4, 0.09, 0.07, 0.05))
  }
}

export function towerModel(kind: TowerKind, level: number, variant = 0): TowerModel {
  const root = new THREE.Group()
  const spin: THREE.Object3D[] = []
  let turret: THREE.Group | null = null
  let tip = 0.9

  if (kind === 'wall') {
    const v = variant % 4
    root.add(stonework(shared(`wall:${v}`, () => masonryWall(STONE, v + 1))))
    return { root, turret, spin, tip: 0.6 }
  }

  plinth(root, level)

  if (kind === 'bolt') {
    const h = 0.82 + level * 0.24
    for (const [x, z] of [[-0.21, -0.21], [0.21, -0.21], [-0.21, 0.21], [0.21, 0.21]]) {
      const leg = mesh(box, timber(), x, 0.22 + h / 2, z, 0.075, h, 0.075)
      leg.rotation.set(z * 0.3, 0, -x * 0.3)
      root.add(leg)
    }
    // cross braces on all four sides
    const slope = Math.atan2(h * 0.7, 0.4), long = Math.hypot(h * 0.7, 0.4)
    for (let k = 0; k < 4; k++) for (const lean of [-1, 1]) {
      const side = new THREE.Group()
      side.rotation.y = k * Math.PI / 2
      const brace = mesh(box, timber(), 0, 0.24 + h / 2, 0.22, long, 0.035, 0.03)
      brace.rotation.z = slope * lean
      side.add(brace)
      root.add(side)
    }
    for (let k = 0; k < 5; k++) root.add(mesh(box, timber(), (k - 2) * 0.128, 0.25 + h, 0, 0.118, 0.05, 0.64))
    for (const [x, z, w, d] of [[0, 0.31, 0.66, 0.035], [0, -0.31, 0.66, 0.035], [-0.32, 0, 0.035, 0.62]]) root.add(mesh(box, timber(), x, 0.31 + h, z, w, 0.09, d))
    turret = new THREE.Group()
    turret.position.y = 0.36 + h
    turret.add(mesh(cyl(0.07, 0.1, 0.14, 8), iron(), 0, 0.02, 0))
    turret.add(mesh(box, timber(), 0.08, 0.14, 0, 0.72, 0.07, 0.1))
    turret.add(mesh(box, iron(), -0.16, 0.18, 0, 0.12, 0.05, 0.13))
    const arm = 0.33 + level * 0.05
    for (const z of [-1, 1]) {
      const bow = mesh(box, level ? brass() : timber(), 0.29, 0.16, z * arm * 0.48, 0.055, 0.055, arm)
      bow.rotation.y = z * 0.42
      turret.add(bow)
      const cord = mesh(box, mat(0xe8dcc0), 0.03, 0.17, z * arm * 0.46, 0.4, 0.012, 0.012, false)
      cord.rotation.y = z * 0.72
      turret.add(cord)
    }
    turret.add(mesh(box, timber(), 0.2, 0.195, 0, 0.5, 0.025, 0.025))
    turret.add(mesh(cone(0.045, 0.14, 5), mat(TEAL, TEAL, 1.6, 0.4, 'smooth'), 0.5, 0.195, 0).rotateZ(-Math.PI / 2))
    if (level === 2) for (const z of [-0.09, 0.09]) turret.add(mesh(box, brass(), 0.06, 0.18, z, 0.5, 0.05, 0.02))
    root.add(turret)
    if (level) root.add(...brickwork(`pennant:${level}`, m => { for (const [x, z] of level > 1 ? [[-0.3, -0.3], [-0.3, 0.3]] : [[-0.3, -0.3]]) m.flag(x, 0.3 + h, z, 0.5, 0.62); return m }))
    tip = 0.55 + h
  } else if (kind === 'mortar') {
    const r = 0.3 + level * 0.035
    const high = 0.5 + level * 0.16
    root.add(...brickwork(`bastion:${level}`, m => m.drum(0, 0.22, 0, r + 0.08, r + 0.03, high).crown(0, 0.22 + high, 0, r + 0.04, 0.075).windows(0, 0.22 + high * 0.45, 0, r + 0.05, 5, 0.3, 0.1)))
        turret = new THREE.Group()
    turret.position.y = 0.27 + high
    const barrel = new THREE.Group()
    barrel.rotation.z = -0.75
    barrel.add(mesh(cyl(0.14 + level * 0.025, 0.18 + level * 0.02, 0.52 + level * 0.08, 18), iron(), 0, 0.2, 0))
    barrel.add(mesh(torus(0.14 + level * 0.025, 0.028, 8, 20), mat(0xff9a3d, 0xff7a1f, 1.4), 0, 0.46 + level * 0.04, 0).rotateX(Math.PI / 2))
    turret.add(barrel)
    for (const z of [-0.2, 0.2]) turret.add(mesh(box, timber(), 0, 0.06, z, 0.3, 0.2, 0.05))
    barrel.add(mesh(torus(0.17 + level * 0.022, 0.022, 6, 18), brass(), 0, 0.08, 0).rotateX(Math.PI / 2))
    root.add(turret)
    tip = 0.7 + high
  } else if (kind === 'arc') {
    const h = 1.02 + level * 0.28
    root.add(mesh(cyl(0.07, 0.2, h, 8), mat(0x4b4a58, 0, 1, 0.6), 0, 0.24 + h / 2, 0))
    for (let k = 0; k < 3; k++) {
      const a = k * Math.PI * 2 / 3
      const rib = mesh(box, iron(), Math.cos(a) * 0.15, 0.22 + h * 0.42, Math.sin(a) * 0.15, 0.04, h * 0.85, 0.04)
      rib.rotation.set(-Math.sin(a) * 0.2, 0, Math.cos(a) * 0.2)
      root.add(rib)
    }
    for (let i = 0; i <= level + 1; i++) {
      const y = 0.4 + i * (h - 0.2) / (level + 2)
      root.add(mesh(torus(0.2 - i * 0.022, 0.02, 8, 24), mat(0xc77b45, 0, 1, 0.28, 'metal'), 0, y, 0).rotateX(Math.PI / 2))
    }
    const orb = mesh(ico, mat(0xc9b6ff, VIOLET, 2.6, 0.2, 'smooth'), 0, 0.42 + h, 0, 0.14 + level * 0.025)
    root.add(orb)
    spin.push(orb)
    tip = 0.42 + h
  } else {
    const h = 0.92 + level * 0.24
    root.add(...brickwork(`obelisk:${level}`, m => m.drum(0, 0.22, 0, 0.21, 0.12, h * 0.6)))
    root.add(mesh(octa, mat(0x9ff3ff, TEAL, 0.6, 0.12, 'smooth'), 0, 0.24 + h * 0.78, 0, 0.16 + level * 0.025, h * 0.36, 0.16 + level * 0.025))
    for (let i = 0; i < 3 + level; i++) {
      const a = (i / (3 + level)) * Math.PI * 2
      const shard = mesh(octa, mat(0x9ff3ff, TEAL, 0.4, 0.12, 'smooth'), Math.cos(a) * 0.27, 0.36, Math.sin(a) * 0.27, 0.07, 0.17, 0.07)
      shard.rotation.set(Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4)
      root.add(shard)
    }
    const halo = mesh(torus(0.3, 0.02, 4, 18), mat(TEAL, TEAL, 1.8, 0.4, 'smooth'), 0, 0.3 + h, 0)
    halo.rotation.x = Math.PI / 2
    root.add(halo)
    spin.push(halo)
    tip = 0.3 + h
  }
  return { root, turret, spin, tip }
}

export interface EnemyModel {
  root: THREE.Group
  body: THREE.Group
  /** parts that flap, swing or orbit */
  limbs: THREE.Object3D[]
  height: number
}

const eye = () => mat(0xffffff, PINK, 3)

function eyes(body: THREE.Group, x: number, y: number, gap: number, size: number) {
  body.add(mesh(box, eye(), x, y, -gap, size * 0.6, size, size, false))
  body.add(mesh(box, eye(), x, y, gap, size * 0.6, size, size, false))
}

/** Models face +x. */
export function enemyModel(kind: EnemyKind): EnemyModel {
  const root = new THREE.Group()
  const body = new THREE.Group()
  const limbs: THREE.Object3D[] = []
  root.add(body)
  let height = 0.75

  if (kind === 'drifter') {
    body.add(mesh(dodeca, mat(0x4b3566, 0x2a0f45), 0, 0.33, 0, 0.23))
    body.add(mesh(ico, mat(0x6d4a8f), -0.06, 0.55, 0, 0.14))
    eyes(body, 0.19, 0.38, 0.08, 0.06)
    for (const z of [-0.22, 0.22]) {
      const fist = mesh(dodeca, mat(0x35254d), 0.04, 0.22, z, 0.09)
      body.add(fist)
      limbs.push(fist)
    }
  } else if (kind === 'skitter') {
    body.add(mesh(octa, mat(0xa8325f, 0x3d0a20), 0, 0.2, 0, 0.27, 0.13, 0.15))
    body.add(mesh(cone(0.07, 0.24, 4), mat(0xff7aa8, PINK, 0.6), -0.14, 0.34, 0).rotateZ(0.7))
    eyes(body, 0.2, 0.22, 0.05, 0.045)
    for (const [x, z] of [[0.1, -0.16], [-0.12, -0.16], [0.1, 0.16], [-0.12, 0.16]]) {
      const leg = mesh(box, mat(0x5a1a35), x, 0.1, z, 0.05, 0.2, 0.05)
      body.add(leg)
      limbs.push(leg)
    }
    height = 0.6
  } else if (kind === 'bulwark') {
    body.add(mesh(box, mat(0x55506e), 0, 0.42, 0, 0.42, 0.48, 0.5))
    body.add(mesh(box, mat(0x3a3652), 0.02, 0.76, 0, 0.28, 0.22, 0.28))
    body.add(mesh(box, mat(0x8a83a8, 0, 1, 0.45), 0.29, 0.42, 0, 0.08, 0.56, 0.6))
    body.add(mesh(octa, mat(PINK, PINK, 1.3), 0.35, 0.44, 0, 0.03, 0.14, 0.12, false))
    eyes(body, 0.17, 0.78, 0.07, 0.05)
    for (const z of [-0.33, 0.33]) body.add(mesh(dodeca, mat(0x6b6588), -0.02, 0.62, z, 0.15))
    for (const z of [-0.15, 0.15]) {
      const leg = mesh(box, mat(0x2d2942), 0, 0.12, z, 0.18, 0.24, 0.16)
      body.add(leg)
      limbs.push(leg)
    }
    height = 1.05
  } else if (kind === 'splitter' || kind === 'mote') {
    const s = kind === 'mote' ? 0.5 : 1
    body.add(mesh(ico, mat(0xff86c2, 0x9c1f6b, 0.9, 0.3), 0, 0.36 * s, 0, 0.27 * s))
    for (let i = 0; i < (kind === 'mote' ? 0 : 3); i++) {
      const bit = mesh(octa, mat(0xffc1e0, 0xd63d92, 1.2), 0, 0.4, 0, 0.09)
      body.add(bit)
      limbs.push(bit)
    }
    eyes(body, 0.23 * s, 0.4 * s, 0.07 * s, 0.05 * s)
    height = kind === 'mote' ? 0.45 : 0.85
  } else if (kind === 'gale') {
    const fly = new THREE.Group()
    fly.position.y = 0.95
    fly.add(mesh(octa, mat(0x3c5fa8, 0x10244f), 0, 0, 0, 0.3, 0.09, 0.13))
    for (const side of [-1, 1]) {
      const wing = new THREE.Group()
      const geo = shared(`wing:${side}`, () => {
        const shape = new THREE.BufferGeometry()
        shape.setAttribute('position', new THREE.Float32BufferAttribute([0.18, 0, 0, -0.2, 0, 0, -0.14, 0, 0.55 * side], 3))
        shape.computeVertexNormals()
        return shape
      })
      // its own cache entry (glow 1.01): this one is double-sided
      const wm = mat(0x6f9be8, 0x1d3c80, 1.01)
      wm.side = THREE.DoubleSide
      wing.add(mesh(geo, wm))
      wing.position.z = 0.08 * side
      wing.userData.side = side
      fly.add(wing)
      limbs.push(wing)
    }
    fly.add(mesh(box, mat(0x2d477d), -0.36, 0, 0, 0.3, 0.03, 0.03))
    eyes(fly, 0.24, 0.04, 0.05, 0.045)
    body.add(fly)
    height = 1.35
  } else if (kind === 'mender') {
    body.add(mesh(cone(0.27, 0.62, 7), mat(0x2f6b55, 0x0d2b20), 0, 0.31, 0))
    body.add(mesh(ico, mat(0x1d4436), 0, 0.64, 0, 0.14))
    eyes(body, 0.12, 0.64, 0.05, 0.04)
    const halo = mesh(torus(0.22, 0.028, 4, 16), mat(0x7dffb0, 0x3dff8a, 2.2), 0, 0.9, 0)
    halo.rotation.x = Math.PI / 2
    body.add(halo)
    limbs.push(halo)
    height = 1.05
  } else {
    body.add(mesh(dodeca, mat(0x2a1f4a, 0x1a0833), 0, 0.95, 0, 0.52))
    body.add(mesh(ico, mat(0xff9ac4, PINK, 2.4), 0.38, 0.98, 0, 0.2))
    for (let i = 0; i < 6; i++) {
      const rock = mesh(dodeca, mat(i % 2 ? 0x4a3a78 : 0x362a5c), 0, 0.9, 0, 0.13 + (i % 3) * 0.04)
      body.add(rock)
      limbs.push(rock)
    }
    body.add(mesh(cone(0.3, 0.5, 6), mat(0x1c1434), 0, 0.28, 0).rotateX(Math.PI))
    for (const z of [-0.24, 0.24]) body.add(mesh(cone(0.09, 0.4, 5), mat(PINK, PINK, 0.8), -0.05, 1.48, z).rotateX(z > 0 ? 0.35 : -0.35))
    height = 1.95
  }
  return { root, body, limbs, height }
}

export function animateEnemy(kind: EnemyKind, m: EnemyModel, t: number, seed: number) {
  const p = t * 8 + seed
  if (kind === 'drifter') {
    m.body.position.y = Math.abs(Math.sin(p * 0.6)) * 0.07
    m.limbs.forEach((l, i) => { l.position.x = 0.04 + Math.sin(p * 0.6 + i * Math.PI) * 0.1 })
  } else if (kind === 'skitter' || kind === 'bulwark') {
    const f = kind === 'skitter' ? 2 : 0.6
    m.limbs.forEach((l, i) => { l.rotation.z = Math.sin(p * f + (i % 2) * Math.PI) * 0.5 })
    if (kind === 'bulwark') m.body.rotation.x = Math.sin(p * 0.6) * 0.04
  } else if (kind === 'splitter' || kind === 'mote') {
    m.body.position.y = Math.sin(p * 0.7) * 0.06 + 0.04
    m.limbs.forEach((l, i) => {
      const a = t * 2.4 + i * 2.1 + seed
      l.position.set(Math.cos(a) * 0.36, 0.42 + Math.sin(a * 1.7) * 0.1, Math.sin(a) * 0.36)
    })
  } else if (kind === 'gale') {
    m.body.position.y = Math.sin(p * 0.35) * 0.12
    m.limbs.forEach(l => { l.rotation.x = -l.userData.side * Math.sin(p * 0.9) * 0.6 })
  } else if (kind === 'mender') {
    m.body.position.y = Math.sin(p * 0.4) * 0.05
    m.limbs[0].position.y = 0.9 + Math.sin(t * 4 + seed) * 0.06
  } else {
    m.body.position.y = Math.sin(t * 2 + seed) * 0.08
    m.limbs.forEach((l, i) => {
      const a = t * 1.5 + i * Math.PI / 3
      l.position.set(Math.cos(a) * 0.82, 0.9 + Math.sin(a * 2 + i) * 0.25, Math.sin(a) * 0.82)
      l.rotation.set(a, a * 1.3, 0)
    })
  }
}

export function beaconModel(): { root: THREE.Group; crystal: THREE.Object3D; rings: THREE.Object3D[] } {
  const root = new THREE.Group()
  root.add(stonework(shared('beacon', () => masonryRing(0.86, 4, 0.13, 0.13, STONE, 21))))
  root.add(...brickwork('beacon', beaconTower))
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4
    root.add(mesh(cyl(0.05, 0.075, 0.7, 10), mat(STONE), Math.cos(a) * 0.6, 0.6, Math.sin(a) * 0.6))
    root.add(mesh(cyl(0.1, 0.05, 0.08, 10), iron(), Math.cos(a) * 0.6, 0.98, Math.sin(a) * 0.6))
    root.add(mesh(ico, mat(GOLD, 0xff8a2a, 4, 0.5, 'smooth'), Math.cos(a) * 0.6, 1.07, Math.sin(a) * 0.6, 0.07, 0.1, 0.07))
  }
  const crystal = mesh(octa, mat(0xcfc0ff, VIOLET, 1.05, 0.06, 'smooth'), 0, BEACON_TIP, 0, 0.34, 0.6, 0.34)
  root.add(crystal)
  const rings = [0.62, 0.8].map((radius, i) => {
    const ring = mesh(torus(radius, 0.018, 8, 64), mat(i ? TEAL : GOLD, i ? TEAL : GOLD, 1.3, 0.3, 'smooth'), 0, BEACON_TIP, 0)
    root.add(ring)
    return ring
  })
  return { root, crystal, rings }
}

/** The gate they come through: two leaning horns of black rock around a turning wound of light. */
export function riftModel(): { root: THREE.Group; rings: THREE.Object3D[] } {
  const root = new THREE.Group()
  const rock = mat(0x35303a, 0, 1, 0.75)
  for (const side of [-1, 1]) {
    // a horn built of shrinking stones that curl inward
    for (let k = 0; k < 7; k++) {
      const t = k / 6, s = 0.27 * (1 - t * 0.72)
      const stone = mesh(dodeca, rock, 0, 0.12 + t * 2.0, side * (0.62 + Math.sin(t * 2.6) * 0.16 - t * t * 0.42), s, s * 1.55, s * 0.95)
      stone.rotation.set(-side * t * 0.55, k * 1.3, 0)
      root.add(stone)
      if (k % 2) root.add(mesh(octa, mat(PINK, PINK, 2.4, 0.3, 'smooth'), 0.12 - t * 0.05, 0.14 + t * 2.0, side * (0.56 + Math.sin(t * 2.6) * 0.16 - t * t * 0.42), 0.035, 0.11 * (1.2 - t * 0.5), 0.035, false))
    }
    for (let k = 0; k < 3; k++) root.add(mesh(dodeca, rock, 0.25 - k * 0.24, 0.04, side * (0.72 + (k % 2) * 0.14), 0.13 - k * 0.02))
  }
  root.add(mesh(octa, mat(PINK, PINK, 3, 0.2, 'smooth'), 0, 2.3, 0, 0.09, 0.2, 0.09, false))
  const veil = new THREE.Mesh(shared('veil', () => new THREE.CircleGeometry(1, 40).scale(0.55, 0.95, 1).rotateY(Math.PI / 2)), veilMaterial())
  veil.position.y = 1.02
  veil.userData.shared = true
  root.add(veil)
  return { root, rings: [] }
}

let veilShader: THREE.ShaderMaterial | null = null
const veilMaterial = () => veilShader ??= new THREE.ShaderMaterial({
  uniforms: { grain: grainMap, clock }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D grain; uniform float clock;
    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p), a = atan(p.y, p.x) / 6.2832;
      float swirl = texture2D(grain, vec2(a * 2.0 + r * 0.9 - clock * 0.13, r * 0.55 - clock * 0.22)).r;
      float fine = texture2D(grain, vec2(a * 4.0 - r * 1.4 + clock * 0.21, r * 0.9 - clock * 0.4)).g;
      float body = smoothstep(1.0, 0.72, r + (swirl - 0.5) * 0.35);
      float hot = smoothstep(0.42, 0.75, swirl * 0.65 + fine * 0.45) + smoothstep(0.55, 0.0, r) * 0.5 + smoothstep(0.62, 0.9, r) * 0.7;
      vec3 c = mix(vec3(0.16, 0.0, 0.1), vec3(3.4, 0.35, 1.1), hot);
      gl_FragColor = vec4(c, body * 0.94);
    }`,
})
