import { CS, type Level, type SimResult, type Tool } from './types'
import { routePoints } from './pathfind'

export interface FoeState {
  born: number
  seg: number
  dead: boolean
  done: boolean
  slow: boolean
  hp: number
  hitT: number
  x: number
  y: number
}

export interface SimShot { x1: number; y1: number; x2: number; y2: number }

export interface Sim {
  level: Level
  placed: Tool[]
  pts: [number, number][]
  foes: FoeState[]
  t: number
  shotT: number
  stopped: number
  breached: boolean
  tracers: (SimShot & { life: number })[]
  finished: boolean
}

export const DT = 1 / 60

/** Canonical ordering so the sim result never depends on placement click order. */
export function normalizePlaced(placed: Tool[]): Tool[] {
  const rank = (t: Tool['t']) => (t === 'barrier' ? 0 : t === 'mist' ? 1 : 2)
  return placed.slice().sort((a, b) =>
    rank(a.t) - rank(b.t) || a.c - b.c || a.r - b.r)
}

/** Create a fresh simulation from a level and a placement. Pure: no external state. */
export function newSim(level: Level, placed: Tool[]): Sim {
  placed = normalizePlaced(placed)
  const pts = routePoints(level, placed) ?? fallbackPts(level)
  return {
    level, placed: placed.slice(), pts,
    foes: Array.from({ length: level.foes }, (_, i) => ({
      born: i * level.spawnGap, seg: 0, dead: false, done: false, slow: false,
      hp: level.foeHp, hitT: -1, x: pts[0][0], y: pts[0][1],
    })),
    t: 0, shotT: level.shotEvery, stopped: 0, breached: false, tracers: [], finished: false,
  }
}

function fallbackPts(level: Level): [number, number][] {
  const pts = routePoints(level, [])!
  return pts
}

/** Advance the sim by one fixed step (DT). Mutates the sim. Deterministic. */
export function simStep(S: Sim): SimShot[] {
  if (S.finished) return []
  S.t += DT
  S.shotT += DT
  const sentries = S.placed.filter(p => p.t === 'sentry')
  const mists = S.placed.filter(p => p.t === 'mist')
  const alive = S.foes.filter(f => !f.dead && !f.done && S.t >= f.born)
  const shots: SimShot[] = []
  for (const f of alive) {
    f.slow = mists.some(p =>
      Math.hypot(f.x - (p.c * CS + CS / 2), f.y - (p.r * CS + CS / 2)) < S.level.mistRadius)
    let step = S.level.speed * (f.slow ? S.level.mistSlow : 1) * DT
    while (step > 0 && f.seg < S.pts.length - 1) {
      const [tx, ty] = S.pts[f.seg + 1]
      const seg = Math.hypot(tx - f.x, ty - f.y)
      if (seg <= step) { f.x = tx; f.y = ty; f.seg++; step -= seg }
      else {
        f.x += (tx - f.x) / seg * step
        f.y += (ty - f.y) / seg * step
        step = 0
      }
    }
    if (f.seg >= S.pts.length - 1) { f.done = true; S.breached = true }
  }
  if (S.shotT >= S.level.shotEvery && sentries.length) {
    S.shotT = 0
    for (const s of sentries) {
      const sx = s.c * CS + CS / 2, sy = s.r * CS + CS / 2
      let best: FoeState | null = null
      let bd = S.level.sentryRange
      for (const f of alive) {
        if (f.dead) continue
        const d = Math.hypot(f.x - sx, f.y - sy)
        if (d < bd) { bd = d; best = f }
      }
      if (best) {
        best.hp--
        best.hitT = S.t
        shots.push({ x1: sx, y1: sy, x2: best.x, y2: best.y })
        if (best.hp <= 0) { best.dead = true; S.stopped++ }
      }
    }
  }
  S.tracers = S.tracers.filter(tr => (tr.life -= DT) > 0)
  for (const sh of shots) S.tracers.push({ ...sh, life: 0.35 })
  if (S.foes.every(f => f.dead || f.done)) S.finished = true
  return shots
}

/** Run the whole sim to completion (deterministic headless). */
export function runSim(level: Level, placed: Tool[]): SimResult {
  const S = newSim(level, placed)
  let guard = 0
  while (!S.finished && guard++ < 60 / DT) simStep(S)
  return {
    held: !S.breached,
    stopped: S.stopped,
    breached: S.breached,
    score: !S.breached ? 200 * S.stopped + 150 * (3 - placed.length) : 0,
    ticks: guard,
  }
}
