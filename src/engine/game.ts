/**
 * The simulation. No DOM, no randomness, fixed step: the same commands at the
 * same ticks always give the same battle.
 */
import {
  BUILD_TIME, DT, ENEMIES, FIRST_BUILD_TIME, ISLANDS, LIVES, TOUGHNESS, TOWERS, WAVES, WAVE_BONUS,
  type EnemyKind, type Island, type TowerKind, type TowerLevel,
} from './data'

export interface Tower {
  id: number
  kind: TowerKind
  c: number
  r: number
  level: number
  cd: number
  spent: number
  /** built during the current pause, so it can be taken back for full price */
  fresh: boolean
  /** radians, last firing direction */
  aim: number
}

export interface Enemy {
  id: number
  kind: EnemyKind
  x: number
  y: number
  hp: number
  maxHp: number
  /** cell index the unit is walking to (ground units) */
  next: number
  slow: number
  slowT: number
  /** remaining distance to the beacon; lower = further ahead */
  remaining: number
  heading: number
}

export interface Shot {
  id: number
  kind: 'bolt' | 'mortar'
  x0: number
  y0: number
  x1: number
  y1: number
  t: number
  dur: number
  damage: number
  splash: number
  target: number
}

/** where a blow came from, and how hard it throws: 1 lifts a creature off its feet */
export interface Blow { x: number; y: number; force: number }

export type GameEvent =
  | { type: 'build'; tower: Tower }
  | { type: 'upgrade'; tower: Tower }
  | { type: 'sell'; tower: Tower; refund: number }
  | { type: 'shot'; tower: Tower; x: number; y: number }
  | { type: 'arc'; tower: Tower; points: { id: number; x: number; y: number; flies: boolean }[] }
  | { type: 'pulse'; tower: Tower }
  | { type: 'explode'; x: number; y: number; radius: number }
  | { type: 'hit'; enemy: Enemy; from: Blow }
  | { type: 'death'; enemy: Enemy; bounty: number; from: Blow }
  | { type: 'spawn'; enemy: Enemy }
  | { type: 'leak'; enemy: Enemy }
  | { type: 'waveStart'; wave: number; bonus: number }
  | { type: 'waveEnd'; wave: number; bonus: number }
  | { type: 'won' }
  | { type: 'lost' }

export type Phase = 'build' | 'wave' | 'won' | 'lost'

export interface Game {
  islandIndex: number
  island: Island
  /** set when the player paused this build phase: no early-call reward */
  noBonus: boolean
  w: number
  h: number
  /** 0 sky, 1 land, 2 rock, 3 tree */
  tiles: Uint8Array
  spawns: number[]
  core: number
  towers: Tower[]
  at: (Tower | null)[]
  enemies: Enemy[]
  shots: Shot[]
  queue: { t: number; kind: EnemyKind; spawn: number }[]
  gold: number
  lives: number
  /** number of waves started */
  wave: number
  phase: Phase
  timer: number
  waveTime: number
  tick: number
  kills: number
  field: Float64Array
  events: GameEvent[]
  nextId: number
}

export const cellX = (g: Game, i: number) => (i % g.w) + 0.5
export const cellY = (g: Game, i: number) => Math.floor(i / g.w) + 0.5

export function createGame(islandIndex = 0): Game {
  const island = ISLANDS[islandIndex]
  const h = island.map.length
  const w = Math.max(...island.map.map(row => row.length))
  const tiles = new Uint8Array(w * h)
  const spawns: number[] = []
  let core = -1
  island.map.forEach((row, r) => {
    for (let c = 0; c < w; c++) {
      const ch = row[c] ?? ' '
      const i = r * w + c
      tiles[i] = ch === ' ' ? 0 : ch === '#' ? 2 : ch === 'T' ? 3 : 1
      if (ch === 'S') spawns.push(i)
      if (ch === 'C') core = i
    }
  })
  const g: Game = {
    islandIndex, island, w, h, tiles, spawns, core,
    towers: [], at: new Array(w * h).fill(null),
    enemies: [], shots: [], queue: [],
    noBonus: false, gold: island.gold, lives: LIVES, wave: 0, phase: 'build', timer: FIRST_BUILD_TIME,
    waveTime: 0, tick: 0, kills: 0,
    field: new Float64Array(w * h), events: [], nextId: 1,
  }
  reroute(g)
  return g
}

