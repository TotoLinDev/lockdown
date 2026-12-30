/** Boulders, trees, bushes and old stonework. Each kind ends up as one merged mesh. */
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { hash } from './kit'
import type { Palette } from './palette'
import { GUST, gusts, patch } from './surface'
import { spray } from './textures'

const UP = new THREE.Vector3(0, 1, 0)

/** Paints a whole geometry one colour, optionally darker towards the bottom. */
function paint(geo: THREE.BufferGeometry, color: THREE.Color): THREE.BufferGeometry {
  const n = geo.attributes.position.count, data = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) color.toArray(data, i * 3)
  geo.setAttribute('color', new THREE.BufferAttribute(data, 3))
  return geo
}
function merged(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const plain = parts.map(p => {
    const q = p.index ? p.toNonIndexed() : p
    if (q !== p) p.dispose()
    return q
  })
  const out = mergeGeometries(plain)!
  plain.forEach(p => p.dispose())
  return out
}

/* ---------- boulders ---------- */

/** A ball with slabs split off it, the way real rock breaks. */
export function boulder(seed: number, detail = 5): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1, detail)
  geo.deleteAttribute('uv')
  const cuts = Array.from({ length: 15 }, (_, k) => {
    const a = hash(seed, k) * Math.PI * 2, y = hash(seed + 5, k) * 1.7 - 0.7
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    return { n: new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).normalize(), d: 0.56 + hash(seed + 9, k) * 0.3 }
  })
  const pos = geo.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const wave = Math.sin(v.x * 5 + seed) * Math.sin(v.y * 6 + seed * 2) * Math.sin(v.z * 5.5 + seed * 3)
    for (const { n, d } of cuts) {
      const over = v.dot(n) - d
      if (over > 0) v.addScaledVector(n, -over * 0.94)
    }
    v.multiplyScalar(1 + wave * 0.05)
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  geo.computeVertexNormals()
  return geo
}

export function rockMaterial(moss: number, mossy = 0.8, wet = 0): THREE.MeshStandardMaterial {
  return patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 - wet * 0.35, metalness: 0 }), 'rock', { moss: { value: new THREE.Color(moss) }, growth: { value: mossy } }, {
    vertexHead: 'varying vec3 vAt, vFace;',
    vertexEnd: 'vAt = transformed; vFace = normal;',
    head: 'varying vec3 vAt, vFace; uniform vec3 moss; uniform float growth;',
    color: `
      vec4 gr = grainAt(vAt * 0.62, vFace), big = grainAt(vAt * 0.21 + 0.3, vFace);
      diffuseColor.rgb *= (0.5 + 1.0 * big.r) * (0.5 + 0.5 * gr.b) * (0.75 + 0.5 * gr.g);
      float mossy = smoothstep(0.64, 0.82, vFace.y * 0.36 + big.r * 0.7 + (gr.g - 0.5) * 0.4);
      diffuseColor.rgb = mix(diffuseColor.rgb, moss * (0.35 + 1.1 * gr.g), mossy * growth);
      diffuseColor.rgb *= 0.45 + 0.55 * smoothstep(-0.05, 0.3, vAt.y);
      float relief = gr.g * 0.35 + gr.b * 0.65;`,
    normal: 'normal = bumped(-vViewPosition, normal, relief, 0.06);',
  })
}

/** Rock for one blocked cell: a big stone, a companion and rubble. */
export function outcrop(x: number, z: number, seed: number, crowded: number, p: Palette): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = []
  const add = (dx: number, dz: number, s: number, tall: number, k: number, detail: number) => {
    const tone = new THREE.Color(p.rock).multiplyScalar(0.8 + hash(seed, k) * 0.45)
    const geo = boulder(seed * 7 + k, detail)
    geo.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(x + dx, s * tall * 0.32, z + dz),
      new THREE.Quaternion().setFromEuler(new THREE.Euler((hash(seed, k + 3) - 0.5) * 0.5, hash(seed, k + 4) * 6.3, (hash(seed, k + 5) - 0.5) * 0.5)),
      new THREE.Vector3(s, s * tall, s * (0.8 + hash(seed, k + 6) * 0.3))))
    parts.push(paint(geo, tone))
  }
  const h = 0.95 + hash(seed, 1) * 0.35 + crowded * 0.16
  add((hash(seed, 2) - 0.5) * 0.12, (hash(seed, 3) - 0.5) * 0.12, 0.56, h, 10, 6)
  add(0.3 * (hash(seed, 4) > 0.5 ? 1 : -1), 0.26, 0.27, 0.8, 20, 4)
  for (let k = 0; k < 4; k++) {
    const a = hash(seed, 30 + k) * 6.3
    add(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.06 + hash(seed, 40 + k) * 0.08, 0.8, 50 + k, 1)
  }
  return parts
}

