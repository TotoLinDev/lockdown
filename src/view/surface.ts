/** Gives plain materials a real-looking surface: grain, cracks, moss and bumps instead of flat colour. */
import * as THREE from 'three'
import { grainMap } from './textures'

export const clock = { value: 0 }

/** Shared shader helpers. `grain` is the texture from textures.ts. */
export const SURFACE = `
  uniform sampler2D grain;
  vec4 grainAt(vec3 p, vec3 n) {
    vec3 w = pow(abs(n) + 1e-4, vec3(4.0)); w /= w.x + w.y + w.z;
    return texture2D(grain, p.zy) * w.x + texture2D(grain, p.xz) * w.y + texture2D(grain, p.xy) * w.z;
  }
  vec3 bumped(vec3 at, vec3 n, float h, float amount) {
    vec3 sx = dFdx(at), sy = dFdy(at), r1 = cross(sy, n), r2 = cross(n, sx);
    float det = dot(sx, r1);
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * amount;
    return normalize(abs(det) * n - grad);
  }`

type Shader = Parameters<THREE.Material['onBeforeCompile']>[0]

/** Splices code into the standard material; `key` must name the variant. */
export function patch(
  m: THREE.MeshStandardMaterial, key: string, uniforms: Record<string, { value: unknown }>,
  parts: { vertexHead?: string; vertex?: string; vertexEnd?: string; head?: string; color?: string; rough?: string; normal?: string; end?: string; softNormal?: boolean },
): THREE.MeshStandardMaterial {
  m.onBeforeCompile = (s: Shader) => {
    Object.assign(s.uniforms, { grain: grainMap, clock }, uniforms)
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n uniform float clock;\n${parts.vertexHead ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${parts.vertex ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>\n${parts.vertexEnd ?? ''}`)
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n uniform float clock;\n${SURFACE}\n${parts.head ?? ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${parts.color ?? ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${parts.rough ?? ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${parts.normal ?? ''}`)
    if (parts.end) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `${parts.end}\n#include <opaque_fragment>`)
    if (parts.softNormal) {
      // leaves and blades are lit by the shape of the plant, not by which side of the card we see
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>',
        'float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
    }
  }
  m.customProgramCacheKey = () => key
  return m
}

export type Finish = 'rough' | 'wood' | 'metal' | 'smooth'

/**
 * Grain for small built things. It sticks to the model, so moving creatures keep
 * theirs, and it is measured in world units, so stretched boxes do not smear it.
 */
export function finished(m: THREE.MeshStandardMaterial, finish: Finish): THREE.MeshStandardMaterial {
  if (finish === 'smooth') return m
  const wood = finish === 'wood', metal = finish === 'metal'
  return patch(m, `finish-${finish}`, {}, {
    vertexHead: 'varying vec3 vAt, vFace;',
    vertex: `
      vec3 size = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
      vAt = position * size + modelMatrix[1].xyz * 0.37;
      vFace = normal;
      ${wood ? `// grain runs along the longest side
      vAt *= size.y > max(size.x, size.z) ? vec3(3.2, 0.5, 3.2) : size.x > size.z ? vec3(0.5, 3.2, 3.2) : vec3(3.2, 3.2, 0.5);` : ''}`,
    head: 'varying vec3 vAt, vFace;',
    color: `vec4 gr = grainAt(vAt * ${wood ? '0.9' : metal ? '1.4' : '0.85'}, vFace);
      float relief = ${wood ? 'gr.g' : metal ? 'gr.r * 0.4' : 'gr.g * 0.45 + gr.b * 0.55'};
      diffuseColor.rgb *= ${wood ? '0.5 + 1.0 * gr.g' : metal ? '0.75 + 0.5 * gr.r' : '(0.62 + 0.7 * gr.r) * (0.6 + 0.4 * gr.b)'};`,
    rough: `roughnessFactor = clamp(roughnessFactor + (gr.r - 0.5) * 0.35, 0.05, 1.0);`,
    normal: `normal = bumped(-vViewPosition, normal, relief, ${wood ? '0.035' : metal ? '0.012' : '0.05'});`,
  })
}