/* ---------- routing ---------- */

export function neighbours(g: Game, i: number): number[] {
  const c = i % g.w, r = Math.floor(i / g.w)
  const out: number[] = []
  if (c + 1 < g.w) out.push(i + 1)
  if (r + 1 < g.h) out.push(i + g.w)
  if (r > 0) out.push(i - g.w)
  if (c > 0) out.push(i - 1)
  return out
}

const walkable = (g: Game, i: number) => g.tiles[i] === 1 && !g.at[i]

/** How dangerous each cell looks to a walker: the reason they change roads. */
export function dangerMap(g: Game, towers: { kind: TowerKind; c: number; r: number; level: number }[] = g.towers): Float64Array {
  const danger = new Float64Array(g.w * g.h)
  for (const t of towers) {
    if (t.kind === 'wall') continue
    const s = TOWERS[t.kind].levels[t.level]
    const dps = s.damage / s.cooldown * (t.kind === 'mortar' || t.kind === 'arc' ? 2 : 1)
      + (s.slow ? 10 : 0)
    const reach = Math.ceil(s.range)
    for (let r = Math.max(0, t.r - reach); r <= Math.min(g.h - 1, t.r + reach); r++) {
      for (let c = Math.max(0, t.c - reach); c <= Math.min(g.w - 1, t.c + reach); c++) {
        if (Math.hypot(c - t.c, r - t.r) <= s.range) danger[r * g.w + c] += dps
      }
    }
  }
  return danger
}

const stepCost = (danger: Float64Array, i: number) => 1 + Math.min(danger[i] / 40, 2.5)

/** Cheapest cost from every walkable cell to the beacon (Dijkstra with a binary heap). */
export function flowField(g: Game, danger = dangerMap(g), extraBlock = -1): Float64Array {
  const dist = new Float64Array(g.w * g.h).fill(Infinity)
  const cells: number[] = [], costs: number[] = []
  const push = (cell: number, cost: number) => {
    let i = cells.length
    while (i > 0) {
      const up = (i - 1) >> 1
      if (costs[up] <= cost) break
      cells[i] = cells[up]; costs[i] = costs[up]
      i = up
    }
    cells[i] = cell; costs[i] = cost
  }
  const pop = () => {
    const top = cells[0], cell = cells.pop()!, cost = costs.pop()!, n = cells.length
    let i = 0
    while (n) {
      let down = i * 2 + 1
      if (down >= n) break
      if (down + 1 < n && costs[down + 1] < costs[down]) down++
      if (costs[down] >= cost) break
      cells[i] = cells[down]; costs[i] = costs[down]
      i = down
    }
    if (n) { cells[i] = cell; costs[i] = cost }
    return top
  }
  dist[g.core] = 0
  push(g.core, 0)
  while (cells.length) {
    const cost = costs[0], u = pop()
    if (cost > dist[u]) continue // reached more cheaply in the meantime
    const through = cost + stepCost(danger, u)
    for (const v of neighbours(g, u)) {
      if (v === extraBlock || through >= dist[v] || !walkable(g, v)) continue
      dist[v] = through
      push(v, through)
    }
  }
  return dist
}

function bestNext(g: Game, field: Float64Array, danger: Float64Array, from: number, extraBlock = -1): number {
  let best = -1, bestCost = Infinity
  for (const v of neighbours(g, from)) {
    if (v === extraBlock || !walkable(g, v) || field[v] === Infinity) continue
    const cost = field[v] + stepCost(danger, v)
    if (cost < bestCost - 1e-9) { bestCost = cost; best = v }
  }
  return best
}

export function reroute(g: Game): void {
  g.field = flowField(g)
}

export type Pretend = { kind: TowerKind; c: number; r: number }

/** The road from every rift, and how dangerous each cell is, optionally with a pretend building. */
export function survey(g: Game, pretend?: Pretend): { roads: number[][]; danger: Float64Array } {
  const block = pretend ? pretend.r * g.w + pretend.c : -1
  const danger = dangerMap(g, pretend ? [...g.towers, { ...pretend, level: 0 }] : g.towers)
  const field = pretend ? flowField(g, danger, block) : g.field
  const roads = g.spawns.map(spawn => {
    const path = [spawn]
    let cur = spawn
    while (cur !== g.core && path.length <= g.w * g.h) {
      cur = bestNext(g, field, danger, cur, block)
      if (cur < 0) return []
      path.push(cur)
    }
    return path
  })
  return { roads, danger }
}