/* ---------- trees ---------- */

function limb(a: THREE.Vector3, b: THREE.Vector3, ra: number, rb: number): THREE.BufferGeometry {
  const len = a.distanceTo(b)
  const geo = new THREE.CylinderGeometry(rb, ra, len, 6, 1, true)
  geo.deleteAttribute('uv')
  geo.translate(0, len / 2, 0)
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, b.clone().sub(a).normalize()))
  geo.translate(a.x, a.y, a.z)
  return geo
}

const card = (() => {
  const geo = new THREE.PlaneGeometry(1, 1)
  return geo
})()

/** One leafy card. Its normal points away from the heart of the crown, so the crown shades as a volume. */
function leafCard(at: THREE.Vector3, size: number, turn: THREE.Quaternion, heart: THREE.Vector3, color: THREE.Color): THREE.BufferGeometry {
  const geo = card.clone().toNonIndexed()
  geo.applyMatrix4(new THREE.Matrix4().compose(at, turn, new THREE.Vector3(size, size, size)))
  const pos = geo.attributes.position, nor = geo.attributes.normal, v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).sub(heart)
    v.y += 0.12
    v.normalize()
    nor.setXYZ(i, v.x, v.y, v.z)
  }
  return paint(geo, color)
}

export interface Plants { wood: THREE.BufferGeometry[]; leaves: THREE.BufferGeometry[] }

export function broadleaf(out: Plants, x: number, z: number, seed: number, p: Palette) {
  let n = 0
  const rnd = () => hash(seed * 3.1 + 7, ++n)
  const base = new THREE.Vector3(x, -0.06, z)
  const heart = new THREE.Vector3(x, 0.95, z)
  const tips: THREE.Vector3[] = []
  const bark = new THREE.Color(p.bark)
  const grow = (from: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, depth: number) => {
    let a = from
    for (let k = 0; k < 2; k++) {
      dir.add(new THREE.Vector3((rnd() - 0.5) * 0.55, 0.12, (rnd() - 0.5) * 0.55)).normalize()
      const b = a.clone().addScaledVector(dir, len / 2)
      const thin = r * (k ? 0.68 : 0.84)
      out.wood.push(paint(limb(a, b, k ? r * 0.84 : r, thin), bark))
      a = b
    }
    if (depth >= 2) tips.push(a.clone())
    if (depth === 3) return
    const forks = depth === 0 ? 4 : 2 + (rnd() > 0.5 ? 1 : 0)
    const spin = rnd() * 6.3
    for (let k = 0; k < forks; k++) {
      const around = spin + k * Math.PI * 2 / forks
      const d = dir.clone().multiplyScalar(0.75).add(new THREE.Vector3(Math.cos(around), 0.15, Math.sin(around)).multiplyScalar(0.8)).normalize()
      grow(a, d, len * (0.6 + rnd() * 0.15), r * 0.6, depth + 1)
    }
  }
  grow(base, new THREE.Vector3((rnd() - 0.5) * 0.3, 1, (rnd() - 0.5) * 0.3), 0.5 + rnd() * 0.08, 0.075, 0)
  // roots gripping the ground
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + rnd()
    out.wood.push(paint(limb(new THREE.Vector3(x, 0.1, z), new THREE.Vector3(x + Math.cos(a) * 0.2, -0.05, z + Math.sin(a) * 0.2), 0.045, 0.012), bark))
  }
  const turn = new THREE.Quaternion(), euler = new THREE.Euler()
  for (const tip of tips) for (let k = 0; k < 4; k++) {
    const at = tip.clone().add(new THREE.Vector3((rnd() - 0.5) * 0.26, (rnd() - 0.3) * 0.18, (rnd() - 0.5) * 0.26))
    const tone = new THREE.Color(p.leaf[Math.floor(rnd() * p.leaf.length)]).multiplyScalar(0.72 + 0.5 * Math.min(1, Math.max(0, (at.y - 0.5) * 1.1)) + rnd() * 0.12)
    turn.setFromEuler(euler.set(-0.7 + (rnd() - 0.5) * 1.6, rnd() * 6.3, rnd() * 6.3))
    out.leaves.push(leafCard(at, 0.2 + rnd() * 0.12, turn, heart, tone))
  }
}

