/** Static game data: towers, enemies, islands and waves. Tuning lives here. */

export const DT = 1 / 60

export type TowerKind = 'wall' | 'bolt' | 'mortar' | 'arc' | 'frost'

export interface TowerLevel {
  range: number
  cooldown: number
  damage: number
  splash?: number
  chain?: number
  slow?: number
}

export interface TowerDef {
  name: string
  /** [build, upgrade to 2, upgrade to 3] */
  cost: number[]
  levels: TowerLevel[]
  /** can it hit flying enemies */
  air: boolean
  blurb: string
}

export const TOWERS: Record<TowerKind, TowerDef> = {
  wall: {
    name: 'Wall', cost: [10], air: false, blurb: 'Blocks the road so they go another way',
    levels: [{ range: 0, cooldown: 0, damage: 0 }],
  },
  bolt: {
    name: 'Ballista', cost: [50, 45, 80], air: true, blurb: 'Quick shots at one target',
    levels: [
      { range: 2.9, cooldown: 0.55, damage: 10 },
      { range: 3.2, cooldown: 0.48, damage: 16 },
      { range: 3.6, cooldown: 0.4, damage: 25 },
    ],
  },
  mortar: {
    name: 'Mortar', cost: [90, 80, 140], air: false, blurb: 'Hits groups. Cannot reach flyers',
    levels: [
      { range: 3.6, cooldown: 1.8, damage: 26, splash: 1.1 },
      { range: 3.9, cooldown: 1.6, damage: 46, splash: 1.25 },
      { range: 4.3, cooldown: 1.4, damage: 78, splash: 1.4 },
    ],
  },
  arc: {
    name: 'Arc Spire', cost: [110, 95, 165], air: true, blurb: 'Jumps between targets. Ignores armor',
    levels: [
      { range: 2.6, cooldown: 1.0, damage: 14, chain: 3 },
      { range: 2.8, cooldown: 0.9, damage: 23, chain: 4 },
      { range: 3.1, cooldown: 0.8, damage: 36, chain: 5 },
    ],
  },
  frost: {
    name: 'Rime Obelisk', cost: [70, 60, 100], air: true, blurb: 'Slows everything around it',
    levels: [
      { range: 2.0, cooldown: 0.8, damage: 3, slow: 0.4 },
      { range: 2.3, cooldown: 0.8, damage: 6, slow: 0.5 },
      { range: 2.6, cooldown: 0.8, damage: 10, slow: 0.6 },
    ],
  },
}

export type EnemyKind =
  | 'drifter' | 'skitter' | 'bulwark' | 'splitter' | 'mote' | 'gale' | 'mender' | 'tempest'

export interface EnemyDef {
  name: string
  hp: number
  /** cells per second */
  speed: number
  /** flat damage removed from every hit (arc ignores it) */
  armor: number
  bounty: number
  /** core lives lost if it arrives */
  leak: number
  flies?: boolean
  splits?: number
  heals?: number
  boss?: boolean
  trait: string
}

export const ENEMIES: Record<EnemyKind, EnemyDef> = {
  drifter: { name: 'Drifter', hp: 46, speed: 1.3, armor: 0, bounty: 5, leak: 1, trait: 'Walks the safest road' },
  skitter: { name: 'Skitter', hp: 30, speed: 2.3, armor: 0, bounty: 4, leak: 1, trait: 'Fast. Slow them with a Rime Obelisk' },
  bulwark: { name: 'Bulwark', hp: 170, speed: 0.85, armor: 4, bounty: 12, leak: 2, trait: 'Armored. An Arc Spire cuts through' },
  splitter: { name: 'Splitter', hp: 95, speed: 1.1, armor: 0, bounty: 8, leak: 2, splits: 3, trait: 'Breaks into motes. A Mortar hits them all' },
  mote: { name: 'Mote', hp: 18, speed: 1.8, armor: 0, bounty: 2, leak: 1, trait: 'Small and quick' },
  gale: { name: 'Gale Ray', hp: 55, speed: 1.4, armor: 0, bounty: 7, leak: 1, flies: true, trait: 'Flies over walls. Mortars cannot reach it' },
  mender: { name: 'Mender', hp: 90, speed: 1.1, armor: 0, bounty: 11, leak: 1, heals: 9, trait: 'Heals the creatures around it' },
  tempest: { name: 'Tempest', hp: 720, speed: 0.65, armor: 4, bounty: 90, leak: 10, boss: true, trait: 'Boss. Costs 10 health if it gets in' },
}

