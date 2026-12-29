import { GW, GH, CS, SPAWN, CORE, type Tool } from './types'

export function isRock(level: { rocks: [number, number][] }, c: number, r: number): boolean {
  return level.rocks.some(([rc, rr]) => rc === c && rr === r)
}

export function isProtectedCell(c: number, r: number): boolean {
  return (c === Math.floor(SPAWN.x) && r === Math.floor(SPAWN.y)) ||
         (c === Math.floor(CORE.x) && r === Math.floor(CORE.y))
}

/**
 * BFS shortest path on the grid avoiding rocks and barriers.
 * Returns waypoint centers (px) from spawn to core, or null if fully blocked.
 */
export function routePoints(level: { rocks: [number, number][] }, placed: Tool[]): [number, number][] | null {
  const blocked = new Set<string>(level.rocks.map(([c, r]) => c + ',' + r))
  placed.filter(p => p.t === 'barrier').forEach(p => blocked.add(p.c + ',' + p.r))
  const sc = Math.floor(SPAWN.x), sr = Math.floor(SPAWN.y)
  const cc = Math.floor(CORE.x), cr = Math.floor(CORE.y)
  const key = (c: number, r: number) => c + ',' + r
  const prev = new Map<string, string | null>()
  prev.set(key(sc, sr), null)
  const q: [number, number][] = [[sc, sr]]
  while (q.length) {
    const [c, r] = q.shift()!
    if (c === cc && r === cr) break
    for (const [dc, dr] of [[1, 0], [0, 1], [0, -1], [-1, 0]] as const) {
      const nc = c + dc, nr = r + dr, k = key(nc, nr)
      if (nc < 0 || nr < 0 || nc >= GW || nr >= GH || blocked.has(k) || prev.has(k)) continue
      prev.set(k, key(c, r))
      q.push([nc, nr])
    }
  }
  if (!prev.has(key(cc, cr))) return null
  const path: [number, number][] = []
  let k: string | null = key(cc, cr)
  while (k) {
    const [c, r] = k.split(',').map(Number)
    path.unshift([c, r])
    k = prev.get(k) ?? null
  }
  const pts: [number, number][] = [[SPAWN.x * CS, SPAWN.y * CS]]
  for (const [c, r] of path) pts.push([c * CS + CS / 2, r * CS + CS / 2])
  pts.push([CORE.x * CS, CORE.y * CS])
  return pts
}

/** Validity check for placing a barrier: not on rock/protected cell, path stays open. */
export function canPlaceBarrier(level: { rocks: [number, number][] }, placed: Tool[], c: number, r: number): boolean {
  if (isRock(level, c, r) || isProtectedCell(c, r)) return false
  const probe = placed.concat({ t: 'barrier', c, r })
  return routePoints(level, probe) !== null
}