export function conifer(out: Plants, x: number, z: number, seed: number, p: Palette) {
  const rnd = (k: number) => hash(seed * 2.3 + 1, k)
  const tall = 1.25 + rnd(1) * 0.45
  const lean = new THREE.Vector3((rnd(2) - 0.5) * 0.1, tall, (rnd(3) - 0.5) * 0.1)
  const foot = new THREE.Vector3(x, -0.05, z)
  out.wood.push(paint(limb(foot, foot.clone().add(lean), 0.065, 0.008), new THREE.Color(p.bark)))
  const tiers = 13
  for (let t = 0; t < tiers; t++) {
    const up = t / (tiers - 1), y = 0.2 + up * (tall - 0.22)
    const reach = (1 - up) * 0.5 + 0.07, count = up > 0.85 ? 4 : 7
    const heart = new THREE.Vector3(x + lean.x * up, y - 0.12, z + lean.z * up)
    for (let k = 0; k < count; k++) {
      const a = k * Math.PI * 2 / count + t * 0.9 + rnd(t * 9 + k) * 0.4
      const geo = card.clone().toNonIndexed()
      const size = reach * (0.85 + rnd(t * 7 + k) * 0.3)
      // stem at the trunk, pointing out and drooping
      geo.translate(0.5, 0, 0).rotateX(-Math.PI / 2 + (rnd(t + k * 5) - 0.5) * 0.7)
      geo.scale(size, 1, Math.min(0.42, size * 0.95)).rotateZ(-0.42 - rnd(k + t) * 0.2 + up * 0.5).rotateY(a).translate(heart.x, y, heart.z)
      const pos = geo.attributes.position, nor = geo.attributes.normal, v = new THREE.Vector3()
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).sub(heart).normalize()
        nor.setXYZ(i, v.x, v.y + 0.35, v.z)
      }
      out.leaves.push(paint(geo, new THREE.Color(p.leaf[(t + k) % p.leaf.length]).multiplyScalar(0.75 + up * 0.6 + rnd(k * 3 + t) * 0.3)))
    }
  }
}

export function bush(out: Plants, x: number, z: number, seed: number, leafy: number) {
  const heart = new THREE.Vector3(x, 0.02, z), turn = new THREE.Quaternion(), euler = new THREE.Euler()
  for (let k = 0; k < 9; k++) {
    const r = (n: number) => hash(seed + n, k)
    const at = new THREE.Vector3(x + (r(1) - 0.5) * 0.24, 0.05 + r(2) * 0.12, z + (r(3) - 0.5) * 0.24)
    turn.setFromEuler(euler.set(-0.7 + (r(4) - 0.5) * 1.4, r(5) * 6.3, r(6) * 6.3))
    out.leaves.push(leafCard(at, 0.15 + r(7) * 0.08, turn, heart, new THREE.Color(leafy).multiplyScalar(0.7 + r(8) * 0.7)))
  }
}

export function plantMeshes(plants: Plants, p: Palette, needles: boolean): THREE.Mesh[] {
  const bark = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), 'bark', {}, {
    vertexHead: 'varying vec3 vAt, vFace;', vertexEnd: 'vAt = transformed; vFace = normal;', head: 'varying vec3 vAt, vFace;',
    color: 'vec4 gr = grainAt(vAt * vec3(2.6, 0.7, 2.6), vFace); diffuseColor.rgb *= 0.35 + 1.3 * gr.g; float relief = gr.g;',
    normal: 'normal = bumped(-vViewPosition, normal, relief, 0.04);',
  })
  const leaf = patch(new THREE.MeshStandardMaterial({
    vertexColors: true, map: spray(needles ? 'needle' : 'leaf', hash), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75 - p.wet * 0.2,
  }), 'leaf', { gusts }, {
    vertexHead: GUST,
    vertex: `float bend = max(0.0, position.y - 0.1);
      transformed.x += sin(clock * 1.3 + position.x * 1.7 + position.z) * 0.022 * bend + sin(clock * 3.7 + position.z * 9.0 + position.y * 7.0) * 0.008 * bend;
      vec2 air = gustAt(position.xz); transformed.xz += air * 0.16 * bend;`,
    softNormal: true,
  })
  const wood = new THREE.Mesh(merged(plants.wood), bark), leaves = new THREE.Mesh(merged(plants.leaves), leaf)
  for (const m of [wood, leaves]) m.castShadow = m.receiveShadow = true
  return [wood, leaves]
}

