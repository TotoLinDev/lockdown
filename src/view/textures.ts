/** Surface textures, drawn once by the GPU when an island is first visited. No image files. */
import * as THREE from 'three'
import type { Palette } from './palette'

/** Ground textures repeat after this many grid cells. */
export const TILE = 6

const NOISE = `
  precision highp float;
  varying vec2 vUv;
  float rnd(ivec2 p, int per, int seed) {
    p = ((p % per) + per) % per;
    uint n = uint(p.x) * 1597334677u ^ uint(p.y) * 3812015801u ^ uint(seed + 7) * 2654435769u;
    n ^= n >> 15; n *= 2246822519u; n ^= n >> 13; n *= 3266489917u; n ^= n >> 16;
    return float(n) / 4294967295.0;
  }
  float vnoise(vec2 uv, int per, int seed) {
    vec2 p = uv * float(per); ivec2 i = ivec2(floor(p)); vec2 f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(rnd(i, per, seed), rnd(i + ivec2(1, 0), per, seed), f.x),
               mix(rnd(i + ivec2(0, 1), per, seed), rnd(i + ivec2(1, 1), per, seed), f.x), f.y);
  }
  float fbm(vec2 uv, int per, int oct, int seed) {
    float s = 0.0, a = 0.5, t = 0.0;
    for (int k = 0; k < oct; k++) { s += a * vnoise(uv, per, seed + k); t += a; a *= 0.5; per *= 2; }
    return s / t;
  }
  // nearest and second nearest point, and the id of the nearest
  vec3 cells(vec2 uv, int per, int seed) {
    vec2 p = uv * float(per); ivec2 i = ivec2(floor(p)); vec2 f = fract(p);
    float a = 9.0, b = 9.0, id = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      ivec2 q = i + ivec2(x, y);
      vec2 o = vec2(rnd(q, per, seed), rnd(q, per, seed + 31));
      float d = length(vec2(float(x), float(y)) + 0.12 + o * 0.76 - f);
      if (d < a) { b = a; a = d; id = rnd(q, per, seed + 77); } else if (d < b) b = d;
    }
    return vec3(a, b, id);
  }`

// colours are stored as square roots so that dark shades keep their detail
const GROUND = `${NOISE}
  uniform vec3 grassA, grassB, grassC, dirt, stone;
  void main() {
    float big = fbm(vUv, 3, 5, 1), mid = fbm(vUv, 14, 4, 11), fine = fbm(vUv, 90, 3, 21);
    float blades = fbm(vUv * mat2(0.8, 0.6, -0.6, 0.8) * vec2(1.0, 1.0), 200, 2, 31);
    vec3 grass = mix(grassA, grassB, smoothstep(0.32, 0.68, mid));
    grass = mix(grass, grassC, smoothstep(0.5, 0.85, fine) * 0.55);
    grass *= 0.62 + 0.7 * blades;
    float bare = smoothstep(0.55, 0.68, big + (fine - 0.5) * 0.3);
    vec3 col = mix(grass, dirt * (0.6 + 0.75 * fine), bare * 0.8);
    float h = mix(0.4 + 0.42 * blades + 0.2 * (mid - 0.5), 0.25 + 0.3 * fine, bare);
    vec3 v = cells(vUv, 54, 5);
    float size = fract(v.z * 53.0);
    float pebble = step(0.9, v.z) * smoothstep(0.08 + size * 0.24, size * 0.18, v.x) * smoothstep(0.42, 0.6, fbm(vUv, 5, 3, 87));
    col = mix(col, stone * (0.35 + 0.6 * fine), pebble);
    h = mix(h, 0.75 + 0.25 * (1.0 - v.x * 2.6), pebble);
    gl_FragColor = vec4(sqrt(col), clamp(h, 0.0, 1.0));
  }`

const TRAIL = `${NOISE}
  uniform vec3 dirt, stone;
  void main() {
    float mid = fbm(vUv, 12, 4, 51), fine = fbm(vUv, 80, 4, 61);
    vec3 col = dirt * (0.5 + 0.55 * mid + 0.45 * fine);
    float h = 0.2 + 0.3 * fine;
    vec2 warp = vUv + (vec2(fbm(vUv, 24, 2, 71), fbm(vUv, 24, 2, 81)) - 0.5) * 0.02;
    vec3 v = cells(warp, 38, 9);
    float flat_ = step(0.3, v.z) * smoothstep(0.05, 0.2, v.y - v.x);
    vec3 slab = mix(stone, dirt, 0.28) * (0.42 + 0.6 * fract(v.z * 17.0)) * (0.7 + 0.6 * fine);
    col = mix(col, slab, flat_);
    h = mix(h, 0.55 + 0.3 * smoothstep(0.05, 0.4, v.y - v.x) + 0.12 * fine, flat_);
    vec3 g = cells(vUv, 120, 19);
    float gravel = step(0.72, g.z) * smoothstep(0.32, 0.18, g.x) * (1.0 - flat_);
    col = mix(col, stone * (0.6 + 0.6 * g.z), gravel * 0.8);
    h = mix(h, 0.5, gravel);
    gl_FragColor = vec4(sqrt(col), clamp(h, 0.0, 1.0));
  }`

