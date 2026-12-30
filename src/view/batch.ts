/**
 * Draws crowds cheaply. Models are ordinary groups that never enter the scene;
 * each frame their parts are copied into one shared draw per shape and material,
 * so a hundred creatures cost about as much as one of each kind.
 */
import * as THREE from 'three'

const twins = new Map<THREE.Material, THREE.Material>()
/** Single and crowd drawing need different shaders; sharing one material would keep swapping them. */
function twin(source: THREE.Material): THREE.Material {
  let m = twins.get(source)
  if (!m) {
    m = source.clone()
    m.onBeforeCompile = source.onBeforeCompile
    m.customProgramCacheKey = source.customProgramCacheKey
    twins.set(source, m)
  }
  return m
}

function crowd(part: THREE.Mesh, room: number): THREE.InstancedMesh {
  const im = new THREE.InstancedMesh(part.geometry, twin(part.material as THREE.Material), room)
  im.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  im.setColorAt(0, new THREE.Color(1, 1, 1))
  im.instanceColor!.setUsage(THREE.DynamicDrawUsage)
  im.castShadow = part.castShadow
  im.receiveShadow = part.receiveShadow
  im.renderOrder = part.renderOrder
  im.frustumCulled = false
  im.count = 0
  return im
}

export class Batch {
  readonly root = new THREE.Group()
  private slots = new Map<string, THREE.InstancedMesh>()
  private parts = new WeakMap<THREE.Object3D, { mesh: THREE.Mesh; key: string }[]>()

  begin() { for (const im of this.slots.values()) im.count = 0 }

  /** `shade` brightens the whole model; 1 is its normal look. */
  add(model: THREE.Object3D, shade = 1) {
    let parts = this.parts.get(model)
    if (!parts) {
      parts = []
      model.traverse(o => {
        if (o instanceof THREE.Mesh) parts!.push({ mesh: o, key: `${o.geometry.id}:${(o.material as THREE.Material).id}:${o.castShadow}` })
      })
      this.parts.set(model, parts)
    }
    model.updateWorldMatrix(true, true)
    for (const { mesh, key } of parts) {
      let im = this.slots.get(key)
      if (!im || im.count >= im.instanceMatrix.count) im = this.grow(key, mesh, im)
      const i = im.count++
      mesh.matrixWorld.toArray(im.instanceMatrix.array, i * 16)
      ;(im.instanceColor!.array as Float32Array).fill(shade, i * 3, i * 3 + 3)
    }
  }

  end() {
    for (const im of this.slots.values()) {
      im.visible = im.count > 0
      im.instanceMatrix.needsUpdate = true
      im.instanceColor!.needsUpdate = true
    }
  }

  private grow(key: string, part: THREE.Mesh, old?: THREE.InstancedMesh): THREE.InstancedMesh {
    const im = crowd(part, old ? old.instanceMatrix.count * 2 : 24)
    if (old) {
      im.instanceMatrix.array.set(old.instanceMatrix.array)
      im.instanceColor!.array.set(old.instanceColor!.array)
      im.count = old.count
      this.root.remove(old)
      old.dispose()
    }
    this.slots.set(key, im)
    this.root.add(im)
    return im
  }

  dispose() {
    for (const im of this.slots.values()) im.dispose()
    this.slots.clear()
    this.root.clear()
  }

  /** A model the way the crowd draws it, for building shaders ahead of time. */
  static sample(model: THREE.Object3D): THREE.Group {
    const group = new THREE.Group()
    model.updateMatrixWorld(true)
    model.traverse(o => {
      if (!(o instanceof THREE.Mesh)) return
      const im = crowd(o, 1)
      im.setMatrixAt(0, o.matrixWorld)
      im.count = 1
      group.add(im)
    })
    return group
  }
}
