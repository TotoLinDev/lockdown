/** Local leaderboard. The game must keep working when storage is unavailable. */
export interface RankEntry { n: string; s: number }

const KEY = 'lockdown.skyhold.ranks.5'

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
    ? v.filter((e): e is RankEntry => typeof e?.n === 'string' && typeof e?.s === 'number')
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
