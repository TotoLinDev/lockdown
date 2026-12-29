export const GW = 12
export const GH = 8
export const CS = 80

export type ToolKind = 'barrier' | 'mist' | 'sentry'

export interface Tool {
  t: ToolKind
  c: number
  r: number
}

export interface Level {
  name: string
  rocks: [number, number][]
  /** number of attacking units */
  foes: number
  /** seconds between foe spawns */
  spawnGap: number
  /** foe speed in px/s */
  speed: number
  /** seconds between sentry shots */
  shotEvery: number
  /** shots needed to take a foe down */
  foeHp: number
  mistRadius: number
  sentryRange: number
  /** slow factor while inside mist */
  mistSlow: number
  /** seconds players get to place tools */
  planTime: number
}

export interface SimResult {
  held: boolean
  stopped: number
  breached: boolean
  score: number
  /** ticks simulated */
  ticks: number
}

export const SPAWN = { x: 0.5, y: 4.5 }
export const CORE = { x: 11.5, y: 4.5 }

export const MIST_BASE = { radius: 112, slow: 0.5 }
export const SENTRY_BASE = { range: 170, shotEvery: 2 }
