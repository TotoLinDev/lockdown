/** Trades sharpness for smoothness, but only where that helps. */
const FRAMES = 45
const LOWEST = 0.7

export class Pacer {
  ratio: number
  private times: number[] = []
  private skip = 0
  private clock = 0
  private loweredAt = -Infinity
  /** the state before the current try, and how many steps it has taken */
  private from = { ratio: 0, ms: 0, steps: 0 }
  /** lowering did not help here: the screen or the processor sets the pace */
  private pointless = false

  constructor(private readonly best: number) { this.ratio = best }

  /** Feed the time since the last frame. True when `ratio` has changed. */
  frame(ms: number): boolean {
    this.clock += ms
    if (ms > 1000) return false // the tab was away
    if (this.skip > 0) { this.skip--; return false }
    if (this.times.push(ms) < FRAMES) return false
    // the middle value, so that a single hiccup counts for nothing
    const typical = this.times.sort((a, b) => a - b)[FRAMES >> 1]
    this.times = []

    if (this.from.steps) {
      const helped = typical < this.from.ms * 0.9
      // two steps, because a screen only shows whole frames and one may not reach the next
      if (!helped && (this.from.steps >= 2 || this.ratio <= LOWEST)) {
        this.pointless = true
        return this.set(this.from.ratio, 0)
      }
      if (helped) this.from.steps = 0
    }
    if (typical <= 24 || this.pointless || this.ratio <= LOWEST) return false
    if (!this.from.steps) this.from = { ratio: this.ratio, ms: typical, steps: 0 }
    this.loweredAt = this.clock
    return this.set(Math.max(LOWEST, this.ratio * 0.8), this.from.steps + 1)
  }

  /** A slow spell may have passed; long after it, look sharp again. */
  newBattle(): boolean {
    this.pointless = false
    if (this.ratio === this.best || this.clock - this.loweredAt < 300_000) return false
    return this.set(this.best, 0)
  }

  private set(ratio: number, steps: number): boolean {
    this.ratio = ratio
    this.from.steps = steps
    this.skip = 8 // resizing itself costs a few frames
    return true
  }
}
