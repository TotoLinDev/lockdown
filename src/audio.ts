/** Every sound is synthesised on the spot. No audio files. */
import type { GameEvent } from './engine/game'
import { readFlag, writeFlag } from './storage'

let ctx: AudioContext | null = null
let out: GainNode | null = null
let noise: AudioBuffer | null = null
let muted = readFlag('lockdown.muted')
const last = new Map<string, number>()

export const isMuted = () => muted
export function toggleMute() {
  muted = !muted
  writeFlag('lockdown.muted', muted)
  if (out) out.gain.value = muted ? 0 : 0.35
}

/** Browsers only allow audio after a gesture. */
export function unlockAudio() {
  if (ctx) { void ctx.resume(); return }
  try {
    ctx = new AudioContext()
    out = ctx.createGain()
    out.gain.value = muted ? 0 : 0.35
    out.connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  } catch {
    ctx = null
  }
}

function tone(freq: number, end: number, dur: number, type: OscillatorType, vol: number, delay = 0) {
  if (!ctx || !out) return
  const t = ctx.currentTime + delay
  const osc = ctx.createOscillator(), gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  osc.frequency.exponentialRampToValueAtTime(Math.max(20, end), t + dur)
  gain.gain.setValueAtTime(vol, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur)
  osc.connect(gain).connect(out)
  osc.start(t)
  osc.stop(t + dur)
}

function hiss(dur: number, cutoff: number, vol: number) {
  if (!ctx || !out || !noise) return
  const t = ctx.currentTime
  const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain()
  src.buffer = noise
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(cutoff, t)
  filter.frequency.exponentialRampToValueAtTime(80, t + dur)
  gain.gain.setValueAtTime(vol, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur)
  src.connect(filter).connect(gain).connect(out)
  src.start(t)
  src.stop(t + dur)
}

/** Keep a busy battle from turning into mush. */
function every(key: string, seconds: number): boolean {
  if (!ctx) return false
  if (ctx.currentTime - (last.get(key) ?? -9) < seconds) return false
  last.set(key, ctx.currentTime)
  return true
}

export function playEvent(ev: GameEvent) {
  if (!ctx || muted) return
  switch (ev.type) {
    case 'shot':
      if (ev.tower.kind === 'mortar') { if (every('mortar', 0.12)) tone(130, 55, 0.22, 'sine', 0.5) }
      else if (every('bolt', 0.09)) tone(760, 320, 0.07, 'triangle', 0.16)
      break
    case 'arc': if (every('arc', 0.14)) { hiss(0.14, 5200, 0.22); tone(1500, 240, 0.12, 'sawtooth', 0.07) } break
    case 'pulse': if (every('pulse', 0.35)) tone(1250, 1900, 0.28, 'sine', 0.06); break
    case 'explode': if (every('boom', 0.1)) { hiss(0.45, 1400, 0.6); tone(90, 38, 0.35, 'sine', 0.5) } break
    case 'death':
      if (ev.enemy.kind === 'tempest') { hiss(1.4, 1800, 0.8); tone(220, 40, 1.2, 'sawtooth', 0.3) }
      else if (every('coin', 0.07)) tone(1180, 1760, 0.09, 'square', 0.07)
      break
    case 'build': tone(170, 80, 0.16, 'square', 0.2); hiss(0.12, 900, 0.3); break
    case 'upgrade': [523, 659, 784].forEach((f, i) => tone(f, f, 0.14, 'triangle', 0.22, i * 0.07)); break
    case 'sell': tone(880, 1320, 0.14, 'triangle', 0.2); break
    case 'leak': tone(240, 110, 0.4, 'sawtooth', 0.28); break
    case 'waveStart': tone(196, 196, 0.5, 'sawtooth', 0.16); tone(294, 294, 0.6, 'sawtooth', 0.12, 0.18); break
    case 'waveEnd': [659, 880].forEach((f, i) => tone(f, f, 0.22, 'sine', 0.2, i * 0.1)); break
    case 'won': [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.45, 'triangle', 0.3, i * 0.14)); break
    case 'lost': [392, 330, 262, 196].forEach((f, i) => tone(f, f * 0.96, 0.5, 'sawtooth', 0.18, i * 0.18)); break
  }
}