/** Cells walked from a spawn to the beacon, optionally with a pretend building. */
export function routeFrom(g: Game, spawn: number, pretend?: Pretend): number[] {
  return survey(g, pretend).roads[g.spawns.indexOf(spawn)]
}

/* ---------- commands ---------- */

export function canBuild(g: Game, kind: TowerKind, c: number, r: number, ignoreGold = false): string | null {
  if (g.phase === 'won' || g.phase === 'lost') return 'Battle is over'
  if (c < 0 || r < 0 || c >= g.w || r >= g.h) return 'Off the island'
  const i = r * g.w + c
  if (g.tiles[i] !== 1) return 'Cannot build here'
  if (i === g.core || g.spawns.includes(i)) return 'Cannot build here'
  if (g.at[i]) return 'Occupied'
  const ground = g.enemies.filter(e => !ENEMIES[e.kind].flies)
  if (ground.some(e => e.next === i || (Math.floor(e.x) === c && Math.floor(e.y) === r))) return 'Enemy in the way'
  // the road must stay open for the rifts and for everyone already on it
  const seen = new Uint8Array(g.w * g.h)
  const stack = [g.core]
  seen[g.core] = 1
  while (stack.length) {
    for (const v of neighbours(g, stack.pop()!)) {
      if (seen[v] || v === i || !walkable(g, v)) continue
      seen[v] = 1
      stack.push(v)
    }
  }
  if (g.spawns.some(s => !seen[s]) || ground.some(e => !seen[e.next])) return 'The road must stay open'
  if (!ignoreGold && g.gold < TOWERS[kind].cost[0]) return 'Not enough gold'
  return null
}

export function build(g: Game, kind: TowerKind, c: number, r: number): string | null {
  const why = canBuild(g, kind, c, r)
  if (why) return why
  const cost = TOWERS[kind].cost[0]
  const tower: Tower = {
    id: g.nextId++, kind, c, r, level: 0, cd: 0.2, spent: cost,
    fresh: g.phase === 'build', aim: Math.PI,
  }
  g.gold -= cost
  g.towers.push(tower)
  g.at[r * g.w + c] = tower
  reroute(g)
  g.events.push({ type: 'build', tower })
  return null
}

export const upgradeCost = (t: Tower): number | null => TOWERS[t.kind].cost[t.level + 1] ?? null
export const sellValue = (t: Tower): number => (t.fresh ? t.spent : Math.floor(t.spent * 0.7))

export function upgrade(g: Game, t: Tower): string | null {
  if (g.phase === 'won' || g.phase === 'lost') return 'Battle is over'
  const cost = upgradeCost(t)
  if (cost === null) return 'Fully upgraded'
  if (g.gold < cost) return 'Not enough gold'
  g.gold -= cost
  t.spent += cost
  t.level++
  reroute(g)
  g.events.push({ type: 'upgrade', tower: t })
  return null
}

export function sell(g: Game, t: Tower): string | null {
  if (g.phase === 'won' || g.phase === 'lost' || !g.towers.includes(t)) return 'Battle is over'
  // otherwise swapping two gaps back and forth keeps walkers pacing forever
  if (t.kind === 'wall' && g.phase === 'wave') return 'Walls are locked during a wave'
  const refund = sellValue(t)
  g.gold += refund
  g.towers.splice(g.towers.indexOf(t), 1)
  g.at[t.r * g.w + t.c] = null
  reroute(g)
  g.events.push({ type: 'sell', tower: t, refund })
  return null
}

export const earlyBonus = (g: Game) => (g.phase === 'build' && g.wave > 0 && !g.noBonus ? Math.ceil(g.timer) * 2 : 0)

export function callWave(g: Game): void {
  if (g.phase !== 'build') return
  const bonus = earlyBonus(g)
  g.gold += bonus
  const groups = WAVES[g.wave]
  g.queue = []
  groups.forEach(group => {
    for (let i = 0; i < group.count; i++) {
      // every rift takes turns
      g.queue.push({ t: (group.delay ?? 0) + i * group.gap, kind: group.kind, spawn: g.spawns[i % g.spawns.length] })
    }
  })
  g.queue.sort((a, b) => a.t - b.t)
  g.wave++
  g.phase = 'wave'
  g.waveTime = 0
  g.towers.forEach(t => { t.fresh = false })
  g.events.push({ type: 'waveStart', wave: g.wave, bonus })
}

