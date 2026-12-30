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
  // barriers only, no damage
  [{ t: 'barrier', c: 2, r: 4 }, { t: 'barrier', c: 4, r: 4 }, { t: 'barrier', c: 6, r: 4 }],
  // mist only, slows foes but nothing ever shoots
  [{ t: 'mist', c: 3, r: 3 }, { t: 'mist', c: 6, r: 4 }, { t: 'mist', c: 9, r: 4 }],
  // one token sentry + no kill zone: fire never converges
  [{ t: 'sentry', c: 1, r: 1 }, { t: 'mist', c: 6, r: 6 }, { t: 'barrier', c: 10, r: 6 }],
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

/** Deterministic PRNG (mulberry32) so the win-rate test never flakes. */
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

describe('difficulty: random placements win 30-60% of the time', () => {
  // Random layouts a player might throw together: 3 tools anywhere legal,
  // sentries/heavier mix included. Fixed seed -> reproducible, no flake.
  const SAMPLES = 150
  for (const [i, lvl] of LEVELS.entries()) {
    it(`${lvl.name}: random win rate in [0.30, 0.60]`, () => {
      const rand = rng(20260101 + i)
      const cells: { t: Tool['t']; c: number; r: number }[] = []
      for (let c = 0; c < 12; c++) for (let r = 0; r < 8; r++) {
        if (!routePoints(lvl, [{ t: 'sentry', c, r }])) continue // rock or protected
        cells.push({ t: 'sentry', c, r })
      }
      let wins = 0, tried = 0
      for (let s = 0; s < SAMPLES; s++) {
        const placed: Tool[] = []
        let ok = true
        for (let k = 0; k < 3 && ok; k++) {
          const pick = cells[Math.floor(rand() * cells.length)]
          const t = ['sentry', 'sentry', 'mist'][Math.floor(rand() * 3)] as Tool['t']
          const p = { t, c: pick.c, r: pick.r }
          if (placed.some(q => q.c === p.c && q.r === p.r)) continue
          if (t === 'barrier' && !canPlaceBarrier(lvl, placed, p.c, p.r)) continue
          placed.push(p)
        }
        if (placed.length === 0) continue
        tried++
        if (runSim(lvl, placed).held) wins++
      }
      const rate = wins / tried
      expect(rate, `${lvl.name} random win rate ${rate.toFixed(2)} (${wins}/${tried})`).toBeGreaterThanOrEqual(0.30)
      expect(rate).toBeLessThanOrEqual(0.60)
    })
  }
})
