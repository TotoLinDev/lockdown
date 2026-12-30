/** Local leaderboard. The game must keep working when storage is unavailable. */
export interface RankEntry { n: string; s: number }

const KEY = 'lockdown.skyhold.ranks'

export function loadRanks(): { list: RankEntry[]; err: boolean } {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null')
    const list = Array.isArray(v)
      ? v.filter((e): e is RankEntry => typeof e?.n === 'string' && typeof e?.s === 'number')
      : []
    return { list, err: false }
  } catch {
    return { list: [], err: true }
  }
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