/* ---------- simulation ---------- */

function addEnemy(g: Game, kind: EnemyKind, x: number, y: number, next: number): Enemy {
  const def = ENEMIES[kind]
  const hp = Math.round(def.hp * g.island.hpMul * TOUGHNESS[g.wave - 1])
  const e: Enemy = { id: g.nextId++, kind, x, y, hp, maxHp: hp, next, slow: 0, slowT: 0, remaining: 999, heading: 0 }
  g.enemies.push(e)
  g.events.push({ type: 'spawn', enemy: e })
  return e
}

function damage(g: Game, e: Enemy, amount: number, from: Blow, pierce = false) {
  if (e.hp <= 0) return
  const def = ENEMIES[e.kind]
  e.hp -= pierce ? amount : Math.max(1, amount - def.armor)
  if (e.hp > 0) return
  g.kills++
  g.gold += def.bounty
  g.enemies.splice(g.enemies.indexOf(e), 1)
  g.events.push({ type: 'death', enemy: e, bounty: def.bounty, from })
  if (def.splits) {
    for (let i = 0; i < def.splits; i++) {
      const spread = (i - (def.splits - 1) / 2) * 0.18
      addEnemy(g, 'mote', e.x + spread, e.y - spread, e.next)
    }
  }
}

/** Returns true when the unit reaches the beacon. */
function move(g: Game, e: Enemy, danger: Float64Array): boolean {
  const def = ENEMIES[e.kind]
  let step = def.speed * (e.slowT > 0 ? 1 - e.slow * (def.boss ? 0.5 : 1) : 1) * DT
  const cx = cellX(g, g.core), cy = cellY(g, g.core)
  if (def.flies) {
    const d = Math.hypot(cx - e.x, cy - e.y)
    e.heading = Math.atan2(cy - e.y, cx - e.x)
    if (d <= step) return true
    e.x += (cx - e.x) / d * step
    e.y += (cy - e.y) / d * step
    e.remaining = d * 1.2
    return false
  }
  while (step > 0) {
    const tx = cellX(g, e.next), ty = cellY(g, e.next)
    const d = Math.hypot(tx - e.x, ty - e.y)
    if (d > 1e-6) e.heading = Math.atan2(ty - e.y, tx - e.x)
    if (d <= step) {
      e.x = tx; e.y = ty; step -= d
      if (e.next === g.core) return true
      const n = bestNext(g, g.field, danger, e.next)
      if (n < 0) break
      e.next = n
    } else {
      e.x += (tx - e.x) / d * step
      e.y += (ty - e.y) / d * step
      step = 0
    }
  }
  e.remaining = g.field[e.next] + Math.hypot(cellX(g, e.next) - e.x, cellY(g, e.next) - e.y)
  return false
}

function inRange(g: Game, t: Tower, s: TowerLevel): Enemy[] {
  const x = t.c + 0.5, y = t.r + 0.5
  const air = TOWERS[t.kind].air
  return g.enemies
    .filter(e => (air || !ENEMIES[e.kind].flies) && Math.hypot(e.x - x, e.y - y) <= s.range)
    .sort((a, b) => a.remaining - b.remaining || a.id - b.id)
}

