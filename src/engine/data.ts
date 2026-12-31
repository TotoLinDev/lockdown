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
    name: 'Ballista', cost: [40, 40, 75], air: true, blurb: 'Quick shots at one target',
    levels: [
      { range: 2.9, cooldown: 0.55, damage: 10 },
      { range: 3.2, cooldown: 0.48, damage: 16 },
      { range: 3.6, cooldown: 0.4, damage: 25 },
    ],
  },
  mortar: {
    name: 'Mortar', cost: [75, 70, 130], air: false, blurb: 'Hits groups. Cannot reach flyers',
    levels: [
      { range: 3.6, cooldown: 1.8, damage: 26, splash: 1.1 },
      { range: 3.9, cooldown: 1.6, damage: 46, splash: 1.25 },
      { range: 4.3, cooldown: 1.4, damage: 78, splash: 1.4 },
    ],
  },
  arc: {
    name: 'Arc Spire', cost: [90, 85, 150], air: true, blurb: 'Jumps between targets. Ignores armor',
    levels: [
      { range: 2.6, cooldown: 1.0, damage: 14, chain: 3 },
      { range: 2.8, cooldown: 0.9, damage: 23, chain: 4 },
      { range: 3.1, cooldown: 0.8, damage: 36, chain: 5 },
    ],
  },
  frost: {
    name: 'Rime Obelisk', cost: [60, 55, 95], air: true, blurb: 'Slows everything around it',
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

// Many and slow: a road full of creatures, tough enough to push deep into the defense.
export const ENEMIES: Record<EnemyKind, EnemyDef> = {
  drifter: { name: 'Drifter', hp: 42, speed: 0.9, armor: 0, bounty: 3, leak: 1, trait: 'Walks the safest road' },
  skitter: { name: 'Skitter', hp: 32, speed: 1.55, armor: 0, bounty: 2, leak: 1, trait: 'Fast. Slow them with a Rime Obelisk' },
  bulwark: { name: 'Bulwark', hp: 130, speed: 0.6, armor: 3, bounty: 10, leak: 2, trait: 'Armored. An Arc Spire cuts through' },
  splitter: { name: 'Splitter', hp: 90, speed: 0.78, armor: 0, bounty: 6, leak: 2, splits: 4, trait: 'Breaks into motes. A Mortar hits them all' },
  mote: { name: 'Mote', hp: 16, speed: 1.2, armor: 0, bounty: 1, leak: 1, trait: 'Small and quick' },
  gale: { name: 'Gale Ray', hp: 36, speed: 1, armor: 0, bounty: 4, leak: 1, flies: true, trait: 'Flies over walls. Mortars cannot reach it' },
  mender: { name: 'Mender', hp: 90, speed: 0.78, armor: 0, bounty: 8, leak: 1, heals: 8, trait: 'Heals the creatures around it' },
  tempest: { name: 'Tempest', hp: 1100, speed: 0.48, armor: 3, bounty: 110, leak: 20, boss: true, trait: 'Boss. Costs 20 health if it gets in' },
}

/** Health in each wave compared with the first, which stays easy for newcomers. */
export const TOUGHNESS = [1, 3, 3.8, 4.2, 5.4, 6.5, 8, 9.5]

export interface Group {
  kind: EnemyKind
  count: number
  gap: number
  delay?: number
}

export const WAVES: Group[][] = [
  [{ kind: 'drifter', count: 30, gap: 0.36 }],
  [{ kind: 'drifter', count: 42, gap: 0.26 }, { kind: 'skitter', count: 34, gap: 0.16, delay: 5 }],
  [{ kind: 'bulwark', count: 12, gap: 1 }, { kind: 'drifter', count: 60, gap: 0.2, delay: 2 }, { kind: 'gale', count: 18, gap: 0.4, delay: 7 }],
  [{ kind: 'skitter', count: 60, gap: 0.13 }, { kind: 'drifter', count: 50, gap: 0.2, delay: 4 }, { kind: 'tempest', count: 1, gap: 1, delay: 8 }],
  [{ kind: 'splitter', count: 30, gap: 0.4 }, { kind: 'gale', count: 28, gap: 0.3, delay: 5 }, { kind: 'skitter', count: 56, gap: 0.15, delay: 10 }],
  [{ kind: 'bulwark', count: 30, gap: 0.45 }, { kind: 'mender', count: 12, gap: 1, delay: 2 }, { kind: 'skitter', count: 80, gap: 0.12, delay: 5 }],
  [{ kind: 'drifter', count: 100, gap: 0.14 }, { kind: 'splitter', count: 24, gap: 0.5, delay: 4 }, { kind: 'gale', count: 32, gap: 0.35, delay: 8 }, { kind: 'mender', count: 10, gap: 1, delay: 6 }],
  [{ kind: 'bulwark', count: 26, gap: 0.5 }, { kind: 'drifter', count: 80, gap: 0.16, delay: 4 }, { kind: 'mender', count: 12, gap: 0.9, delay: 4 }, { kind: 'tempest', count: 3, gap: 6, delay: 6 }, { kind: 'gale', count: 32, gap: 0.3, delay: 12 }],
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
    name: 'Dawn Reach', biome: 'dawn', hpMul: 0.8, gold: 520,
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
    name: 'Amber Shelf', biome: 'amber', hpMul: 0.8, gold: 560,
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
    name: 'Storm Crown', biome: 'storm', hpMul: 0.85, gold: 620,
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

export const LIVES = 40
export const FIRST_BUILD_TIME = 30
export const BUILD_TIME = 16
