import { describe, it, expect } from 'vitest'
import { DT, ENEMIES, ISLANDS, LIVES, WAVES } from '../src/engine/data'
import { build, callWave, canBuild, createGame, dangerMap, routeFrom, sell, step, upgrade, earlyBonus, score, type Game } from '../src/engine/game'
import { command } from '../src/engine/commander'
import { loadRanks } from '../src/storage'
import { LESSONS } from '../src/tutorial'

/** Play a whole battle headless. */
function play(g: Game, ai: boolean): Game {
  for (let i = 0; i < 20 * 60 / DT && (g.phase === 'build' || g.phase === 'wave'); i++) {
    if (ai && i % 20 === 0) command(g)
    step(g)
    g.events.length = 0
  }
  return g
}

const cell = (g: Game, i: number) => ({ c: i % g.w, r: Math.floor(i / g.w) })

describe('islands', () => {
  for (const [i, island] of ISLANDS.entries()) {
    it(`${island.name}: every rift has a road to the beacon`, () => {
      const g = createGame(i)
      expect(g.core).toBeGreaterThanOrEqual(0)
      expect(g.spawns.length).toBeGreaterThan(0)
      for (const s of g.spawns) expect(routeFrom(g, s).at(-1)).toBe(g.core)
    })
  }
})

describe('building', () => {
  it('refuses to seal the road', () => {
    const g = createGame(0)
    g.gold = 9999
    let refused = false
    for (let r = 0; r < g.h; r++) refused = build(g, 'wall', 2, r) === 'The road must stay open' || refused
    expect(refused).toBe(true)
    for (const s of g.spawns) expect(routeFrom(g, s).at(-1)).toBe(g.core)
  })
  it('refuses rocks, sky, the rift and the beacon', () => {
    const g = createGame(0)
    for (const i of [g.core, ...g.spawns, g.tiles.indexOf(2), g.tiles.indexOf(0)]) {
      expect(canBuild(g, 'wall', cell(g, i).c, cell(g, i).r)).toBe('Cannot build here')
    }
  })
  it('a wall in the road changes the road before it is built and after', () => {
    const g = createGame(0)
    const road = routeFrom(g, g.spawns[0])
    const mid = cell(g, road[Math.floor(road.length / 2)])
    const preview = routeFrom(g, g.spawns[0], { kind: 'wall', ...mid })
    expect(build(g, 'wall', mid.c, mid.r)).toBeNull()
    expect(routeFrom(g, g.spawns[0])).toEqual(preview)
    expect(preview).not.toEqual(road)
  })
  it('walkers steer away from towers', () => {
    const g = createGame(0)
    const before = routeFrom(g, g.spawns[0])
    build(g, 'bolt', 6, 4)
    build(g, 'bolt', 7, 3)
    expect(routeFrom(g, g.spawns[0])).not.toEqual(before)
  })
  it('gold moves on build, upgrade and sell', () => {
    const g = createGame(0)
    const start = g.gold
    build(g, 'bolt', 6, 4)
    upgrade(g, g.towers[0])
    expect(g.gold).toBe(start - 80)
    sell(g, g.towers[0])
    expect(g.gold).toBe(start)
  })
  it('after a wave has started a sale only returns part', () => {
    const g = createGame(0)
    build(g, 'bolt', 6, 4)
    const after = g.gold
    callWave(g)
    sell(g, g.towers[0])
    expect(g.gold).toBe(after + 28)
  })
})

