/**
 * Vibration. Phones that support it buzz, and a connected gamepad rumbles.
 * Browsers cannot shake a laptop, so there the camera and the bass do the work.
 */
import type { GameEvent } from './engine/game'
import { isMuted } from './audio'

let quietUntil = 0

function buzz(pattern: number[], strength: number, gap = 0) {
  const now = performance.now()
  if (isMuted() || now < quietUntil) return
  quietUntil = now + gap
  // some browsers throw or refuse before the first tap; a missing buzz is never a problem
  try { navigator.vibrate?.(pattern) } catch { /* not allowed here */ }
  const duration = pattern.reduce((a, b) => a + b, 0)
  for (const pad of navigator.getGamepads?.() ?? []) {
    void pad?.vibrationActuator?.playEffect?.('dual-rumble', { duration, strongMagnitude: strength, weakMagnitude: Math.min(1, strength * 1.4) })?.catch(() => {})
  }
}

export function feel(ev: GameEvent) {
  switch (ev.type) {
    case 'build': buzz([0, 170, 26], 0.5); break
    case 'upgrade': buzz([14, 40, 14, 40, 22], 0.4); break
    case 'sell': buzz([10], 0.2); break
    case 'explode': buzz([24], 0.45, 140); break
    case 'death':
      if (ev.enemy.kind === 'tempest') buzz([90, 40, 60, 40, 180], 1, 500)
      else buzz([9], 0.18, 90)
      break
    case 'leak': buzz([60, 40, 70], 0.8, 300); break
    case 'waveStart': buzz([20, 60, 30], 0.35); break
    case 'won': buzz([40, 60, 40, 60, 160], 0.8); break
    case 'lost': buzz([220], 0.7); break
  }
}
