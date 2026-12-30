/** The ground itself: turf, the trodden trail, grass blades and the layered cliffs below. */
import * as THREE from 'three'
import type { Game } from '../engine/game'
import { hash } from './kit'
import type { Palette } from './palette'
import { GUST, gusts, patch } from './surface'
import { TILE, type GroundMaps } from './textures'

const SUB = 6
const PAD = 1
/** pixels per grid cell of the wear map */
const WEAR = 16

/** Smooth value noise in [0,1). */
function noise(x: number, y: number, seed = 0): number {
  const i = Math.floor(x), j = Math.floor(y)
  const fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
  const at = (a: number, b: number) => hash(i + a + seed * 13, j + b + seed * 7)
  return (at(0, 0) * (1 - u) + at(1, 0) * u) * (1 - v) + (at(0, 1) * (1 - u) + at(1, 1) * u) * v
}

/** Distance from a point in grid coordinates to the land, 0 on it. Also used for the outline. */
function shore(g: Game, x: number, y: number): number {
  let best = 9
  const c0 = Math.floor(x), r0 = Math.floor(y)
  for (let r = r0 - 2; r <= r0 + 2; r++) for (let c = c0 - 2; c <= c0 + 2; c++) {
    if (c < 0 || r < 0 || c >= g.w || r >= g.h || !g.tiles[r * g.w + c]) continue
    const dx = Math.max(c - x, 0, x - c - 1), dy = Math.max(r - y, 0, y - r - 1)
    best = Math.min(best, Math.hypot(dx, dy))
  }
  return best
}
/** Negative on the island. The rim reaches a little past the last cell and is never straight. */
const outline = (g: Game, x: number, y: number) =>
  shore(g, x, y) - 0.1 - noise(x * 1.7, y * 1.7, 1) * 0.16 - noise(x * 5, y * 5, 2) * 0.06

/** Always at or below zero, so markers drawn just above zero stay visible. */
const relief = (x: number, y: number) => -0.012 - noise(x * 0.9, y * 0.9, 3) * 0.05 - noise(x * 3, y * 3, 4) * 0.014

/** What the shaders read: r how trodden a spot is, g how much stands on it. */
export class WearMap {
  readonly texture: THREE.CanvasTexture
  private canvas = document.createElement('canvas')
  private goal = document.createElement('canvas')
  private left = 0

  constructor(private g: Game) {
    for (const cv of [this.canvas, this.goal]) {
      cv.width = g.w * WEAR
      cv.height = g.h * WEAR
    }
    this.texture = new THREE.CanvasTexture(this.canvas)
    this.texture.flipY = false
    this.texture.generateMipmaps = false
    this.texture.minFilter = THREE.LinearFilter
  }

  /** The trail follows the road: when the road moves, the old one grows over. */
  set(roads: number[][], instant: boolean) {
    const g = this.g, x = this.goal.getContext('2d')!
    x.globalCompositeOperation = 'source-over'
    x.globalAlpha = 1
    x.fillStyle = '#000'
    x.fillRect(0, 0, this.goal.width, this.goal.height)
    x.globalCompositeOperation = 'lighter'
    x.lineJoin = x.lineCap = 'round'
    for (const road of roads) {
      // several faint strokes add up to a soft edge
      for (const [width, alpha] of [[1.25, 0.16], [1.0, 0.24], [0.76, 0.3], [0.5, 0.3]]) {
        x.strokeStyle = `rgba(255,0,0,${alpha})`
        x.lineWidth = width * WEAR
        x.beginPath()
        road.forEach((i, k) => {
          const px = (i % g.w + 0.5) * WEAR, py = (Math.floor(i / g.w) + 0.5) * WEAR
          if (k) x.lineTo(px, py); else x.moveTo(px, py)
        })
        x.stroke()
      }
    }
    const shade = (i: number, radius: number, alpha: number) => {
      const px = (i % g.w + 0.5) * WEAR, py = (Math.floor(i / g.w) + 0.5) * WEAR, r = radius * WEAR
      const grad = x.createRadialGradient(px, py, r * 0.45, px, py, r)
      grad.addColorStop(0, `rgba(0,255,0,${alpha})`)
      grad.addColorStop(1, 'rgba(0,255,0,0)')
      x.fillStyle = grad
      x.fillRect(px - r, py - r, r * 2, r * 2)
    }
    g.tiles.forEach((t, i) => {
      if (t === 2) shade(i, 0.95, 0.85)
      else if (t === 3) shade(i, 0.75, 0.45)
    })
    for (const t of g.towers) shade(t.r * g.w + t.c, t.kind === 'wall' ? 0.95 : 0.85, 0.9)
    for (const s of g.spawns) shade(s, 1.1, 0.5)
    shade(g.core, 1.35, 0.9)
    this.left = instant ? 0.001 : 1.3
  }

