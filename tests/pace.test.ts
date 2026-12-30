import { describe, expect, it } from 'vitest'
import { Pacer } from '../src/view/pace'

/** Runs a machine whose frame time depends on the resolution; returns the ratio it settles on. */
function run(pacer: Pacer, frameTime: (ratio: number) => number, seconds: number): number {
  let t = 0
  while (t < seconds * 1000) {
    const ms = frameTime(pacer.ratio)
    pacer.frame(ms)
    t += ms
  }
  return pacer.ratio
}
/** screens only show whole frames */
const at60 = (ms: number) => Math.ceil(ms / 16.67) * 16.67

describe('automatic resolution', () => {
  it('stays sharp on a fast machine', () => {
    expect(run(new Pacer(1.6), () => 16.7, 60)).toBe(1.6)
  })
  it('gives way on a slow graphics chip until the game is smooth', () => {
    const cost = (r: number) => 14 * r * r
    const r = run(new Pacer(1.6), q => at60(cost(q)), 30)
    expect(at60(cost(r))).toBeLessThan(20)
    expect(r).toBeGreaterThanOrEqual(0.7)
  })
  it('stays sharp when the screen itself is limited to 30 pictures a second', () => {
    expect(run(new Pacer(1.6), () => 33.3, 60)).toBe(1.6)
  })
  it('ignores a short hiccup and the tab being away', () => {
    const p = new Pacer(1.6)
    run(p, () => 16.7, 5)
    p.frame(8000)
    for (let i = 0; i < 6; i++) p.frame(90)
    expect(run(p, () => 16.7, 10)).toBe(1.6)
  })
  it('tries full sharpness again long after a busy spell', () => {
    const p = new Pacer(1.6)
    const busy = run(p, q => 30 * q * q / 1.6, 30)
    expect(busy).toBeLessThan(1.6)
    p.newBattle()
    expect(p.ratio).toBe(busy)
    run(p, () => 16.7, 400)
    p.newBattle()
    expect(p.ratio).toBe(1.6)
  })
})
