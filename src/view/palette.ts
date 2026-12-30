/** Colours and light of the three islands. */
import type { Biome } from '../engine/data'

export interface Palette {
  /** dark, middle and sunlit shade of the turf */
  grass: [number, number, number]
  dirt: number
  paving: number
  rock: number
  moss: number
  /** cliff layers from the top down */
  strata: [number, number, number, number]
  bark: number
  /** dressed stone, roof tiles and banners of the citadel */
  stone: number
  roof: number
  cloth: number
  leaf: number[]
  /** cloud sea: lit tops, shaded flanks, the depth between them, and the distance */
  cloudLit: number
  cloudShade: number
  abyss: number
  haze: number
  sun: number
  sunPower: number
  sunFrom: [number, number, number]
  hemiSky: number
  hemiGround: number
  hemiPower: number
  mote: number
  /** 0 dry, 1 soaked */
  wet: number
}

export const PALETTES: Record<Biome, Palette> = {
  // a spring meadow in low morning sun
  dawn: {
    grass: [0x364a1f, 0x56692c, 0x8d9148], dirt: 0x5f4a35, paving: 0x9c9282, rock: 0x7d766c, moss: 0x55652c,
    strata: [0x3a281a, 0x8a6a48, 0xb8a080, 0x6a5f58], bark: 0x4a3628, stone: 0xb5a78f, roof: 0x3f6470, cloth: 0x7a3fd0, leaf: [0xe7a3b4, 0xf3c6cf, 0xd98aa0],
    cloudLit: 0xe8b295, cloudShade: 0x5f6288, abyss: 0x222c4c, haze: 0xb98a8a,
    sun: 0xffc387, sunPower: 4.2, sunFrom: [-10, 10.5, 6], hemiSky: 0x9db4e6, hemiGround: 0x4a3a2c, hemiPower: 0.85, mote: 0xffe2b0, wet: 0,
  },
  // dry autumn highland at sunset
  amber: {
    grass: [0x565028, 0x7d7034, 0xbda257], dirt: 0x66482f, paving: 0xa8947a, rock: 0x8c7a68, moss: 0x6f6c34,
    strata: [0x3f281b, 0x94643f, 0xc9a478, 0x70503f], bark: 0x3f2c22, stone: 0xb89a78, roof: 0x7c3a28, cloth: 0x2f8f8a, leaf: [0xc8551c, 0xdd8a26, 0xa33416],
    cloudLit: 0xe0a06c, cloudShade: 0x5c4664, abyss: 0x211b38, haze: 0xb0745c,
    sun: 0xffb574, sunPower: 4.4, sunFrom: [-11, 8.5, 5], hemiSky: 0x9aa0d8, hemiGround: 0x46302a, hemiPower: 0.95, mote: 0xffb060, wet: 0,
  },
  // soaked pine forest under the moon
  storm: {
    grass: [0x28453c, 0x3c6052, 0x6f9184], dirt: 0x463e38, paving: 0x7f8794, rock: 0x6c7380, moss: 0x3d5f4e,
    strata: [0x1f1c1e, 0x474852, 0x6f7480, 0x343642], bark: 0x2b2524, stone: 0x868c9a, roof: 0x34425e, cloth: 0xb03a68, leaf: [0x35705e, 0x43866e, 0x2a5a50],
    cloudLit: 0x6d80b8, cloudShade: 0x232849, abyss: 0x070919, haze: 0x2a3058,
    sun: 0xc4d6ff, sunPower: 4.0, sunFrom: [-9, 11, 6], hemiSky: 0x7f96e0, hemiGround: 0x262a40, hemiPower: 1.35, mote: 0x9fe8ff, wet: 1,
  },
}