export interface Group {
  kind: EnemyKind
  count: number
  gap: number
  delay?: number
}

export const WAVES: Group[][] = [
  [{ kind: 'drifter', count: 8, gap: 0.9 }],
  [{ kind: 'drifter', count: 8, gap: 0.8 }, { kind: 'skitter', count: 6, gap: 0.5, delay: 4 }],
  [{ kind: 'bulwark', count: 3, gap: 2.2 }, { kind: 'drifter', count: 10, gap: 0.7, delay: 2 }, { kind: 'gale', count: 3, gap: 1.2, delay: 6 }],
  [{ kind: 'skitter', count: 10, gap: 0.4 }, { kind: 'tempest', count: 1, gap: 1, delay: 5 }],
  [{ kind: 'splitter', count: 6, gap: 1.3 }, { kind: 'gale', count: 7, gap: 0.8, delay: 4 }],
  [{ kind: 'bulwark', count: 6, gap: 1.5 }, { kind: 'mender', count: 3, gap: 2.5, delay: 2 }, { kind: 'skitter', count: 12, gap: 0.35, delay: 8 }],
  [{ kind: 'drifter', count: 18, gap: 0.4 }, { kind: 'splitter', count: 6, gap: 1.2, delay: 3 }, { kind: 'gale', count: 8, gap: 0.7, delay: 7 }, { kind: 'mender', count: 3, gap: 2, delay: 5 }],
  [{ kind: 'bulwark', count: 6, gap: 1.2 }, { kind: 'mender', count: 4, gap: 1.6, delay: 3 }, { kind: 'tempest', count: 2, gap: 9, delay: 5 }, { kind: 'gale', count: 8, gap: 0.6, delay: 10 }],
]

export type Biome = 'dawn' | 'amber' | 'storm'

export interface Island {
  name: string
  biome: Biome
  hpMul: number
  gold: number
  /** . land  # rock  T tree  S rift (spawn)  C beacon (core)  space = open sky */
  map: string[]
}

export const ISLANDS: Island[] = [
  {
    name: 'Dawn Reach', biome: 'dawn', hpMul: 0.6, gold: 240,
    map: [
      '    ....TT....   ',
      '  T.....##.....  ',
      ' ..........T.... ',
      '...##...........T',
      '....#....##.....#',
      'S........##.....C',
      '....T...........T',
      '..........#....T ',
      ' ...##.....T.... ',
      '  T.....T......  ',
      '    ..TT.....    ',
    ],
  },
  {
    name: 'Amber Shelf', biome: 'amber', hpMul: 0.95, gold: 260,
    map: [
      '..T......        ',
      'S.........T      ',
      '....##.......    ',
      '..T..#....##...  ',
      ' ........T...... ',
      ' ##....#......T. ',
      '  .....#...##....',
      '   T.......T.....',
      '     ..##.......C',
      '       T.......T ',
      '         ..T...  ',
    ],
  },
  {
    name: 'Storm Crown', biome: 'storm', hpMul: 1.1, gold: 280,
    map: [
      '  .....T.....    ',
      'S.......#......  ',
      '....#...#...T... ',
      ' ..T#........... ',
      '  .......##.....T',
      '    T....##.....C',
      '  .......##.....T',
      ' ..T#........... ',
      '....#...#...T... ',
      'S.......#......  ',
      '  .....T.....    ',
    ],
  },
]

export const LIVES = 20
export const FIRST_BUILD_TIME = 30
export const BUILD_TIME = 16