  update(dt: number) {
    if (this.left <= 0) return
    this.left -= dt
    const x = this.canvas.getContext('2d')!
    x.globalAlpha = this.left <= 0 ? 1 : Math.min(1, dt * 4)
    x.drawImage(this.goal, 0, 0)
    this.texture.needsUpdate = true
  }
}

export interface Terrain {
  meshes: THREE.Object3D[]
  wear: WearMap
  /** how strongly the building grid shows */
  grid: { value: number }
  dispose: () => void
}

export function buildTerrain(g: Game, p: Palette, maps: GroundMaps): Terrain {
  const ox = g.w / 2, oz = g.h / 2
  const wear = new WearMap(g)
  const grid = { value: 0 }
  const color = (hex: number) => ({ value: new THREE.Color(hex) })
  const shared = {
    wear: { value: wear.texture }, extent: { value: new THREE.Vector2(g.w, g.h) },
  }
  const wearAt = `uniform sampler2D wear; uniform vec2 extent;
    vec2 wearAt(vec3 at) { return texture2D(wear, at.xz / extent + 0.5).rg; }`

  /* ---------- top: marching squares over the outline ---------- */
  const top: number[] = []
  const rim: [number, number, number, number][] = []
  const W = (g.w + PAD * 2) * SUB, H = (g.h + PAD * 2) * SUB
  const field = new Float32Array((W + 1) * (H + 1))
  const px = (i: number) => i / SUB - PAD
  for (let j = 0; j <= H; j++) for (let i = 0; i <= W; i++) field[j * (W + 1) + i] = outline(g, px(i), px(j))
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const corner = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]]
    const f = corner.map(([a, b]) => field[b * (W + 1) + a])
    if (f.every(v => v >= 0)) continue
    // walk round the square, keeping the land side
    const poly: [number, number, boolean][] = []
    for (let k = 0; k < 4; k++) {
      const n = (k + 1) % 4, a = corner[k], b = corner[n]
      if (f[k] < 0) poly.push([px(a[0]), px(a[1]), false])
      if (f[k] < 0 !== f[n] < 0) {
        const t = f[k] / (f[k] - f[n])
        poly.push([px(a[0] + (b[0] - a[0]) * t), px(a[1] + (b[1] - a[1]) * t), true])
      }
    }
    for (let k = 1; k < poly.length - 1; k++) for (const q of [poly[0], poly[k], poly[k + 1]]) top.push(q[0] - ox, relief(q[0], q[1]), q[1] - oz)
    for (let k = 0; k < poly.length; k++) {
      const a = poly[k], b = poly[(k + 1) % poly.length]
      if (a[2] && b[2]) rim.push([a[0], a[1], b[0], b[1]])
    }
  }
  const topGeo = new THREE.BufferGeometry()
  topGeo.setAttribute('position', new THREE.Float32BufferAttribute(top, 3))
  const normals: number[] = []
  for (let k = 0; k < top.length; k += 3) {
    const x = top[k] + ox, y = top[k + 2] + oz, e = 0.08
    const v = new THREE.Vector3(relief(x - e, y) - relief(x + e, y), 2 * e, relief(x, y - e) - relief(x, y + e)).normalize()
    normals.push(v.x, v.y, v.z)
  }
  topGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))

  const turf = patch(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }), 'turf', {
    ...shared, grid, wet: { value: p.wet },
    groundMap: { value: maps.ground }, groundN: { value: maps.groundN }, trailMap: { value: maps.trail }, trailN: { value: maps.trailN },
  }, {
    vertexHead: 'varying vec3 vAt;',
    vertexEnd: 'vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;',
    head: `varying vec3 vAt; ${wearAt}
      uniform sampler2D groundMap, groundN, trailMap, trailN; uniform float grid, wet;`,
    color: `
      vec2 uvG = vAt.xz / ${TILE.toFixed(1)}, uvT = vAt.zx / ${TILE.toFixed(1)} + 0.37;
      vec4 broad = texture2D(grain, vAt.xz * 0.043);
      vec4 ga = texture2D(groundMap, uvG), tr = texture2D(trailMap, uvT);
      vec2 use = wearAt(vAt + vec3(broad.r - 0.5, 0.0, broad.g - 0.5) * 0.5);
      // stones surface first, grass holds on longest in the hollows between them
      float worn = smoothstep(0.42, 0.62, use.r * 1.05 + (tr.a - ga.a) * 0.42);
      vec3 col = mix(ga.rgb * ga.rgb * (0.55 + 0.9 * broad.a) * mix(vec3(1.06, 1.0, 0.86), vec3(0.9, 1.0, 1.05), broad.r), tr.rgb * tr.rgb, worn);
      vec3 fine = mix(texture2D(groundN, uvG).rgb, texture2D(trailN, uvT).rgb, worn);
      col *= 0.55 + 0.6 * fine.b;
      col *= 1.0 - 0.72 * use.g;
      float puddle = wet * smoothstep(0.56, 0.64, broad.r + worn * 0.07 - fine.b * 0.12) * (1.0 - smoothstep(0.2, 0.6, use.g));
      col *= 1.0 - wet * 0.25 - puddle * 0.45;
      vec2 line = abs(fract(vAt.xz + extent * 0.5 + 0.5) - 0.5);
      col = mix(col, vec3(1.0, 0.96, 0.85), (1.0 - smoothstep(0.0, 0.028, min(line.x, line.y))) * grid * 0.34);
      diffuseColor.rgb = col;`,
    rough: 'roughnessFactor = mix(mix(0.96, 0.82, worn) - wet * 0.3, 0.06, puddle);',
    normal: `
      vec2 tilt = (fine.rg - 0.5) * 2.0 * (1.0 - puddle);
      normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz * mix(0.9, 1.15, worn));`,
  })
  const ground = new THREE.Mesh(topGeo, turf)
  ground.receiveShadow = true

  /* ---------- cliffs: the rim swept down in ledges ---------- */
  const rows: [number, number][] = [[0, 0], [-0.07, -0.03], [-0.2, 0.05], [-0.36, 0.02], [-0.52, -0.05], [-0.74, 0.07], [-0.98, 0.04], [-1.24, 0.14], [-1.55, 0.16], [-1.9, 0.34], [-2.3, 0.62]]
  const side: number[] = []
  const e = 0.12
  const hang = (x: number, y: number, k: number): [number, number, number] => {
    let nx = outline(g, x + e, y) - outline(g, x - e, y), ny = outline(g, x, y + e) - outline(g, x, y - e)
    const len = Math.hypot(nx, ny) || 1
    nx /= len; ny /= len
    const [down, inset] = rows[k]
    if (!k) return [x - ox, relief(x, y), y - oz]
    // vertical buttresses: strong and slow sideways, weak and quick downwards
    const crag = (noise(x * 1.6 + y * 1.6, x * 1.6 - y * 1.6 + down * 0.35, 5) - 0.5) * (0.18 - down * 0.22)
      + (noise(x * 4.5 - y * 4.5, (x + y) * 4.5 + down * 2.5, 6) - 0.5) * 0.14
    const out = crag - inset
    return [x + nx * out - ox, down + (noise(x * 3, y * 3 + k, 7) - 0.5) * 0.12 * Math.min(1, -down * 3), y + ny * out - oz]
  }
  for (const [x0, y0, x1, y1] of rim) {
    for (let k = 0; k < rows.length - 1; k++) {
      const a = hang(x0, y0, k), b = hang(x1, y1, k), c = hang(x1, y1, k + 1), d = hang(x0, y0, k + 1)
      side.push(...a, ...b, ...c, ...a, ...c, ...d)
    }
  }
  const cliffGeo = new THREE.BufferGeometry()
  cliffGeo.setAttribute('position', new THREE.Float32BufferAttribute(side, 3))
  cliffGeo.computeVertexNormals()
  const rock = patch(new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0, side: THREE.DoubleSide }), 'cliff', {
    l0: color(p.strata[0]), l1: color(p.strata[1]), l2: color(p.strata[2]), l3: color(p.strata[3]), moss: color(p.grass[1]), haze: color(p.cloudShade),
  }, {
    vertexHead: 'varying vec3 vAt, vFace;',
    vertexEnd: 'vAt = transformed; vFace = normal;',
    head: 'varying vec3 vAt, vFace; uniform vec3 l0, l1, l2, l3, moss, haze;',
    color: `
      vec4 gr = grainAt(vAt * vec3(0.32, 0.5, 0.32), vFace), big = grainAt(vAt * 0.07, vFace);
      float y = vAt.y + (big.r - 0.5) * 0.5 + (gr.r - 0.5) * 0.16;
      vec3 col = mix(l1, l0, smoothstep(-0.34, -0.2, y));
      col = mix(l2, col, smoothstep(-0.74, -0.66, y));
      col = mix(l3, col, smoothstep(-0.98, -0.9, y));
      col = mix(l1 * 0.8, col, smoothstep(-1.5, -1.42, y));
      col = mix(l2 * 0.75, col, smoothstep(-1.72, -1.66, y));
      col = mix(l3 * 0.8, col, smoothstep(-2.0, -1.8, y));
      col *= (0.55 + 0.85 * gr.r) * (0.5 + 0.5 * gr.b);
      // turf hangs over the edge
      col = mix(col, moss * (0.4 + 0.9 * gr.g), smoothstep(-0.2, -0.05, vAt.y - gr.g * 0.22 + 0.06));
      diffuseColor.rgb = col;
      float relief = gr.g * 0.4 + gr.b * 0.6;`,
    normal: 'normal = bumped(-vViewPosition, normal, relief, 0.07);',
    end: 'outgoingLight = mix(outgoingLight, haze, smoothstep(-2.0, -6.0, vAt.y) * 0.6);',
  })
  const cliff = new THREE.Mesh(cliffGeo, rock)
  cliff.receiveShadow = true
  cliff.castShadow = false

  /* ---------- grass ---------- */
  const spots: { x: number; y: number; s: number; tint: number }[] = []
  for (let r = 0; r < g.h; r++) for (let c = 0; c < g.w; c++) {
    const t = g.tiles[r * g.w + c]
    if (t !== 1 && t !== 3) continue
    for (let k = 0; k < 95; k++) {
      const x = c - 0.1 + hash(c * 31 + k, r * 17 + 1) * 1.2, y = r - 0.1 + hash(c * 13 + k, r * 29 + 2) * 1.2
      const lush = noise(x * 1.3, y * 1.3, 8) * 0.65 + noise(x * 4, y * 4, 9) * 0.35
      if (lush < 0.36 + hash(k, c + r) * 0.16 || outline(g, x, y) > -0.02) continue
      spots.push({ x, y, s: (lush - 0.2) * (0.6 + hash(k + c, r) * 0.8), tint: hash(k, c * 7 + r) })
    }
  }
  const blade = new THREE.BufferGeometry()
  blade.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.32, 0.55, 0.12, 0.32, 0.55, 0.12, 0, 1, 0.42], 3))
  blade.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3))
  blade.setIndex([0, 1, 3, 0, 3, 2, 2, 3, 4])
  const grassMat = patch(new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, side: THREE.DoubleSide }), 'grass', { ...shared, gusts }, {
    vertexHead: `varying float vUp, vGust; ${wearAt} ${GUST}`,
    vertex: `
      vec3 foot = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      vec2 use = wearAt(foot);
      vUp = position.y;
      transformed *= (1.0 - smoothstep(0.18, 0.55, use.r)) * (1.0 - smoothstep(0.55, 0.8, use.g));
      transformed.z += (sin(clock * 1.6 + foot.x * 0.9 + foot.z * 0.6) + 0.4 * sin(clock * 4.1 + foot.x * 3.0)) * 0.16 * position.y * position.y;
      vec2 air = gustAt(foot.xz);
      vGust = length(air) * position.y;
      vec3 lean = vec3(air.x, -length(air) * 0.35, air.y) * 0.2 * position.y;
      transformed += vec3(dot(instanceMatrix[0].xyz, lean) / dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz),
        dot(instanceMatrix[1].xyz, lean) / dot(instanceMatrix[1].xyz, instanceMatrix[1].xyz),
        dot(instanceMatrix[2].xyz, lean) / dot(instanceMatrix[2].xyz, instanceMatrix[2].xyz));`,
    head: 'varying float vUp, vGust;',
    color: 'diffuseColor.rgb *= (0.45 + 0.95 * vUp) * (1.0 + vGust * 1.3);',
    softNormal: true,
  })
  const grass = new THREE.InstancedMesh(blade, grassMat, spots.length)
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), tint = new THREE.Color(), other = new THREE.Color()
  spots.forEach((s, i) => {
    const h = 0.07 + s.s * 0.19
    m.compose(new THREE.Vector3(s.x - ox, relief(s.x, s.y) - 0.005, s.y - oz), q.setFromAxisAngle(up, s.tint * 40), new THREE.Vector3(0.026 + s.s * 0.012, h, h))
    grass.setMatrixAt(i, m)
    grass.setColorAt(i, tint.setHex(p.grass[1]).lerp(other.setHex(p.grass[s.tint > 0.55 ? 2 : 0]), hash(i, 3) * 0.7).multiplyScalar(1.25))
  })
  grass.receiveShadow = true
  grass.frustumCulled = false

  return {
    meshes: [ground, cliff, grass], wear, grid,
    dispose() {
      topGeo.dispose(); cliffGeo.dispose(); blade.dispose(); grass.dispose()
      turf.dispose(); rock.dispose(); grassMat.dispose()
      wear.texture.dispose()
    },
  }
}