function fire(g: Game, t: Tower) {
  const s = TOWERS[t.kind].levels[t.level]
  const targets = inRange(g, t, s)
  if (!targets.length) return
  const x = t.c + 0.5, y = t.r + 0.5
  const first = targets[0]
  t.cd = s.cooldown
  t.aim = Math.atan2(first.y - y, first.x - x)
  if (t.kind === 'frost') {
    for (const e of targets) {
      e.slow = e.slowT > 0 ? Math.max(e.slow, s.slow!) : s.slow!
      e.slowT = s.cooldown + 0.15
      damage(g, e, s.damage, { x, y, force: 0.2 }, true)
    }
    g.events.push({ type: 'pulse', tower: t })
  } else if (t.kind === 'arc') {
    const chain = [first]
    while (chain.length < s.chain!) {
      const last = chain[chain.length - 1]
      let next: Enemy | null = null, bd = 1.7
      for (const e of g.enemies) {
        if (chain.includes(e)) continue
        const d = Math.hypot(e.x - last.x, e.y - last.y)
        if (d < bd) { bd = d; next = e }
      }
      if (!next) break
      chain.push(next)
    }
    g.events.push({ type: 'arc', tower: t, points: chain.map(e => ({ id: e.id, x: e.x, y: e.y, flies: !!ENEMIES[e.kind].flies })) })
    chain.forEach((e, i) => damage(g, e, s.damage * Math.pow(0.82, i), { x, y, force: 0.35 }, true))
  } else {
    const mortar = t.kind === 'mortar'
    const dur = mortar ? 0.7 : Math.hypot(first.x - x, first.y - y) / 14
    g.shots.push({
      id: g.nextId++, kind: mortar ? 'mortar' : 'bolt', x0: x, y0: y, x1: first.x, y1: first.y,
      t: 0, dur: Math.max(dur, DT), damage: s.damage, splash: s.splash ?? 0, target: first.id,
    })
    g.events.push({ type: 'shot', tower: t, x: first.x, y: first.y })
  }
}

export function step(g: Game): void {
  if (g.phase === 'won' || g.phase === 'lost') return
  g.tick++
  if (g.phase === 'build') {
    g.timer -= DT
    if (g.timer <= 0) callWave(g)
    return
  }
  g.waveTime += DT
  while (g.queue.length && g.queue[0].t <= g.waveTime) {
    const q = g.queue.shift()!
    addEnemy(g, q.kind, cellX(g, q.spawn), cellY(g, q.spawn), q.spawn)
  }
  const danger = dangerMap(g)
  for (const e of [...g.enemies]) {
    if (e.slowT > 0) e.slowT -= DT
    if (move(g, e, danger)) {
      g.enemies.splice(g.enemies.indexOf(e), 1)
      g.lives = Math.max(0, g.lives - ENEMIES[e.kind].leak)
      g.events.push({ type: 'leak', enemy: e })
    }
  }
  if (g.lives <= 0) {
    g.phase = 'lost'
    g.events.push({ type: 'lost' })
    return
  }
  for (const m of g.enemies) {
    const heal = ENEMIES[m.kind].heals
    if (!heal) continue
    for (const e of g.enemies) {
      if (e !== m && Math.hypot(e.x - m.x, e.y - m.y) < 1.7) e.hp = Math.min(e.maxHp, e.hp + heal * g.island.hpMul * DT)
    }
  }
  for (const t of g.towers) {
    if (t.kind === 'wall') continue
    t.cd -= DT
    if (t.cd <= 0) fire(g, t)
  }
  for (const shot of [...g.shots]) {
    shot.t += DT
    const target = g.enemies.find(e => e.id === shot.target)
    if (shot.kind === 'bolt' && target) { shot.x1 = target.x; shot.y1 = target.y }
    if (shot.t < shot.dur) continue
    g.shots.splice(g.shots.indexOf(shot), 1)
    if (shot.kind === 'mortar') {
      g.events.push({ type: 'explode', x: shot.x1, y: shot.y1, radius: shot.splash })
      for (const e of [...g.enemies]) {
        if (!ENEMIES[e.kind].flies && Math.hypot(e.x - shot.x1, e.y - shot.y1) <= shot.splash) damage(g, e, shot.damage, { x: shot.x1, y: shot.y1, force: 1 })
      }
    } else if (target) {
      const from = { x: shot.x0, y: shot.y0, force: 0.5 }
      g.events.push({ type: 'hit', enemy: target, from })
      damage(g, target, shot.damage, from)
    }
  }
  if (!g.queue.length && !g.enemies.length) {
    const bonus = WAVE_BONUS[g.wave - 1]
    g.gold += bonus
    g.shots = []
    g.events.push({ type: 'waveEnd', wave: g.wave, bonus })
    if (g.wave >= WAVES.length) {
      g.phase = 'won'
      g.events.push({ type: 'won' })
    } else {
      g.phase = 'build'
      g.timer = BUILD_TIME
      g.noBonus = false
    }
  }
}

export function score(g: Game): number {
  const base = g.kills * 4
  // buildings count at their resale value, so selling up at the end gains nothing
  const assets = g.towers.reduce((s, t) => s + sellValue(t), g.gold)
  return g.phase === 'won' ? base + g.lives * 75 + assets * 2 + 1000 * (g.islandIndex + 1) : base
}
