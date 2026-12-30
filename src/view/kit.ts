/** Small shared helpers: cached materials and geometry. */
import * as THREE from 'three'
import { finished, type Finish } from './surface'

const cache = new Map<string, THREE.MeshStandardMaterial>()

export function mat(color: number, emissive = 0, glow = 1, rough = 0.85, finish: Finish = 'rough'): THREE.MeshStandardMaterial {
  const key = `${color}:${emissive}:${glow}:${rough}:${finish}`
  let m = cache.get(key)
  if (!m) {
    m = finished(new THREE.MeshStandardMaterial({
      color, emissive, emissiveIntensity: glow, roughness: rough, metalness: finish === 'metal' ? 0.85 : 0, flatShading: finish !== 'metal',
    }), finish)
    cache.set(key, m)
  }
  return m
}

export const box = new THREE.BoxGeometry(1, 1, 1)
export const ico = new THREE.IcosahedronGeometry(1, 0)
export const dodeca = new THREE.DodecahedronGeometry(1, 0)
export const octa = new THREE.OctahedronGeometry(1, 0)

// every geometry is made once and shared, so spawning things allocates nothing on the GPU
const shapes = new Map<string, THREE.BufferGeometry>()
export function shared(key: string, make: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let g = shapes.get(key)
  if (!g) shapes.set(key, g = make())
  return g
}
export const cyl = (top: number, bottom: number, height: number, sides = 7) =>
  shared(`cyl:${top}:${bottom}:${height}:${sides}`, () => new THREE.CylinderGeometry(top, bottom, height, sides))
export const cone = (radius: number, height: number, sides = 6) =>
  shared(`cone:${radius}:${height}:${sides}`, () => new THREE.ConeGeometry(radius, height, sides))
export const torus = (radius: number, tube: number, radial: number, tubular: number) =>
  shared(`torus:${radius}:${tube}:${radial}:${tubular}`, () => new THREE.TorusGeometry(radius, tube, radial, tubular))

export function mesh(
  geo: THREE.BufferGeometry, material: THREE.Material,
  x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, shadow = true,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, material)
  m.position.set(x, y, z)
  m.scale.set(sx, sy, sz)
  m.castShadow = shadow
  m.receiveShadow = true
  // cached parts outlive the island they stand on
  m.userData.shared = true
  return m
}

/** Stable pseudo random in [0,1) so scenery never changes between visits. */
export function hash(a: number, b = 0): number {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s)
}
