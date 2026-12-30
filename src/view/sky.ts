/** The sea of clouds under the island and the light it throws back. */
import * as THREE from 'three'
import type { Palette } from './palette'
import { clock } from './surface'
import { grainMap } from './textures'

export function cloudSea(p: Palette): THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> {
  const sun = new THREE.Vector2(p.sunFrom[0], p.sunFrom[2]).normalize()
  const material = new THREE.ShaderMaterial({
    uniforms: {
      grain: grainMap, clock, sun: { value: sun },
      lit: { value: new THREE.Color(p.cloudLit) }, shade: { value: new THREE.Color(p.cloudShade) },
      abyss: { value: new THREE.Color(p.abyss) }, haze: { value: new THREE.Color(p.haze) },
    },
    vertexShader: 'varying vec3 vAt; void main() { vAt = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0); }',
    fragmentShader: `
      varying vec3 vAt; uniform sampler2D grain; uniform float clock; uniform vec2 sun; uniform vec3 lit, shade, abyss, haze;
      float puffs(vec2 at) {
        vec2 a = at * 0.017 + vec2(clock * 0.0011, 0.0), b = at * 0.045 + vec2(clock * 0.0023, clock * 0.0006);
        float big = texture2D(grain, a).r, mid = texture2D(grain, b + big * 0.12).r, small = texture2D(grain, at * 0.12 + clock * 0.003).r;
        return big * 0.56 + mid * 0.32 + small * 0.16;
      }
      void main() {
        vec2 at = vAt.xz;
        float d = puffs(at), toward = puffs(at + sun * 1.5), wide = puffs(at + sun * 4.0);
        float body = smoothstep(0.46, 0.62, d);
        float light = clamp(0.42 + (d - toward) * 6.5 + (d - wide) * 2.6, 0.0, 1.0);
        vec3 c = mix(abyss, mix(shade, lit, light), body * 0.92 + 0.08);
        c = mix(c, haze, smoothstep(4.0, -34.0, at.y) * 0.75);
        gl_FragColor = vec4(c, 1.0);
      }`,
  })
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(190, 190), material)
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -15
  return sea
}

/** Soft surroundings for reflections and fill light. */
const surroundings = new Map<Palette, THREE.Texture>()
export function environment(renderer: THREE.WebGLRenderer, p: Palette): THREE.Texture {
  let tex = surroundings.get(p)
  if (tex) return tex
  const scene = new THREE.Scene()
  const ball = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      top: { value: new THREE.Color(p.hemiSky) }, mid: { value: new THREE.Color(p.haze) }, low: { value: new THREE.Color(p.cloudShade) },
      glow: { value: new THREE.Color(p.sun) }, from: { value: new THREE.Vector3(...p.sunFrom).normalize() },
    },
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 vDir; uniform vec3 top, mid, low, glow, from;
      void main() {
        vec3 d = normalize(vDir);
        vec3 c = mix(mid, top, smoothstep(0.0, 0.55, d.y));
        c = mix(c, low * 0.7, smoothstep(0.05, -0.35, d.y));
        c += glow * (pow(max(dot(d, from), 0.0), 24.0) * 5.0);
        gl_FragColor = vec4(c, 1.0);
      }`,
  }))
  scene.add(ball)
  const pmrem = new THREE.PMREMGenerator(renderer)
  tex = pmrem.fromScene(scene, 0.02).texture
  pmrem.dispose()
  ball.geometry.dispose()
  ball.material.dispose()
  surroundings.set(p, tex)
  return tex
}
