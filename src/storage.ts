/** Local leaderboard. The game must keep working when storage is unavailable. */
export interface RankEntry { n: string; s: number; d?: string }

const KEY = 'skydetour.ranks.5'
const RANKS = 5
const byScore = (a: RankEntry, b: RankEntry) => b.s - a.s

export function topRanks(list: RankEntry[]): RankEntry[] {
  return [...list].sort(byScore).slice(0, RANKS)
}

export function todayRanks(list: RankEntry[], date: string): RankEntry[] {
  return topRanks(list.filter(entry => entry.d === date))
}

export function ranksToKeep(list: RankEntry[], date: string): RankEntry[] {
  return [...new Set([...topRanks(list), ...todayRanks(list, date)])].sort(byScore)
}

export function loadRanks(): { list: RankEntry[]; err: boolean } {
  let raw: string | null
  try {
    raw = localStorage.getItem(KEY)
  } catch {
    return { list: [], err: true }
  }
  let v: unknown = null
  try { v = JSON.parse(raw || 'null') } catch { /* corrupt: start a new board */ }
  const list = Array.isArray(v)
    ? v.filter((e): e is RankEntry => typeof e?.n === 'string' && typeof e?.s === 'number' && Number.isFinite(e.s) && (e.d === undefined || typeof e.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.d)))
    : []
  return { list, err: false }
}

export function saveRanks(list: RankEntry[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
    return true
  } catch {
    return false
  }
}

export function readFlag(key: string): boolean {
  try { return localStorage.getItem(key) === '1' } catch { return false }
}

export function writeFlag(key: string, value: boolean): void {
  try { localStorage.setItem(key, value ? '1' : '0') } catch { /* not important */ }
}
