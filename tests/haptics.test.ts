import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GameEvent } from '../src/engine/game'

const kill = { type: 'death', enemy: { kind: 'drifter' } } as unknown as GameEvent
const boss = { type: 'death', enemy: { kind: 'tempest' } } as unknown as GameEvent
const blast = { type: 'explode', x: 0, y: 0, radius: 1 } as GameEvent
const built = { type: 'build', tower: { kind: 'bolt' } } as unknown as GameEvent

let sent: number[][]
let feel: typeof import('../src/haptics').feel
let haptics: typeof import('../src/haptics')

beforeEach(async () => {
  vi.resetModules()
  vi.useFakeTimers({ toFake: ['performance', 'setTimeout', 'clearTimeout'] })
  vi.advanceTimersByTime(5000)
  sent = []
  const store = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) })
  vi.stubGlobal('navigator', { userAgent: 'Chrome', vibrate: (p: number[]) => { sent.push(p); return true } })
  haptics = await import('../src/haptics')
  feel = haptics.feel
})

describe('vibration', () => {
  it('every pulse is long enough for a phone motor to spin up', () => {
    for (const ev of [kill, blast, boss, built, { type: 'waveStart' }, { type: 'won' }, { type: 'lost' }] as GameEvent[]) {
      feel(ev)
      vi.advanceTimersByTime(3000)
    }
    expect(sent.length).toBe(7)
    // even entries are pulses, odd ones are pauses
    for (const p of sent) p.forEach((ms, i) => { if (i % 2 === 0) expect(ms).toBeGreaterThanOrEqual(35) })
  })
  it('a kill never cuts a boss rumble short', () => {
    feel(boss)
    vi.advanceTimersByTime(100)
    feel(kill)
    feel(blast)
    expect(sent.length).toBe(1)
  })
  it('a big moment cuts through small ones', () => {
    feel(kill)
    feel(boss)
    expect(sent.length).toBe(2)
  })
  it('a building buzzes when it lands, not when it is ordered', () => {
    feel(built)
    expect(sent.length).toBe(0)
    vi.advanceTimersByTime(200)
    expect(sent.length).toBe(1)
  })
  it('a flood of kills leaves gaps instead of one long drone', () => {
    for (let k = 0; k < 50; k++) { feel(kill); vi.advanceTimersByTime(20) }
    expect(sent.length).toBeLessThanOrEqual(8)
    expect(sent.length).toBeGreaterThanOrEqual(5)
  })
  it('can be switched off, and answers at once when switched on', () => {
    expect(haptics.toggleVibration()).toBe('off')
    feel(boss)
    expect(sent.flat().some(ms => ms > 0)).toBe(false)
    expect(haptics.toggleVibration()).toBe('on')
    expect(sent.at(-1)![0]).toBeGreaterThanOrEqual(150)
  })
  it('says so when the browser cannot do it', () => {
    vi.stubGlobal('navigator', { userAgent: 'iPhone Safari' })
    expect(haptics.toggleVibration()).toBe('unsupported')
    // Firefox on Android has the function but it does nothing
    vi.stubGlobal('navigator', { userAgent: 'Mozilla/5.0 (Android 14; Mobile; rv:128.0) Firefox/128.0', vibrate: () => true })
    expect(haptics.toggleVibration()).toBe('unsupported')
  })
})
