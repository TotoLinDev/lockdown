/**
 * The guided first battle. It runs inside a real game on the first island:
 * every step asks for one small action, everything else is held still, and the
 * battle simply carries on when the lesson ends.
 */
import type { TowerKind } from './engine/data'
import type { Game, Tower } from './engine/game'

export interface Spot { c: number; r: number }

/** Beside the road: walkers swing north to avoid it. */
export const FIRST_TOWER: Spot = { c: 8, r: 7 }
/** Closes the northern way round, so they must pass the tower after all. */
export const FIRST_WALL: Spot = { c: 10, r: 3 }

export type Act = { kind: TowerKind } | { cell: Spot } | 'call' | 'upgrade' | 'speed' | 'auto'
export type Target = { ui: string } | { cell: Spot; tall?: boolean } | 'rift' | 'beacon'

export interface Step {
  text: string
  /** label of the button that moves on; without one the action itself does */
  next?: string
  /** what to ring; the first one gets the arrow */
  at?: Target[]
  /** ring without darkening the rest */
  bright?: boolean
  /** the first wave keeps running during this step; the pause after it never does */
  live?: boolean
  allow?: (act: Act) => boolean
  done?: (g: Game, kind: TowerKind | null, selected: Tower | null, dials: Dials) => boolean
}
export interface Dials { speed: number; auto: boolean }

const picks = (kind: TowerKind) => (act: Act) => typeof act === 'object' && 'kind' in act && act.kind === kind
const cell = (s: Spot) => (act: Act) => typeof act === 'object' && 'cell' in act && act.cell.c === s.c && act.cell.r === s.r
const towerAt = (g: Game, s: Spot) => g.at[s.r * g.w + s.c]

export const STEPS: Step[] = [
  { text: 'Creatures pour out of the rift and march on your beacon. Stop them.', next: 'Next', at: ['beacon', 'rift'], bright: true },
  { text: 'Pick the Ballista.', at: [{ ui: '[data-kind=bolt]' }], allow: picks('bolt'), done: (_, kind) => kind === 'bolt' },
  { text: 'Build it here, next to their road.', at: [{ cell: FIRST_TOWER }], allow: cell(FIRST_TOWER), done: g => !!towerAt(g, FIRST_TOWER) },
  { text: 'See the arrows? The road moved. Creatures always look for a way around your towers.', next: 'Next', at: [{ cell: FIRST_WALL }], bright: true },
  { text: 'So block it. Pick a Wall.', at: [{ ui: '[data-kind=wall]' }], allow: picks('wall'), done: (_, kind) => kind === 'wall' },
  { text: 'Close the way around.', at: [{ cell: FIRST_WALL }], allow: cell(FIRST_WALL), done: g => !!towerAt(g, FIRST_WALL) },
  { text: 'Now they have to walk past your Ballista.', next: 'Next', at: [{ cell: FIRST_TOWER, tall: true }], bright: true },
  { text: 'Send the first wave.', at: [{ ui: '#call' }], allow: act => act === 'call', done: g => g.phase === 'wave' },
  { text: 'Every kill earns gold.', at: [{ ui: '.gold' }], bright: true, live: true, done: g => g.kills >= 2 },
  { text: 'Time to spend it. Click your Ballista.', at: [{ cell: FIRST_TOWER, tall: true }], allow: cell(FIRST_TOWER), done: (_, __, selected) => !!selected },
  { text: 'Upgrade it.', at: [{ ui: '#up' }], allow: act => act === 'upgrade', done: g => (towerAt(g, FIRST_TOWER)?.level ?? 0) > 0 },
  { text: 'In a hurry? Click here to speed things up.', at: [{ ui: '#speed' }], allow: act => act === 'speed', done: (_, __, ___, dials) => dials.speed > 1 },
  { text: 'Rather watch? Click AI and it plays for you.', at: [{ ui: '#auto' }], bright: true, live: true, allow: act => act === 'auto', done: (_, __, ___, dials) => dials.auto },
  { text: 'It builds and upgrades by itself. Click AI again to take over. Battles it plays are not ranked.', at: [{ ui: '#auto' }], bright: true, live: true, allow: act => act === 'auto', done: (_, __, ___, dials) => !dials.auto },
  { text: 'Your turn. Build and upgrade whenever you have gold, even mid-wave, and keep the beacon alive for 8 waves.', next: 'Start', at: [{ ui: '#dock' }], bright: true },
]
