import { MIST_BASE, SENTRY_BASE, type Level } from './types'

/**
 * Difficulty tuning: naive placement (sentries scattered or clustered without
 * thought; barriers without a kill zone) must LOSE on every level; a thoughtful
 * layout wins. Win requires stopping every foe. The key insight players must
 * find: sentries are strong when layered so their fire converges where foes
 * linger (mist slows them inside sentry range), not spread evenly.
 *
 * Verified wins (tests/engine.test.ts):
 *  L1: sentries (7,2)+(7,3), mist (5,4)
 *  L2: sentries (6,3)+(6,4), mist (6,5)
 *  L3: sentries (0,3)+(1,6)+(2,4)
 */
export const LEVELS: Level[] = [
  {
    name: 'First Breach',
    rocks: [[3, 0], [3, 1], [3, 2], [3, 3], [6, 4], [6, 5], [6, 6], [6, 7], [9, 1], [9, 2], [9, 3]],
    foes: 5, spawnGap: 0.7, speed: 70,
    shotEvery: SENTRY_BASE.shotEvery, foeHp: 2,
    mistRadius: MIST_BASE.radius, sentryRange: SENTRY_BASE.range, mistSlow: MIST_BASE.slow,
    planTime: 45,
  },
  {
    name: 'Twin Corridors',
    rocks: [[2, 1], [2, 2], [2, 3], [2, 4], [4, 6], [4, 7], [5, 0], [5, 1], [5, 2],
            [8, 3], [8, 4], [8, 5], [8, 6], [8, 7], [10, 0], [10, 1]],
    foes: 7, spawnGap: 0.6, speed: 80,
    shotEvery: 1.8, foeHp: 2,
    mistRadius: MIST_BASE.radius, sentryRange: SENTRY_BASE.range, mistSlow: MIST_BASE.slow,
    planTime: 45,
  },
  {
    name: 'Core Rush',
    rocks: [[1, 3], [1, 4], [1, 5], [3, 1], [3, 2], [3, 6], [3, 7], [5, 3], [5, 4],
            [7, 1], [7, 2], [7, 6], [7, 7], [9, 3], [9, 4], [9, 5]],
    foes: 9, spawnGap: 0.8, speed: 85,
    shotEvery: 1.8, foeHp: 2,
    mistRadius: MIST_BASE.radius, sentryRange: SENTRY_BASE.range, mistSlow: MIST_BASE.slow,
    planTime: 45,
  },
]

/** Demo layout for the start screen backdrop (level 1). */
export const START_DEMO: { t: 'mist' | 'sentry'; c: number; r: number }[] = [
  { t: 'mist', c: 5, r: 3 },
  { t: 'sentry', c: 5, r: 4 },
]
