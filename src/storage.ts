export interface RankEntry { n: string; s: number; you?: boolean }
const KEY = 'lockdown.ranks'

export function loadRanks(): { list: RankEntry[]; err: boolean } {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null')
    return { list: Array.isArray(v) ? v : [], err: false }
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