describe('battle', () => {
  it('is deterministic', () => {
    const a = play(createGame(0), true), b = play(createGame(0), true)
    expect([a.tick, a.lives, a.gold, a.kills]).toEqual([b.tick, b.lives, b.gold, b.kills])
  })
  for (const [i, island] of ISLANDS.entries()) {
    it(`${island.name}: doing nothing loses`, () => {
      expect(play(createGame(i), false).phase).toBe('lost')
    })
    it(`${island.name}: the commander can hold all ${WAVES.length} waves`, () => {
      const g = play(createGame(i), true)
      expect({ phase: g.phase, wave: g.wave, lives: g.lives > 0 }).toEqual({ phase: 'won', wave: WAVES.length, lives: true })
    })
  }
  for (const [i, island] of ISLANDS.entries()) {
    it(`${island.name}: fits into three minutes, and holds however fast the commander thinks`, () => {
      for (const pace of [18, 20, 21, 22, 24]) {
        const g = createGame(i)
        // nobody calls a wave early here, so this is the long way round
        while (g.phase === 'build' || g.phase === 'wave') {
          if (g.tick % pace === 0) command(g)
          step(g)
          g.events.length = 0
        }
        expect({ pace, phase: g.phase }).toEqual({ pace, phase: 'won' })
        expect(g.tick * DT).toBeLessThan(175)
      }
    })
  }
  it('fills the road: slow crowds that fall in heaps', () => {
    const g = createGame(0)
    let crowd = 0, heap = 0
    for (let i = 0; i < 20 * 60 / DT && (g.phase === 'build' || g.phase === 'wave'); i++) {
      if (i % 20 === 0) command(g)
      step(g)
      crowd = Math.max(crowd, g.enemies.length)
      heap = Math.max(heap, g.events.filter(e => e.type === 'death').length)
      g.events.length = 0
    }
    expect(crowd).toBeGreaterThanOrEqual(60)
    expect(heap).toBeGreaterThanOrEqual(4)
    // nobody rushes from the rift to the beacon
    expect(routeFrom(createGame(0), g.spawns[0]).length / ENEMIES.drifter.speed).toBeGreaterThan(17)
  })
  for (const [i, island] of ISLANDS.entries()) {
    it(`${island.name}: the commander fights along the whole way, not at the gate`, () => {
      const g = createGame(i), rift = Math.min(...g.spawns.map(s => s % g.w)), core = g.core % g.w
      const along = (x: number) => (x - rift) / (core - rift)
      const falls: number[] = [], firstHit = new Map<number, number>(), endured: number[] = []
      let opening: number[] = []
      for (let k = 0; k < 20 * 60 / DT && (g.phase === 'build' || g.phase === 'wave'); k++) {
        if (k % 20 === 0) command(g)
        step(g)
        for (const e of g.enemies) if (e.hp < e.maxHp && !firstHit.has(e.id)) firstHit.set(e.id, g.tick)
        for (const e of g.events) {
          if (e.type === 'death') {
            falls.push(along(e.enemy.x - 0.5))
            if (g.wave === WAVES.length && e.enemy.kind !== 'mote') endured.push((g.tick - (firstHit.get(e.enemy.id) ?? g.tick)) * DT)
          }
          if (e.type === 'waveStart' && e.wave === 1) opening = g.towers.filter(t => t.kind !== 'wall').map(t => along(t.c))
        }
        g.events.length = 0
      }
      // from the first wave on there are towers in the front, the middle and at the gate
      expect([opening.some(a => a < 0.54), opening.some(a => a >= 0.54 && a < 0.74), opening.some(a => a >= 0.74)]).toEqual([true, true, true])
      // creatures push deep: they do not all drop at the first tower, nor all reach the gate
      const share = (from: number, to: number) => falls.filter(a => a >= from && a < to).length / falls.length
      expect(share(0, 0.4)).toBeLessThan(0.6)
      expect(share(0.4, 0.8)).toBeGreaterThan(0.4)
      expect(share(0.8, 2)).toBeLessThan(0.2)
      // and late ones take a beating before they fall
      expect(endured.sort((a, b) => a - b)[endured.length >> 1]).toBeGreaterThan(2)
      expect(g.towers.filter(t => t.kind !== 'wall').length).toBeGreaterThanOrEqual(20)
    })
  }
  it('a blow says where it came from, so bodies fly the right way', () => {
    const g = createGame(0)
    build(g, 'mortar', 6, 4)
    callWave(g)
    const blows: { x: number; y: number; force: number }[] = []
    while (g.phase === 'wave' && blows.length < 3) {
      step(g)
      for (const e of g.events) if (e.type === 'death') blows.push(e.from)
      g.events.length = 0
    }
    expect(blows.length).toBeGreaterThan(0)
    for (const b of blows) expect([b.force, Number.isFinite(b.x + b.y)]).toEqual([1, true])
  })
  it('flyers ignore walls', () => {
    const g = createGame(0)
    g.wave = 1
    callWave(g)
    for (let i = 0; i < 12 / DT; i++) step(g)
    const ray = g.enemies.find(e => ENEMIES[e.kind].flies)!
    expect(ray).toBeDefined()
    expect(Math.abs(ray.y - 5.5)).toBeLessThan(0.01)
  })
})