/** r soft clouds, g grain, b cracks, a broad patches */
const GRAIN = `${NOISE}
  void main() {
    // a few long fractures that come and go, over a chipped surface
    vec2 bent = vUv + (vec2(fbm(vUv, 6, 5, 3), fbm(vUv, 6, 5, 23)) - 0.5) * 0.16;
    vec3 a = cells(bent, 5, 41);
    float open_ = smoothstep(0.42, 0.62, fbm(vUv, 7, 3, 55));
    float chips = abs(fbm(bent, 16, 5, 13) - 0.5) * 2.0;
    float cracks = min(1.0 - open_ * smoothstep(0.05, 0.0, a.y - a.x) * 0.9, 0.45 + 0.55 * smoothstep(0.0, 0.22, chips));
    gl_FragColor = vec4(fbm(vUv, 5, 6, 91), fbm(vUv, 40, 4, 92), cracks, fbm(vUv, 2, 3, 93));
  }`

const NORMALS = `
  precision highp float;
  varying vec2 vUv; uniform sampler2D source; uniform float texel, strength;
  void main() {
    float l = texture2D(source, vUv - vec2(texel, 0.0)).a, r = texture2D(source, vUv + vec2(texel, 0.0)).a;
    float d = texture2D(source, vUv - vec2(0.0, texel)).a, u = texture2D(source, vUv + vec2(0.0, texel)).a;
    gl_FragColor = vec4(clamp(vec2(l - r, d - u) * strength * 0.5 + 0.5, 0.0, 1.0), texture2D(source, vUv).a, 1.0);
  }`

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
const flatCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

function bake(renderer: THREE.WebGLRenderer, size: number, fragmentShader: string, uniforms: Record<string, unknown> = {}): THREE.Texture {
  const target = new THREE.WebGLRenderTarget(size, size, {
    wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, depthBuffer: false,
    minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, anisotropy: 8,
  })
  const material = new THREE.ShaderMaterial({
    fragmentShader, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, value]) => [k, { value }])),
  })
  quad.material = material
  const before = renderer.getRenderTarget()
  renderer.setRenderTarget(target)
  renderer.render(quad, flatCamera)
  renderer.setRenderTarget(before)
  material.dispose()
  return target.texture
}

let grain: THREE.Texture | null = null
export const grainMap = { value: null as THREE.Texture | null }
export function prepareGrain(renderer: THREE.WebGLRenderer) {
  grain ??= bake(renderer, 512, GRAIN)
  grainMap.value = grain
}

export interface GroundMaps { ground: THREE.Texture; groundN: THREE.Texture; trail: THREE.Texture; trailN: THREE.Texture }
const grounds = new Map<Palette, GroundMaps>()

export function groundMaps(renderer: THREE.WebGLRenderer, p: Palette): GroundMaps {
  let maps = grounds.get(p)
  if (!maps) {
    const size = 1024, texel = 1 / size
    const c = (hex: number) => new THREE.Color(hex)
    const ground = bake(renderer, size, GROUND, { grassA: c(p.grass[0]), grassB: c(p.grass[1]), grassC: c(p.grass[2]), dirt: c(p.dirt), stone: c(p.rock) })
    const trail = bake(renderer, size, TRAIL, { dirt: c(p.dirt), stone: c(p.paving) })
    maps = {
      ground, trail,
      groundN: bake(renderer, size, NORMALS, { source: ground, texel, strength: 1.6 }),
      trailN: bake(renderer, size, NORMALS, { source: trail, texel, strength: 3.2 }),
    }
    grounds.set(p, maps)
  }
  return maps
}

/** A spray of leaves, or a needle branch, painted white: tint comes from the geometry. */
const sprays = new Map<string, THREE.CanvasTexture>()
export function spray(kind: 'leaf' | 'needle', random: (i: number, k?: number) => number): THREE.CanvasTexture {
  let tex = sprays.get(kind)
  if (tex) return tex
  const cv = document.createElement('canvas')
  cv.width = cv.height = 128
  const x = cv.getContext('2d')!
  if (kind === 'leaf') {
    for (let i = 0; i < 46; i++) {
      const a = random(i, 1) * Math.PI * 2, d = Math.sqrt(random(i, 2)) * 50
      const s = 7 + random(i, 3) * 6, shade = 120 + (i / 46) * 135
      x.save()
      x.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d)
      x.rotate(random(i, 4) * 6.3)
      x.fillStyle = `rgb(${shade},${shade},${shade})`
      x.beginPath()
      x.moveTo(-s, 0)
      x.quadraticCurveTo(0, -s * 0.75, s, 0)
      x.quadraticCurveTo(0, s * 0.75, -s, 0)
      x.fill()
      x.restore()
    }
  } else {
    // stem along +x from the left edge, needles sweeping outward
    x.lineCap = 'round'
    for (let i = 0; i < 120; i++) {
      const at = i / 120, side = i % 2 ? 1 : -1, len = (1 - at * 0.75) * 46 + 6
      const shade = 110 + random(i, 5) * 145
      x.strokeStyle = `rgb(${shade},${shade},${shade})`
      x.lineWidth = 2.6
      x.beginPath()
      x.moveTo(2 + at * 112, 64)
      x.lineTo(2 + at * 112 + len * 0.55, 64 + side * len * (0.75 + random(i, 6) * 0.3))
      x.stroke()
    }
    x.strokeStyle = '#777'
    x.lineWidth = 4
    x.beginPath(); x.moveTo(0, 64); x.lineTo(118, 64); x.stroke()
  }
  tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  sprays.set(kind, tex)
  return tex
}
