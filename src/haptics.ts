/**
 * Vibration. Phones buzz where the browser allows it, and a connected gamepad
 * rumbles. Browsers cannot shake a laptop: there the camera and the bass do the work.
 *
 * Phone motors need a few dozen milliseconds to get going, and a new vibration
 * always replaces the running one. So no pulse is short, and small events wait
 * for big ones to finish.
 */
import type { GameEvent } from './engine/game'
import { readFlag, writeFlag } from './storage'

const OFF = 'lockdown.still'
let off = readFlag(OFF)
let busyUntil = 0
let running = 0

/** Firefox for Android kept the function for years after it stopped doing anything. */
const supported = () => typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function' && !/firefox/i.test(navigator.userAgent)

export const isStill = () => off

/** `rank`: a running vibration only gives way to a higher one. `rest`: quiet time afterwards. */
function buzz(pattern: number[], rank: number, rest = 0) {
  const now = performance.now()
  if (off || (now < busyUntil && rank <= running)) return
  const length = pattern.reduce((a, b) => a + b, 0)
  busyUntil = now + length + rest
  running = rank
  if (supported()) try { navigator.vibrate(pattern) } catch { /* not allowed on this page */ }
  if (typeof navigator === 'undefined') return
  const power = Math.min(1, 0.25 + rank * 0.2)
  for (const pad of navigator.getGamepads?.() ?? []) {
    void pad?.vibrationActuator?.playEffect?.('dual-rumble', { duration: length, strongMagnitude: power, weakMagnitude: Math.min(1, power * 1.3) })?.catch(() => {})
  }
}

/** Off, or on with a long buzz as proof. */
export function toggleVibration(): 'on' | 'off' | 'unsupported' {
  if (!supported()) return 'unsupported'
  off = !off
  writeFlag(OFF, off)
  busyUntil = 0
  if (off) navigator.vibrate(0)
  else buzz([220], 5)
  return off ? 'off' : 'on'
}

/** A finger on a button. */
export const tap = () => buzz([35], 0, 60)

export function feel(ev: GameEvent) {
  switch (ev.type) {
    // the tower takes a moment to fall
    case 'build': setTimeout(() => buzz([70], 2), 160); break
    case 'upgrade': buzz([40, 45, 40, 45, 80], 2); break
    case 'sell': buzz([40], 1); break
    case 'explode': buzz([65], 2, 90); break
    case 'death':
      if (ev.enemy.kind === 'tempest') buzz([200, 60, 120, 60, 320], 5)
      else buzz([38], 1, 110)
      break
    case 'leak': buzz([110, 50, 140], 4); break
    case 'waveStart': buzz([70, 70, 110], 3); break
    case 'waveEnd': buzz([50, 60, 90], 3); break
    case 'won': buzz([80, 70, 80, 70, 80, 70, 300], 5); break
    case 'lost': buzz([400], 5); break
  }
}
