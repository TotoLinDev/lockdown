import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { loadRanks, ranksToKeep, todayRanks } from '../src/storage'

describe('leaderboard storage', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {} })
  })

  afterEach(() => vi.unstubAllGlobals())

  it('loads entries saved before dates were added', () => {
    const list = [{ n: 'OLD', s: 100 }]
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify(list) })
    expect(loadRanks()).toEqual({ list, err: false })
  })

  it('sorts today’s five best first and keeps tied entries in their original order', () => {
    const list = [
      { n: 'LOW', s: 1, d: '2026-12-31' },
      { n: 'ACE', s: 9, d: '2026-12-31' },
      { n: 'BEE', s: 9, d: '2026-12-31' },
      { n: 'CAT', s: 8, d: '2026-12-31' },
      { n: 'DOG', s: 7, d: '2026-12-31' },
      { n: 'ELK', s: 6, d: '2026-12-31' },
      { n: 'OLD', s: 99, d: '2026-12-30' },
    ]
    expect(todayRanks(list, '2026-12-31')).toEqual(list.slice(1, 6))
  })

  it('starts a new day with only entries from that local date', () => {
    const list = [
      { n: 'OLD', s: 100, d: '2026-12-30' },
      { n: 'NEW', s: 10, d: '2026-12-31' },
      { n: 'UND', s: 90 },
    ]
    expect(todayRanks(list, '2026-12-31')).toEqual([list[1]])
  })

  it('keeps the all-time top five and today’s top five without repeating entries', () => {
    const list = [
      { n: 'A', s: 100, d: '2026-12-30' },
      { n: 'B', s: 90, d: '2026-12-31' },
      { n: 'C', s: 80, d: '2026-12-30' },
      { n: 'D', s: 70, d: '2026-12-31' },
      { n: 'E', s: 60, d: '2026-12-30' },
      { n: 'F', s: 50, d: '2026-12-30' },
      { n: 'G', s: 40, d: '2026-12-31' },
      { n: 'H', s: 30, d: '2026-12-31' },
      { n: 'I', s: 20, d: '2026-12-31' },
      { n: 'J', s: 10, d: '2026-12-31' },
      { n: 'K', s: 5, d: '2026-12-31' },
      { n: 'L', s: 1, d: '2026-12-31' },
    ]
    expect(ranksToKeep(list, '2026-12-31')).toEqual(list.slice(0, 5).concat(list.slice(6, 9)))
  })

  it('treats broken stored data as an empty board', () => {
    vi.stubGlobal('localStorage', { getItem: () => '{oops' })
    expect(loadRanks()).toEqual({ list: [], err: false })
  })
})