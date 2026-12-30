/** The floating island and everything that is only scenery. */
import * as THREE from 'three'
import type { Biome } from '../engine/data'
import type { Game } from '../engine/game'
import { box, cone, cyl, dodeca, hash, ico, mat, mesh, octa } from './kit'

export interface Palette {
  sky: [string, string, string]
  grass: number[]
  soil: number
  rock: number[]
  leaf: number[]
  cloud: number
  sun: number
  sunPower: number
  hemiSky: number
  hemiGround: number
  hemiPower: number
  mote: number
}

export const PALETTES: Record<Biome, Palette> = {
  dawn: {
    sky: ['#1b1b4d', '#6a4a8f', '#ff9d7e'],
    grass: [0x5f9e78, 0x679f6f, 0x57947a, 0x72a873],
    soil: 0x8a5d52, rock: [0x625579, 0x54496c, 0x71618a],
    leaf: [0xff9fc0, 0xf27fa8, 0xffc2d4],
    cloud: 0xc99ac8, sun: 0xffbd85, sunPower: 2.4, hemiSky: 0x7f86e8, hemiGround: 0x4a2f55, hemiPower: 0.95, mote: 0xffd9a0,
  },
  amber: {
    sky: ['#2a1440', '#a4486b', '#ffb063'],
    grass: [0xc99552, 0xbd8a4c, 0xd1a05c, 0xb8864f],
    soil: 0x7d4a3a, rock: [0x6e4659, 0x5c3b50, 0x805264],
    leaf: [0xe8603c, 0xf08a3c, 0xc9443f],
    cloud: 0xd98f8a, sun: 0xffb070, sunPower: 2.6, hemiSky: 0xc78ad0, hemiGround: 0x60323a, hemiPower: 1.0, mote: 0xffb060,
  },
  storm: {
    sky: ['#05051a', '#1d1750', '#4d2f7a'],
    grass: [0x3f5f78, 0x45687d, 0x385770, 0x4a6b86],
    soil: 0x3d3454, rock: [0x2f2a4a, 0x26223e, 0x3a3358],
    leaf: [0x3fd0c0, 0x2ba6a8, 0x6a8cff],
    cloud: 0x6e5aa8, sun: 0x9fb4ff, sunPower: 1.7, hemiSky: 0x5b63d6, hemiGround: 0x2a1a44, hemiPower: 1.2, mote: 0x9fe8ff,
  },
}

export function skyTexture(p: Palette): THREE.CanvasTexture {
  const cv = document.createElement('canvas')
  cv.width = 4
  cv.height = 512
  const x = cv.getContext('2d')!
  const grad = x.createLinearGradient(0, 0, 0, 512)
  grad.addColorStop(0, p.sky[0])
  grad.addColorStop(0.55, p.sky[1])
  grad.addColorStop(1, p.sky[2])
  x.fillStyle = grad
  x.fillRect(0, 0, 4, 512)
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

let puff: THREE.CanvasTexture | null = null
const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true })
const waters = new Map<number, THREE.MeshBasicMaterial>()
function water(opacity: number) {
  let m = waters.get(opacity)
  if (!m) waters.set(opacity, m = new THREE.MeshBasicMaterial({ color: 0x9fe4ff, transparent: true, opacity, depthWrite: false }))
  return m
}

function puffTexture(): THREE.CanvasTexture {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 128
  const x = cv.getContext('2d')!
  for (let i = 0; i < 22; i++) {
    const px = 30 + hash(i, 1) * 68, py = 48 + hash(i, 2) * 34, r = 14 + hash(i, 3) * 22
    const g = x.createRadialGradient(px, py, 0, px, py, r)
    g.addColorStop(0, 'rgba(255,255,255,0.34)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    x.fillStyle = g
    x.fillRect(0, 0, 128, 128)
  }
  return new THREE.CanvasTexture(cv)
}

function instanced(geo: THREE.BufferGeometry, material: THREE.Material, items: { m: THREE.Matrix4; color: number }[]) {
  const im = new THREE.InstancedMesh(geo, material, items.length)
  const color = new THREE.Color()
  items.forEach((it, i) => {
    im.setMatrixAt(i, it.m)
    im.setColorAt(i, color.setHex(it.color))
  })
  im.castShadow = true
  im.receiveShadow = true
  return im
}

const compose = (x: number, y: number, z: number, sx: number, sy: number, sz: number, ry = 0, rx = 0) =>
  new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)),
    new THREE.Vector3(sx, sy, sz),
  )