/* ---------- old stonework ---------- */

/** A block with worn edges. */
function block(w: number, h: number, d: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, h, d, 2, 2, 2)
  geo.deleteAttribute('uv')
  const flat = geo.toNonIndexed()
  geo.dispose()
  const pos = flat.attributes.position, wear = Math.min(w, h, d) * 0.13
  for (let i = 0; i < pos.count; i++) {
    const s = [pos.getX(i) / w * 2, pos.getY(i) / h * 2, pos.getZ(i) / d * 2]
    const outer = s.filter(v => Math.abs(v) > 0.9).length
    const pull = outer >= 3 ? 1 : outer === 2 ? 0.55 : 0
    const chip = 0.6 + hash(Math.round(s[0]) * 3 + Math.round(s[1]) * 7 + seed, Math.round(s[2]) * 5 + seed) * 0.9
    pos.setXYZ(i, ...([w, h, d].map((_, k) => [pos.getX(i), pos.getY(i), pos.getZ(i)][k] - (Math.abs(s[k]) > 0.9 ? Math.sign(s[k]) * wear * pull * chip : 0)) as [number, number, number]))
  }
  flat.computeVertexNormals()
  return flat
}

const tone = (hex: number, seed: number) => new THREE.Color(hex).multiplyScalar(0.72 + hash(seed, 3) * 0.55)

/** A low battlement of fitted stones filling one cell. */
export function masonryWall(hex: number, seed: number): THREE.BufferGeometry {
  const parts = [paint(new THREE.BoxGeometry(0.8, 0.5, 0.8).translate(0, 0.25, 0), new THREE.Color(hex).multiplyScalar(0.25))]
  parts[0].deleteAttribute('uv')
  const H = 0.17
  for (let row = 0; row < 3; row++) for (let face = 0; face < 4; face++) {
    const widths = row % 2 ? [0.24, 0.36, 0.3] : [0.34, 0.24, 0.32]
    let at = -0.45
    widths.forEach((w, k) => {
      const s = seed * 50 + row * 13 + face * 5 + k
      const b = block(w - 0.012, H - 0.012, 0.16, s)
      b.translate(at + w / 2, H * (row + 0.5), 0.39 + (hash(s, 2) - 0.5) * 0.035).rotateY(face * Math.PI / 2)
      parts.push(paint(b, tone(hex, s)))
      at += w
    })
  }
  for (let k = 0; k < 9; k++) {
    const s = seed * 31 + k
    const b = block(0.3, 0.07, 0.3, s).translate((k % 3 - 1) * 0.31, 0.535 + hash(s, 1) * 0.015, (Math.floor(k / 3) - 1) * 0.31)
    parts.push(paint(b, tone(hex, s + 9).multiplyScalar(0.9)))
  }
  for (const [x, z] of [[-0.33, -0.33], [0.33, -0.33], [-0.33, 0.33], [0.33, 0.33]]) {
    const s = seed * 17 + x * 10 + z * 3
    parts.push(paint(block(0.25, 0.2, 0.25, s).rotateY((hash(s, 4) - 0.5) * 0.12).translate(x, 0.66, z), tone(hex, s)))
  }
  return merged(parts)
}