describe('booth fair play', () => {
  it('walls cannot be sold while a wave is running', () => {
    const g = createGame(0)
    expect(build(g, 'wall', 6, 2)).toBeNull()
    callWave(g)
    const gold = g.gold
    expect(sell(g, g.towers[0])).toBe('Walls are locked during a wave')
    expect([g.towers.length, g.gold]).toEqual([1, gold])
  })

  it('pausing during the build phase forfeits that early bonus only', () => {
    const g = createGame(0)
    g.wave = 1
    expect(earlyBonus(g)).toBeGreaterThan(0)
    g.noBonus = true
    expect(earlyBonus(g)).toBe(0)
    callWave(g)
    for (const t of g.queue.splice(0)) void t
    step(g)
    expect([g.phase, g.noBonus, earlyBonus(g) > 0]).toEqual(['build', false, true])
  })

  it('selling everything before the end does not raise the score', () => {
    const g = createGame(0)
    build(g, 'bolt', 6, 4)
    callWave(g)
    g.phase = 'won'
    const kept = score(g)
    g.phase = 'wave'
    sell(g, g.towers[0])
    g.phase = 'won'
    expect(score(g)).toBe(kept)
  })
})

describe('leaderboard storage', () => {
  const withStorage = (getItem: () => string | null) => {
    Object.assign(globalThis, { localStorage: { getItem, setItem: () => {} } })
    return loadRanks()
  }
  it('treats a corrupt value as an empty board so it can be overwritten', () => {
    expect(withStorage(() => '{oops')).toEqual({ list: [], err: false })
  })
  it('reports storage that cannot be read', () => {
    expect(withStorage(() => { throw new Error('blocked') })).toEqual({ list: [], err: true })
  })
})

describe('first lesson', () => {
  const fireOnRoads = (g: Game) => {
    const danger = dangerMap(g)
    return g.spawns.flatMap(s => routeFrom(g, s)).reduce((sum, i) => sum + danger[i], 0)
  }
  for (const [island, { name }] of ISLANDS.entries()) {
    const { tower, wall } = LESSONS[island]
    it(`${name}: the road dodges the tower, the wall brings it back`, () => {
      const g = createGame(island)
      const roads = () => g.spawns.map(s => routeFrom(g, s))
      const first = roads()
      expect(build(g, 'bolt', tower.c, tower.r)).toBeNull()
      const dodged = roads(), fire = fireOnRoads(g)
      expect(dodged).not.toEqual(first)
      expect(dodged.flat()).toContain(wall.r * g.w + wall.c)
      expect(build(g, 'wall', wall.c, wall.r)).toBeNull()
      expect(fireOnRoads(g)).toBeGreaterThan(fire * 1.5)
    })
    it(`${name}: what it teaches holds the first wave`, () => {
      const g = createGame(island)
      build(g, 'bolt', tower.c, tower.r)
      build(g, 'wall', wall.c, wall.r)
      callWave(g)
      // the lesson then shows the AI, which plays until the student takes over: 2 seconds here
      let watching = 2 / DT
      while (g.phase === 'wave') {
        step(g)
        if (g.kills >= 2 && g.towers[0].level === 0) {
          expect(g.lives).toBe(LIVES)
          expect(upgrade(g, g.towers[0])).toBeNull()
        }
        if (g.towers[0].level > 0 && watching-- > 0 && watching % 21 === 0) command(g)
      }
      expect(g.phase).toBe('build')
      // nothing more is built after that
      expect(g.lives).toBeGreaterThanOrEqual(LIVES - 4)
    })
  }
})
