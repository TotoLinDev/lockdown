/** Particles, lightning and shock rings. */
import * as THREE from 'three'

const MAX = 2600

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

export class Fx {
  readonly root = new THREE.Group()
  private parts: P[] = []
  private head = 0
  private pos = new Float32Array(MAX * 3)
  private col = new Float32Array(MAX * 3)
  private size = new Float32Array(MAX)
  private geo = new THREE.BufferGeometry()
  private uniforms = { scale: { value: 60 } }
  private transient: { o: THREE.Mesh | THREE.Group; life: number; max: number; grow: number }[] = []
  private color = new THREE.Color()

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
    this.root.add(points)
  }

  dispose() {
    this.root.traverse(o => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
        o.geometry.dispose()
        ;(o.material as THREE.Material).dispose()
      }
    })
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

  ring(x: number, y: number, z: number, radius: number, color: number, life = 0.35, opacity = 0.7) {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(radius * 0.86, radius, 36),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false }),
    )
    m.rotation.x = -Math.PI / 2
    m.position.set(x, y, z)
    m.userData.opacity = opacity
    this.root.add(m)
    this.transient.push({ o: m, life, max: life, grow: 1 })
  }

  /** Jagged lightning through the given points. */
  lightning(points: THREE.Vector3[], color: number) {
    const group = new THREE.Group()
    const glow = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })
    const core = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1 })
    const unit = new THREE.BoxGeometry(1, 1, 1)
    for (let s = 0; s < points.length - 1; s++) {
      const a = points[s], b = points[s + 1]
      let prev = a
      const joints = 6
      for (let j = 1; j <= joints; j++) {
        const next = a.clone().lerp(b, j / joints)
        if (j < joints) next.add(new THREE.Vector3((Math.random() - 0.5) * 0.34, (Math.random() - 0.5) * 0.34, (Math.random() - 0.5) * 0.34))
        const len = prev.distanceTo(next)
        for (const [material, width] of [[glow, 0.11], [core, 0.034]] as const) {
          const seg = new THREE.Mesh(unit, material)
          seg.position.copy(prev).lerp(next, 0.5)
          seg.lookAt(next)
          seg.scale.set(width, width, len)
          group.add(seg)
        }
        prev = next
      }
      this.burst(b.x, b.y, b.z, { count: 6, color, speed: 1.4, life: 0.3, size: 0.12 })
    }
    this.root.add(group)
    this.transient.push({ o: group, life: 0.16, max: 0.16, grow: 0 })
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
    for (const name of ['position', 'color', 'size']) this.geo.getAttribute(name).needsUpdate = true
    this.transient = this.transient.filter(t => {
      t.life -= dt
      if (t.life <= 0) {
        this.root.remove(t.o)
        t.o.traverse(o => {
          if (o instanceof THREE.Mesh) {
            o.geometry.dispose()
            ;(o.material as THREE.Material).dispose()
          }
        })
        return false
      }
      const k = t.life / t.max
      if (t.grow) {
        const s = 0.45 + (1 - k) * 0.6
        t.o.scale.setScalar(s)
        const m = (t.o as THREE.Mesh).material as THREE.MeshBasicMaterial
        m.opacity = t.o.userData.opacity * k
      }
      return true
    })
  }
}