/** A round footing of wedge stones, `courses` high, stepping inwards. */
export function masonryRing(radius: number, courses: number, height: number, step: number, hex: number, seed: number): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = []
  for (let row = 0; row < courses; row++) {
    const r = radius - row * step, count = Math.max(6, Math.round(r * 24)), width = Math.PI * 2 * r / count
    const core = new THREE.CylinderGeometry(r - 0.03, r - 0.03, height, 12)
    core.deleteAttribute('uv')
    parts.push(paint(core.translate(0, height * (row + 0.5), 0), new THREE.Color(hex).multiplyScalar(0.7)))
    for (let k = 0; k < count; k++) {
      const s = seed * 40 + row * 19 + k
      const depth = Math.min(0.2, r * 0.6)
      const b = block(depth, height - 0.008 + (hash(s, 8) - 0.5) * 0.02, width * 0.97, s)
      b.translate(r - depth / 2 + (hash(s, 6) - 0.5) * 0.03, height * (row + 0.5) + 0.004, 0).rotateY((k + (row % 2) / 2) * Math.PI * 2 / count)
      parts.push(paint(b, tone(hex, s)))
    }
  }
  return merged(parts)
}

/** What is left of a colonnade. */
export function ruin(x: number, z: number, seed: number, hex: number): THREE.BufferGeometry[] {
  const parts: THREE.BufferGeometry[] = []
  const drums = 2 + Math.floor(hash(seed, 1) * 3)
  parts.push(paint(block(0.3, 0.08, 0.3, seed).translate(x, 0.02, z), tone(hex, seed)))
  let y = 0.06
  for (let k = 0; k < drums; k++) {
    const h = 0.17 + hash(seed, k + 2) * 0.05
    const drum = new THREE.CylinderGeometry(0.095 - k * 0.004, 0.1 - k * 0.004, h, 12)
    drum.deleteAttribute('uv')
    if (k === drums - 1) {
      // the break
      const pos = drum.attributes.position
      for (let i = 0; i < pos.count; i++) if (pos.getY(i) > 0) pos.setY(i, pos.getY(i) - hash(Math.round(pos.getX(i) * 90), Math.round(pos.getZ(i) * 90) + seed) * 0.12)
    }
    const d = drum.toNonIndexed()
    drum.dispose()
    d.computeVertexNormals()
    d.rotateY(hash(seed, k) * 3).translate(x + (hash(seed, k + 7) - 0.5) * 0.02, y + h / 2, z)
    parts.push(paint(d, tone(hex, seed + k)))
    y += h
  }
  if (hash(seed, 9) > 0.4) {
    const fallen = new THREE.CylinderGeometry(0.09, 0.09, 0.26, 12)
    fallen.deleteAttribute('uv')
    parts.push(paint(fallen.rotateZ(Math.PI / 2).rotateY(hash(seed, 5) * 6).translate(x + 0.2, 0.06, z + 0.16), tone(hex, seed + 5)))
  }
  return parts
}

/** Bare rock fading into the clouds below. */
export function rootMesh(parts: THREE.BufferGeometry[], p: Palette): THREE.Mesh {
  const material = patch(new THREE.MeshStandardMaterial({ roughness: 0.95 }), 'root', {
    top: { value: new THREE.Color(p.strata[3]) }, band: { value: new THREE.Color(p.strata[1]) }, haze: { value: new THREE.Color(p.cloudShade) },
  }, {
    vertexHead: 'varying vec3 vAt, vFace;', vertexEnd: 'vAt = transformed; vFace = normal;', head: 'varying vec3 vAt, vFace; uniform vec3 top, band, haze;',
    color: `
      vec4 gr = grainAt(vAt * vec3(0.45, 0.3, 0.45), vFace);
      diffuseColor.rgb = mix(top, band, smoothstep(0.5, 0.62, grainAt(vAt * vec3(0.03, 0.5, 0.03), vFace).r) * 0.5) * (0.4 + 0.9 * gr.r) * (0.5 + 0.5 * gr.b);
      float relief = gr.g * 0.3 + gr.b * 0.7;`,
    normal: 'normal = bumped(-vViewPosition, normal, relief, 0.08);',
    end: 'outgoingLight = mix(outgoingLight, haze, smoothstep(-2.4, -7.0, vAt.y) * 0.45);',
  })
  const m = new THREE.Mesh(merged(parts), material)
  m.receiveShadow = true
  return m
}

export function stoneMesh(parts: THREE.BufferGeometry[], p: Palette): THREE.Mesh {
  const m = new THREE.Mesh(merged(parts), rockMaterial(p.moss, 0.8, p.wet))
  m.castShadow = m.receiveShadow = true
  return m
}
