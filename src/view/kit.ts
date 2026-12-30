/** Small shared helpers: cached materials and geometry for the low-poly look. */
import * as THREE from 'three'

const cache = new Map<string, THREE.MeshStandardMaterial>()

export function mat(color: number, emissive = 0, glow = 1, rough = 0.85): THREE.MeshStandardMaterial {
  const key = `${color}:${emissive}:${glow}:${rough}`
  let m = cache.get(key)
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color, emissive, emissiveIntensity: glow, roughness: rough, metalness: 0.08, flatShading: true,
    })
    cache.set(key, m)
  }
  return m
}

export const box = new THREE.BoxGeometry(1, 1, 1)
export const ico = new THREE.IcosahedronGeometry(1, 0)
export const dodeca = new THREE.DodecahedronGeometry(1, 0)
export const octa = new THREE.OctahedronGeometry(1, 0)
export const cyl = (top: number, bottom: number, height: number, sides = 7) =>
  new THREE.CylinderGeometry(top, bottom, height, sides)
export const cone = (radius: number, height: number, sides = 6) => new THREE.ConeGeometry(radius, height, sides)

export function mesh(
  geo: THREE.BufferGeometry, material: THREE.Material,
  x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx, shadow = true,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, material)
  m.position.set(x, y, z)
  m.scale.set(sx, sy, sz)
  m.castShadow = shadow
  m.receiveShadow = true
  return m
}

/** Stable pseudo random in [0,1) so scenery never changes between visits. */
export function hash(a: number, b = 0): number {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s)
}
