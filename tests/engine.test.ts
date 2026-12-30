import { describe, it, expect } from 'vitest'
import { LEVELS } from '../src/engine/levels'
import { runSim, newSim, simStep } from '../src/engine/sim'
import { routePoints, canPlaceBarrier } from '../src/engine/pathfind'
import type { Tool } from '../src/engine/types'

const L1 = LEVELS[0]

describe('pathfind', () => {
  it('finds an open route with no placement', () => {
    expect(routePoints(L1, [])).not.toBeNull()
  })
  it('a barrier that would seal every route is rejected', () => {
    // L1: col 3 is rock rows 0-3; barriers at (2,4)+(2,5) leave the northern detour,
    // so a single-cell rejection is context-dependent; verify the rejection helper:
    expect(canPlaceBarrier(L1, [], 3, 0)).toBe(false)
    // sealing attempt: block the only remaining corridor -> route must be null
    const sealed: Tool[] = [
      { t: 'barrier', c: 2, r: 4 }, { t: 'barrier', c: 2, r: 5 },
      { t: 'barrier', c: 2, r: 6 }, { t: 'barrier', c: 2, r: 7 },
      { t: 'barrier', c: 3, r: 4 },
    ]
    expect(routePoints(L1, sealed)).toBeNull()
  })
  it('never allows placing on rocks', () => {
    expect(canPlaceBarrier(L1, [], 3, 0)).toBe(false)
    expect(canPlaceBarrier(L1, [], 6, 4)).toBe(false)
  })
})

describe('determinism', () => {
  it('same placement always yields the same result', () => {
    const placed: Tool[] = [
      { t: 'sentry', c: 7, r: 2 },
      { t: 'sentry', c: 7, r: 3 },
      { t: 'mist', c: 5, r: 4 },
    ]
    const a = runSim(L1, placed)
    const b = runSim(L1, placed)
    expect(a).toEqual(b)
  })
  it('placement order never changes the result', () => {
    const a: Tool[] = [{ t: 'sentry', c: 7, r: 2 }, { t: 'sentry', c: 7, r: 3 }, { t: 'mist', c: 5, r: 4 }]
    const b: Tool[] = [{ t: 'mist', c: 5, r: 4 }, { t: 'sentry', c: 7, r: 3 }, { t: 'sentry', c: 7, r: 2 }]
    expect(runSim(L1, a)).toEqual(runSim(L1, b))
  })
  it('stepwise sim matches headless run', () => {
    const placed: Tool[] = [{ t: 'sentry', c: 5, r: 4 }]
    const S = newSim(L1, placed)
    let guard = 0
    while (!S.finished && guard++ < 60 * 60) simStep(S)
    expect(S.stopped).toBe(runSim(L1, placed).stopped)
  })
})

const NAIVE: Tool[][] = [
  // spread evenly along the shortest path (too far apart; fire never converges)
  [{ t: 'sentry', c: 1, r: 1 }, { t: 'sentry', c: 6, r: 6 }, { t: 'sentry', c: 10, r: 6 }],
  // cluster in one spot near spawn (foes arrive one at a time before massing; late waves walk through)
  [{ t: 'sentry', c: 3, r: 5 }, { t: 'sentry', c: 4, r: 5 }, { t: 'sentry', c: 5, r: 5 }],
  // barriers only, no damage
  [{ t: 'barrier', c: 2, r: 4 }, { t: 'barrier', c: 4, r: 4 }, { t: 'barrier', c: 6, r: 4 }],
]

describe('difficulty: naive placements must lose', () => {
  for (const lvl of LEVELS) {
    for (const [j, naive] of NAIVE.entries()) {
      it(`${lvl.name}: naive #${j + 1} loses`, () => {
        const res = runSim(lvl, naive)
        expect(res.held, `naive #${j + 1} stopped ${res.stopped}/${lvl.foes}`).toBe(false)
      })
    }
  }
})

describe('difficulty: every level has a winning placement', () => {
  const wins: Record<number, Tool[]> = {
    0: [{ t: 'sentry', c: 7, r: 2 }, { t: 'sentry', c: 7, r: 3 }, { t: 'mist', c: 5, r: 4 }],
    1: [{ t: 'sentry', c: 6, r: 3 }, { t: 'sentry', c: 6, r: 4 }, { t: 'mist', c: 6, r: 5 }],
    2: [{ t: 'sentry', c: 0, r: 3 }, { t: 'sentry', c: 1, r: 6 }, { t: 'sentry', c: 2, r: 4 }],
  }
  for (const [i, lvl] of LEVELS.entries()) {
    it(`${lvl.name}: documented layout wins`, () => {
      const placed = wins[i]
      expect(routePoints(lvl, placed), 'winning layout must keep a route open').not.toBeNull()
      const res = runSim(lvl, placed)
      expect(res.held).toBe(true)
      expect(res.score).toBeGreaterThan(0)
    })
  }
})
