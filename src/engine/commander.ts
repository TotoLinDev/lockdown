/**
 * The AI commander: plays the attract-mode battle on the start screen and can
 * hold the line for a player. Plain heuristics, deterministic.
 */
import { TOWERS, type TowerKind } from './data'
import { build, canBuild, dangerMap, routeFrom, sell, upgrade, upgradeCost, type Game, type Tower } from './game'

const PLAN: TowerKind[] = ['bolt', 'bolt', 'mortar', 'frost', 'arc', 'bolt', 'arc', 'mortar', 'bolt', 'arc', 'frost', 'mortar']

/** Road cells, plus the straight line flyers take. */
function hotCells(g: Game): Map<number, number> {
  const hot = new Map<number, number>()
  for (const s of g.spawns) {
    for (const i of routeFrom(g, s)) hot.set(i, (hot.get(i) ?? 0) + 1)
    const x0 = s % g.w, y0 = Math.floor(s / g.w), x1 = g.core % g.w, y1 = Math.floor(g.core / g.w)
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
    for (let k = 0; k <= n; k++) {
      const i = Math.round(y0 + (y1 - y0) * k / n) * g.w + Math.round(x0 + (x1 - x0) * k / n)
      hot.set(i, (hot.get(i) ?? 0) + 0.3)
    }
  }
  return hot
}

function coverage(g: Game, hot: Map<number, number>, c: number, r: number, range: number): number {
  let sum = 0
  for (const [i, weight] of hot) {
    if (Math.hypot(i % g.w - c, Math.floor(i / g.w) - r) <= range) sum += weight
  }
  return sum
}

/**
 * Total fire a walker would soak up on the road it picks *after* we build.
 * Walkers dodge danger, so judging today's road is not enough.
 */
function exposure(g: Game, pretend?: { kind: TowerKind; c: number; r: number }): number {
  const danger = dangerMap(g, pretend ? [...g.towers, { ...pretend, level: 0 }] : g.towers)
  let total = 0
  for (const s of g.spawns) {
    for (const i of routeFrom(g, s, pretend)) total += Math.min(danger[i], 160)
  }
  return total
}

function bestSpot(g: Game, kind: TowerKind): { c: number; r: number } | null {
  const hot = hotCells(g)
  const range = TOWERS[kind].levels[0].range
  const spots: { c: number; r: number; score: number }[] = []
  for (let r = 0; r < g.h; r++) {
    for (let c = 0; c < g.w; c++) {
      if (g.tiles[r * g.w + c] !== 1 || g.at[r * g.w + c]) continue
      let value = coverage(g, hot, c, r, range + 1)
      if (!value) continue
      // hold the line closer to the beacon, where every road meets
      value -= Math.hypot(c - g.core % g.w, r - Math.floor(g.core / g.w)) * 0.5
      spots.push({ c, r, score: value })
    }
  }
  spots.sort((a, b) => b.score - a.score || a.r - b.r || a.c - b.c)
  let best: { c: number; r: number } | null = null
  let bestValue = -Infinity
  let tried = 0
  for (const s of spots) {
    if (tried >= 36) break
    if (canBuild(g, kind, s.c, s.r, true) !== null) continue
    tried++
    let value = exposure(g, { kind, c: s.c, r: s.r }) + s.score * 4
    for (const t of g.towers) {
      if (t.kind !== 'wall' && Math.hypot(t.c - s.c, t.r - s.r) < 2.5) value += 25
    }
    if (value > bestValue) { bestValue = value; best = { c: s.c, r: s.r } }
  }
  return best
}

/** A wall that keeps walkers under fire for longer. */
function bestWall(g: Game): { c: number; r: number } | null {
  const length = (pretend?: { kind: TowerKind; c: number; r: number }) =>
    g.spawns.reduce((sum, s) => sum + routeFrom(g, s, pretend).length, 0)
  const baseLength = length(), baseFire = exposure(g)
  let best: { c: number; r: number } | null = null
  let gain = 60
  const road = new Set(g.spawns.flatMap(s => routeFrom(g, s)))
  for (const i of road) {
    const c = i % g.w, r = Math.floor(i / g.w)
    if (canBuild(g, 'wall', c, r, true) !== null) continue
    const pretend = { kind: 'wall' as const, c, r }
    const d = (length(pretend) - baseLength) * 30 + exposure(g, pretend) - baseFire
    if (d > gain) { gain = d; best = { c, r } }
  }
  return best
}

/** Perform at most one action. Call a couple of times a second. */
export function command(g: Game): void {
  if (g.phase === 'won' || g.phase === 'lost') return
  const armed = g.towers.filter(t => t.kind !== 'wall')
  const walls = g.towers.length - armed.length

  if (armed.length >= 3 && walls < 2 + g.wave * 2 && g.gold >= 60 && g.phase === 'build') {
    const spot = bestWall(g)
    if (spot) { build(g, 'wall', spot.c, spot.r); return }
  }

  const upgradable = armed
    .filter(t => upgradeCost(t) !== null)
    .sort((a, b) => a.level - b.level || worth(g, b) - worth(g, a))
  const wantUpgrade = armed.length >= 5 && upgradable.length > 0 && (armed.length >= PLAN.length || sumLevels(armed) < armed.length * 1.1)

  if (wantUpgrade) {
    upgrade(g, upgradable[0])
    return
  }
  const kind = PLAN[armed.length % PLAN.length]
  if (g.gold < TOWERS[kind].cost[0]) return
  const spot = bestSpot(g, kind)
  if (spot) build(g, kind, spot.c, spot.r)
  else if (upgradable.length) upgrade(g, upgradable[0])
  else {
    // no room left: make some
    const wall = g.towers.find(t => t.kind === 'wall')
    if (wall) sell(g, wall)
  }
}

const sumLevels = (towers: Tower[]) => towers.reduce((s, t) => s + t.level, 0)

function worth(g: Game, t: Tower): number {
  return coverage(g, hotCells(g), t.c, t.r, TOWERS[t.kind].levels[t.level].range)
}