export interface Island {
  root: THREE.Group
  animate: (t: number) => void
  /** frees what was made for this island alone */
  dispose: () => void
}

export function buildIsland(g: Game): Island {
  const p = PALETTES[g.island.biome]
  const root = new THREE.Group()
  const ox = g.w / 2, oz = g.h / 2
  const land = (c: number, r: number) => c >= 0 && r >= 0 && c < g.w && r < g.h && g.tiles[r * g.w + c] !== 0

  /** 0 at the rim, larger inland: the underside hangs deeper in the middle. */
  const depth = (c: number, r: number) => {
    for (let d = 1; d <= 4; d++) {
      for (let dr = -d; dr <= d; dr++) for (let dc = -d; dc <= d; dc++) if (!land(c + dc, r + dr)) return d - 1
    }
    return 4
  }

  const tops: { m: THREE.Matrix4; color: number }[] = []
  const soil: typeof tops = []
  const under: typeof tops = []
  const tufts: typeof tops = []
  const pebbles: typeof tops = []
  const flowers: typeof tops = []

  for (let r = 0; r < g.h; r++) {
    for (let c = 0; c < g.w; c++) {
      if (!land(c, r)) continue
      const x = c + 0.5 - ox, z = r + 0.5 - oz, d = depth(c, r), n = hash(c, r)
      tops.push({ m: compose(x, -0.11 - n * 0.015, z, 0.985, 0.22, 0.985), color: p.grass[Math.floor(hash(r, c) * p.grass.length)] })
      const s = 0.45 + n * 0.25
      soil.push({ m: compose(x, -0.22 - s / 2, z, 1.0, s, 1.0), color: p.soil })
      const hang = 0.5 + d * 0.75 + hash(c * 3, r) * 0.9
      under.push({ m: compose(x, -0.2 - s - hang / 2, z, 0.82 + n * 0.3, hang, 0.82 + n * 0.3, n * 6, Math.PI), color: p.rock[Math.floor(n * p.rock.length)] })
      const i = r * g.w + c
      if (g.tiles[i] === 1 && i !== g.core && !g.spawns.includes(i)) {
        for (let k = 0; k < 2; k++) {
          if (hash(c + k * 9, r + 5) > 0.55) continue
          const tx = x + (hash(c, r + k) - 0.5) * 0.8, tz = z + (hash(c + k, r) - 0.5) * 0.8
          tufts.push({ m: compose(tx, 0.045, tz, 0.035, 0.09 + hash(k, c) * 0.06, 0.035, k), color: p.grass[(k + c) % p.grass.length] })
        }
        if (hash(c + 31, r) > 0.82) pebbles.push({ m: compose(x + n * 0.5 - 0.25, 0.02, z - n * 0.4 + 0.2, 0.07, 0.045, 0.07, n * 5), color: p.rock[2] })
        if (hash(c, r + 77) > 0.86) flowers.push({ m: compose(x - n * 0.5 + 0.2, 0.06, z + n * 0.4 - 0.2, 0.045, 0.045, 0.045), color: p.leaf[c % p.leaf.length] })
      }
    }
  }
  root.add(instanced(box, white, tops))
  root.add(instanced(box, white, soil))
  root.add(instanced(cone(0.62, 1, 5), white, under))
  if (tufts.length) root.add(instanced(cone(1, 1, 3), white, tufts))
  if (pebbles.length) root.add(instanced(dodeca, white, pebbles))
  if (flowers.length) root.add(instanced(ico, white, flowers))

  const sway: THREE.Object3D[] = []
  for (let r = 0; r < g.h; r++) {
    for (let c = 0; c < g.w; c++) {
      const t = g.tiles[r * g.w + c]
      if (t < 2) continue
      const x = c + 0.5 - ox, z = r + 0.5 - oz, n = hash(c, r)
      if (t === 2) {
        root.add(mesh(dodeca, mat(p.rock[0]), x - 0.1, 0.2, z, 0.34, 0.32 + n * 0.25, 0.34))
        root.add(mesh(dodeca, mat(p.rock[2]), x + 0.24, 0.1, z + 0.2, 0.2))
        if (n > 0.55) root.add(mesh(octa, mat(0xbfa8ff, 0x7c4dff, 1.5, 0.3), x + 0.1, 0.55, z - 0.18, 0.08, 0.22, 0.08))
      } else {
        const tree = new THREE.Group()
        tree.position.set(x, 0, z)
        const h = 0.45 + n * 0.3
        tree.add(mesh(cyl(0.05, 0.09, h, 5), mat(0x6b4436), 0, h / 2, 0))
        if (g.island.biome === 'storm') {
          for (let k = 0; k < 3; k++) tree.add(mesh(cone(0.34 - k * 0.08, 0.36, 6), mat(p.leaf[k % 3], p.leaf[k % 3], 0.18), 0, h + k * 0.2, 0))
        } else {
          tree.add(mesh(ico, mat(p.leaf[0]), 0, h + 0.18, 0, 0.3))
          tree.add(mesh(ico, mat(p.leaf[1]), 0.18, h + 0.05, 0.1, 0.2))
          tree.add(mesh(ico, mat(p.leaf[2]), -0.16, h + 0.08, -0.08, 0.18))
        }
        tree.scale.setScalar(0.9 + hash(r, c) * 0.35)
        sway.push(tree)
        root.add(tree)
      }
    }
  }

  // lanterns on the rim
  const rim: [number, number][] = []
  for (let r = 0; r < g.h; r++) for (let c = 0; c < g.w; c++) {
    if (g.tiles[r * g.w + c] === 1 && depth(c, r) === 0 && !g.spawns.includes(r * g.w + c) && r * g.w + c !== g.core && hash(c + 3, r + 11) > 0.84) rim.push([c, r])
  }
  for (const [c, r] of rim) {
    const x = c + 0.5 - ox + (land(c - 1, r) ? 0.38 : -0.38), z = r + 0.5 - oz + (land(c, r - 1) ? 0.38 : -0.38)
    root.add(mesh(box, mat(0x3a2f4f), x, 0.22, z, 0.05, 0.44, 0.05))
    root.add(mesh(box, mat(0xffd9a0, 0xffa53d, 2.4), x, 0.48, z, 0.1, 0.12, 0.1))
  }

  // old pillars and crystal clusters on the rim
  for (let r = 0; r < g.h; r++) for (let c = 0; c < g.w; c++) {
    const idx = r * g.w + c
    if (g.tiles[idx] !== 1 || depth(c, r) !== 0 || g.spawns.includes(idx) || idx === g.core) continue
    const x = c + 0.5 - ox, z = r + 0.5 - oz, n = hash(c + 17, r + 5)
    const ex = !land(c - 1, r) ? -0.36 : !land(c + 1, r) ? 0.36 : 0
    const ez = !land(c, r - 1) ? -0.36 : !land(c, r + 1) ? 0.36 : 0
    if (n > 0.86) {
      const h = 0.35 + hash(c, r + 9) * 0.6
      root.add(mesh(cyl(0.09, 0.11, h, 6), mat(0xb7abc4), x + ex, h / 2, z + ez))
      root.add(mesh(box, mat(0xcfc4da), x + ex, h + 0.04, z + ez, 0.26, 0.08, 0.26))
    } else if (n > 0.72) {
      for (let k = 0; k < 3; k++) {
        const crystal = mesh(octa, mat(0x9ff3ff, p.leaf[0], 0.9, 0.3), x + ex + (k - 1) * 0.09, 0.1 + (k === 1 ? 0.08 : 0), z + ez, 0.05, 0.14 + (k === 1 ? 0.08 : 0), 0.05)
        crystal.rotation.z = (k - 1) * -0.35
        root.add(crystal)
      }
    } else if (n > 0.56) {
      root.add(mesh(ico, mat(p.grass[0]), x + ex, 0.08, z + ez, 0.16, 0.13, 0.16))
      root.add(mesh(ico, mat(p.grass[3]), x + ex * 0.7 + 0.14, 0.06, z + ez * 0.8, 0.1))
    }
  }

  // a waterfall spilling off the near edge
  let fall: [number, number] | null = null
  for (let r = g.h - 1; r >= 0 && !fall; r--) {
    for (let c = Math.floor(g.w * 0.3); c < g.w; c++) if (g.tiles[r * g.w + c]) { fall = [c, r]; break }
  }
  const drops: THREE.Mesh[] = []
  if (fall) {
    const x = fall[0] + 0.5 - ox, z = fall[1] + 1 - oz
    // a thin stream across the last tile, then a sheet that fades as it drops
    root.add(mesh(box, water(0.55), x, 0.006, z - 0.25, 0.34, 0.012, 0.5, false))
    for (let k = 0; k < 6; k++) {
      root.add(mesh(box, water(0.5 * (1 - k / 6.5)), x, -0.4 - k * 0.8, z + 0.05 + k * 0.012, 0.34 + k * 0.035, 0.8, 0.04, false))
    }
    const foam = water(0.75)
    for (let k = 0; k < 28; k++) {
      const drop = mesh(box, foam, x + (hash(k, 21) - 0.5) * 0.42, 0, z + 0.09 + hash(k, 22) * 0.05, 0.022, 0.18 + hash(k, 23) * 0.3, 0.022, false)
      drop.userData.phase = hash(k, 24)
      drops.push(drop)
      root.add(drop)
    }
  }

  // rocks drifting around the island
  const drift: { o: THREE.Object3D; y: number; k: number }[] = []
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2 + hash(k) * 0.4
    const rock = new THREE.Group()
    const s = 0.18 + hash(k, 4) * 0.42
    rock.add(mesh(dodeca, mat(p.rock[k % 3]), 0, 0, 0, s, s * 0.8, s))
    rock.add(mesh(dodeca, mat(p.grass[k % p.grass.length]), 0, s * 0.55, 0, s * 0.75, s * 0.28, s * 0.75))
    const y = -1.5 - hash(k, 2) * 2.5
    rock.position.set(Math.cos(a) * (ox + 1.8 + hash(k, 7) * 2), y, Math.sin(a) * (oz + 1.8 + hash(k, 8) * 2))
    drift.push({ o: rock, y, k })
    root.add(rock)
  }

  // sea of clouds
  puff ??= puffTexture()
  const clouds: { s: THREE.Sprite; x: number; speed: number }[] = []
  for (let k = 0; k < 70; k++) {
    const sm = new THREE.SpriteMaterial({ map: puff, color: p.cloud, transparent: true, opacity: 0.1 + hash(k, 5) * 0.2, depthWrite: false })
    const s = new THREE.Sprite(sm)
    const size = 5 + hash(k, 6) * 9
    s.scale.set(size, size * 0.6, 1)
    const x = (hash(k, 1) - 0.5) * 46
    s.position.set(x, -9 - hash(k, 3) * 4, (hash(k, 2) - 0.5) * 38)
    clouds.push({ s, x, speed: 0.12 + hash(k, 9) * 0.25 })
    root.add(s)
  }

  return {
    root,
    dispose() {
      root.traverse(o => {
        if (o instanceof THREE.InstancedMesh) o.dispose()
        else if (o instanceof THREE.Sprite) o.material.dispose()
      })
    },
    animate(t) {
      for (const d of drops) d.position.y = -(((t * 0.75 + d.userData.phase) % 1) ** 1.6) * 5
      for (const c of clouds) c.s.position.x = ((c.x + t * c.speed + 23) % 46) - 23
      for (const d of drift) {
        d.o.position.y = d.y + Math.sin(t * 0.6 + d.k) * 0.25
        d.o.rotation.y = t * 0.08 + d.k
      }
      sway.forEach((s, i) => { s.rotation.z = Math.sin(t * 1.3 + i) * 0.035 })
    },
  }
}
