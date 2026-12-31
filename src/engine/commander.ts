/**
 * The AI commander: plays the attract-mode battle on the start screen and can
 * hold the line for a player. Plain heuristics, deterministic.
 */
import { TOWERS, type TowerKind } from './data'
import { build, canBuild, sell, survey, upgrade, upgradeCost, type Game, type Pretend, type Tower } from './game'

const PLAN: TowerKind[] = ['bolt', 'mortar', 'bolt', 'arc', 'mortar', 'bolt', 'frost', 'arc', 'bolt', 'mortar']
/** beyond this many it only upgrades */
const ENOUGH = 28

/**
 * The land between rift (0) and beacon (1) in three belts. The first belt leaves the
 * crowd room to march out and be seen; from there on the fight runs the whole way.
 */
const BELTS = [{ from: 0.38, to: 0.54, share: 1 }, { from: 0.54, to: 0.74, share: 1.1 }, { from: 0.74, to: 1, share: 0.9 }]

/** How far along the way a column lies, seen from the nearest rift. */
function along(g: Game, c: number): number {
  const start = Math.min(...g.spawns.map(s => s % g.w)), end = g.core % g.w
  return (c - start) / (end - start)
}

/** The belt that has had the least gold for its share. */
function neediest(g: Game): { from: number; to: number }[] {
  const spent = BELTS.map(b => g.towers.reduce((sum, t) => {
    const at = along(g, t.c)
    return t.kind !== 'wall' && at >= b.from && at < b.to ? sum + t.spent : sum
  }, 0) / b.share)
  return BELTS.map((belt, i) => ({ belt, spent: spent[i] })).sort((a, b) => a.spent - b.spent).map(x => x.belt)
}

/** Road cells, plus the straight line flyers take. */
function hotCells(g: Game): Map<number, number> {
  const hot = new Map<number, number>()
  for (const i of survey(g).roads.flat()) hot.set(i, (hot.get(i) ?? 0) + 1)
  for (const s of g.spawns) {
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
function exposure({ roads, danger }: ReturnType<typeof survey>): number {
  const fire = roads.map(road => road.reduce((sum, i) => sum + Math.min(danger[i], 160), 0))
  // a second rift is only held if its own road is under fire too
  return fire.reduce((a, b) => a + b, 0) + (fire.length > 1 ? Math.min(...fire) * 3 : 0)
}

function bestSpot(g: Game, kind: TowerKind, belt: { from: number; to: number }): { c: number; r: number } | null {
  const hot = hotCells(g)
  const range = TOWERS[kind].levels[0].range
  const spots: { c: number; r: number; score: number }[] = []
  for (let r = 0; r < g.h; r++) {
    for (let c = 0; c < g.w; c++) {
      if (g.tiles[r * g.w + c] !== 1 || g.at[r * g.w + c]) continue
      const at = along(g, c)
      if (at < belt.from || at >= belt.to) continue
      const value = coverage(g, hot, c, r, range + 0.5)
      if (!value) continue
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
    let value = exposure(survey(g, { kind, c: s.c, r: s.r })) + s.score * 4
    for (const t of g.towers) {
      if (t.kind !== 'wall' && Math.hypot(t.c - s.c, t.r - s.r) < 2.5) value += 25
    }
    if (value > bestValue) { bestValue = value; best = { c: s.c, r: s.r } }
  }
  return best
}

/** A wall that keeps walkers under fire for longer. */
function bestWall(g: Game): { c: number; r: number } | null {
  const now = survey(g)
  const steps = (roads: number[][]) => roads.reduce((sum, road) => sum + road.length, 0)
  const value = (view: typeof now) => steps(view.roads) * 30 + exposure(view)
  const base = value(now)
  let best: { c: number; r: number } | null = null
  let gain = 60
  const road = new Set(now.roads.flat())
  for (const i of road) {
    const c = i % g.w, r = Math.floor(i / g.w)
    if (canBuild(g, 'wall', c, r, true) !== null) continue
    const pretend: Pretend = { kind: 'wall', c, r }
    const d = value(survey(g, pretend)) - base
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

  const hot = hotCells(g)
  const worth = (t: Tower) => coverage(g, hot, t.c, t.r, TOWERS[t.kind].levels[t.level].range)
  const upgradable = armed
    .filter(t => upgradeCost(t) !== null)
    .sort((a, b) => a.level - b.level || worth(b) - worth(a))
  const wantUpgrade = upgradable.length > 0 && (armed.length >= ENOUGH || sumLevels(armed) < (armed.length - 5) * 0.8)

  if (wantUpgrade) {
    upgrade(g, upgradable[0])
    return
  }
  const kind = PLAN[armed.length % PLAN.length]
  if (g.gold < TOWERS[kind].cost[0]) return
  let spot: { c: number; r: number } | null = null
  for (const belt of neediest(g)) if ((spot = bestSpot(g, kind, belt))) break
  if (spot) build(g, kind, spot.c, spot.r)
  else if (upgradable.length) upgrade(g, upgradable[0])
  else {
    // no room left: make some
    const wall = g.towers.find(t => t.kind === 'wall')
    if (wall) sell(g, wall)
  }
}

const sumLevels = (towers: Tower[]) => towers.reduce((s, t) => s + t.level, 0)
