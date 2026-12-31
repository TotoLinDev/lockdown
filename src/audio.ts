/**
 * Every sound is synthesized on the spot. No audio files.
 *
 * Built to be soothing: kills play a scale that climbs with a streak, and all
 * pitched sounds share one key with the background chords, so a busy battle
 * turns into music instead of noise.
 */
import type { Biome } from './engine/data'
import type { GameEvent } from './engine/game'
import { readFlag, writeFlag } from './storage'

const LEVEL = 0.62
let ctx: BaseAudioContext | null = null
let out: GainNode | null = null
let bus: AudioNode | null = null
let echo: AudioNode | null = null
let music: GainNode | null = null
let noise: AudioBuffer | null = null
let muted = readFlag('skydetour.muted')
const last = new Map<string, number>()

/** Root note, chord progression in semitones, and how open the air sounds. */
const KEYS: Record<Biome, { root: number; chords: number[][]; wind: number; air: number }> = {
  dawn: { root: 146.83, chords: [[0, 7, 14, 16], [-3, 4, 12, 19], [5, 12, 16, 21], [-5, 7, 14, 19]], wind: 520, air: 0.05 },
  amber: { root: 130.81, chords: [[0, 7, 14, 16], [-5, 7, 11, 16], [-3, 4, 12, 16], [5, 9, 12, 19]], wind: 380, air: 0.075 },
  storm: { root: 110, chords: [[0, 7, 12, 15], [-4, 8, 12, 15], [3, 10, 15, 19], [-2, 7, 10, 14]], wind: 1900, air: 0.085 },
}
/** Five notes that sit well over every chord of their key. */
const SCALE: Record<Biome, number[]> = { dawn: [0, 2, 4, 7, 9], amber: [0, 2, 4, 7, 9], storm: [0, 3, 5, 7, 10] }
let biome: Biome = 'dawn'

const note = (step: number, octave = 0) => {
  const s = SCALE[biome], n = s.length
  return KEYS[biome].root * 2 ** ((s[((step % n) + n) % n] + 12 * Math.floor(step / n)) / 12 + octave)
}

export const isMuted = () => muted
export function toggleMute() {
  muted = !muted
  writeFlag('skydetour.muted', muted)
  if (out && ctx) out.gain.setTargetAtTime(muted ? 0 : LEVEL, ctx.currentTime, 0.02)
}

/** Nobody wants music from a tab they have left. */
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
  if (ctx instanceof AudioContext) void (document.hidden ? ctx.suspend() : ctx.resume())
})

/** Browsers only allow audio after a gesture. */
export function unlockAudio() {
  if (ctx) { if (ctx instanceof AudioContext && ctx.state === 'suspended') void ctx.resume(); return }
  try { connect(new AudioContext()) } catch { ctx = null }
}

/** Sets up the mixing desk: everything runs through a limiter, some of it through a hall. */
export function connect(context: BaseAudioContext) {
  ctx = context
  last.clear()
  pad = null
  out = ctx.createGain()
  out.gain.value = muted ? 0 : LEVEL
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -14
  limiter.knee.value = 10
  limiter.ratio.value = 9
  limiter.attack.value = 0.003
  limiter.release.value = 0.18
  limiter.connect(out).connect(ctx.destination)
  // effects sit well in front of the music
  const front = ctx.createGain()
  front.gain.value = 1.9
  front.connect(limiter)
  bus = front

  const rate = ctx.sampleRate
  noise = ctx.createBuffer(1, rate * 2, rate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  // a hall made of fading noise that loses its brightness as it dies away
  const hall = ctx.createConvolver(), tail = ctx.createBuffer(2, Math.floor(rate * 2.6), rate)
  for (let c = 0; c < 2; c++) {
    const d = tail.getChannelData(c)
    let soft = 0
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length
      soft += (Math.random() * 2 - 1 - soft) * (0.55 - 0.47 * t)
      d[i] = soft * (1 - t) ** 3.2 * Math.min(1, i / (rate * 0.012))
    }
  }
  hall.buffer = tail
  const wet = ctx.createGain()
  wet.gain.value = 1.3
  hall.connect(wet).connect(limiter)
  echo = hall
  music = ctx.createGain()
  music.gain.value = 0.38
  music.connect(limiter)
}

const now = () => ctx!.currentTime

/** Where a voice goes: straight to the desk, panned, with a share sent to the hall. */
function place(node: AudioNode, pan: number, hall: number) {
  const p = ctx!.createStereoPanner()
  p.pan.value = pan * 0.65
  node.connect(p)
  p.connect(bus!)
  if (hall > 0) {
    const send = ctx!.createGain()
    send.gain.value = hall
    p.connect(send).connect(echo!)
  }
}

interface Voice { dur: number; vol: number; at?: number; type?: OscillatorType; to?: number; attack?: number; pan?: number; hall?: number }

function tone(freq: number, v: Voice) {
  const t = now() + (v.at ?? 0), osc = ctx!.createOscillator(), gain = ctx!.createGain(), attack = v.attack ?? 0.003
  osc.type = v.type ?? 'sine'
  osc.frequency.setValueAtTime(freq, t)
  if (v.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, v.to), t + v.dur * 0.8)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(v.vol, t + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + v.dur)
  osc.connect(gain)
  place(gain, v.pan ?? 0, v.hall ?? 0)
  osc.start(t)
  osc.stop(t + attack + v.dur + 0.02)
}

function hiss(kind: BiquadFilterType, freq: number, v: Voice & { q?: number }) {
  const t = now() + (v.at ?? 0), src = ctx!.createBufferSource(), filter = ctx!.createBiquadFilter(), gain = ctx!.createGain(), attack = v.attack ?? 0.002
  src.buffer = noise
  filter.type = kind
  filter.Q.value = v.q ?? 0.8
  filter.frequency.setValueAtTime(freq, t)
  if (v.to) filter.frequency.exponentialRampToValueAtTime(v.to, t + v.dur)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(v.vol, t + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + v.dur)
  src.connect(filter).connect(gain)
  place(gain, v.pan ?? 0, v.hall ?? 0)
  src.start(t, Math.random() * 1.2)
  src.stop(t + attack + v.dur + 0.02)
}

/** A wooden bar with a soft mallet: the voice of the whole game. */
function mallet(freq: number, vol: number, pan = 0, at = 0, ring = 0.5) {
  tone(freq, { dur: ring, vol, at, pan, hall: 0.4 })
  tone(freq * 3.93, { dur: ring * 0.22, vol: vol * 0.3, at, pan, hall: 0.25 })
  tone(Math.min(freq * 9.1, 17000), { dur: 0.03, vol: vol * 0.12, at, pan })
}
/** Glass: a few partials that do not quite agree. */
function glass(freq: number, vol: number, pan = 0, at = 0) {
  for (const [k, v, d] of [[1, 1, 1.1], [2.76, 0.42, 0.7], [5.4, 0.18, 0.4]]) tone(freq * k, { dur: d, vol: vol * v, at, pan, hall: 0.7 })
}
/** Weight hitting the ground; felt as much as heard. */
function thud(vol: number, pan = 0, at = 0, deep = 46) {
  tone(deep * 3, { to: deep, dur: 0.26, vol, at, pan })
  hiss('lowpass', 620, { to: 90, dur: 0.2, vol: vol * 0.7, at, pan, hall: 0.12 })
}

/** Keep a busy battle from turning into mush. */
function every(key: string, seconds: number): boolean {
  if (now() - (last.get(key) ?? -9) < seconds) return false
  last.set(key, now())
  return true
}

let streak = 0, lastKill = -9
const vary = (spread: number) => 1 + (Math.random() - 0.5) * spread

export function playEvent(ev: GameEvent, pan = 0) {
  if (!ctx || muted) return
  switch (ev.type) {
    case 'shot':
      if (ev.tower.kind === 'mortar') {
        if (!every('mortar', 0.12)) break
        tone(165 * vary(0.1), { to: 48, dur: 0.28, vol: 0.5, pan })
        hiss('lowpass', 1500, { to: 200, dur: 0.18, vol: 0.32, pan, hall: 0.2 })
      } else if (every('bolt', 0.07)) {
        // the string, then the wood
        hiss('bandpass', 1500 * vary(0.2), { dur: 0.045, vol: 0.3, q: 2.5, pan })
        tone(230 * vary(0.12), { to: 130, dur: 0.075, vol: 0.2, type: 'triangle', pan })
      }
      break
    case 'hit': if (every('hit', 0.06)) hiss('bandpass', 2600 * vary(0.3), { dur: 0.03, vol: 0.2, q: 3, pan }); break
    case 'arc':
      if (!every('arc', 0.13)) break
      for (let k = 0; k < 4; k++) hiss('highpass', 3600, { at: k * 0.022 + Math.random() * 0.01, dur: 0.022, vol: 0.2, pan, hall: 0.25 })
      tone(note(5, 2) * vary(0.02), { dur: 0.16, vol: 0.05, type: 'triangle', pan, hall: 0.4 })
      break
    case 'pulse': if (every('pulse', 0.4)) glass(note(7 + Math.floor(Math.random() * 3), 1), 0.05, pan); break
    case 'explode':
      if (!every('boom', 0.08)) break
      tone(96 * vary(0.12), { to: 31, dur: 0.7, vol: 0.85, pan })
      hiss('lowpass', 1300, { to: 70, dur: 0.7, vol: 0.55, pan, hall: 0.35 })
      // earth raining back down
      for (let k = 0; k < 5; k++) hiss('bandpass', 1400 + Math.random() * 2200, { at: 0.16 + Math.random() * 0.4, dur: 0.02, vol: 0.05, q: 4, pan, hall: 0.3 })
      break
    case 'death': {
      if (ev.enemy.kind === 'tempest') {
        tone(82, { to: 24, dur: 1.7, vol: 0.85, pan })
        hiss('lowpass', 2400, { to: 60, dur: 1.9, vol: 0.55, pan, hall: 0.8 })
        for (let k = 0; k < 9; k++) mallet(note(k * 2, 1), 0.13, pan * (1 - k / 9), 0.18 + k * 0.075, 1.1)
        for (let k = 0; k < 14; k++) hiss('bandpass', 900 + Math.random() * 2600, { at: 0.25 + Math.random() * 1.1, dur: 0.03, vol: 0.09, q: 4, pan, hall: 0.4 })
        break
      }
      if (!every('kill', 0.055)) break
      // quick kills climb the scale; long streaks wander up and down it like a tune
      streak = now() - lastKill < 1.2 ? streak + 1 : 0
      lastKill = now()
      const step = streak < 11 ? streak : 11 - Math.abs(8 - (streak - 11) % 16) + (streak % 3 ? 0 : 2)
      tone(260 * vary(0.15), { to: 900, dur: 0.055, vol: 0.22, pan }) // pop
      hiss('bandpass', 1900 * vary(0.3), { at: 0.01, dur: 0.05, vol: 0.12, q: 1.5, pan, hall: 0.15 }) // crumble
      mallet(note(step, 1), 0.27, pan, 0.012, 0.7)
      break
    }
    case 'build':
      hiss('bandpass', 500, { to: 1100, dur: 0.15, vol: 0.05, attack: 0.08, pan })
      thud(ev.tower.kind === 'wall' ? 0.6 : 0.72, pan, 0.17)
      for (const at of [0.2, 0.25, 0.33]) hiss('bandpass', 1500 + Math.random() * 1300, { at, dur: 0.03, vol: 0.13, q: 5, pan, hall: 0.2 })
      mallet(note(0, 1), 0.09, pan, 0.18)
      break
    case 'upgrade':
      thud(0.35, pan)
      ;[0, 2, 4, 5, 7].forEach((n, i) => mallet(note(n + ev.tower.level, 1), 0.15, pan, 0.03 + i * 0.065, 0.8))
      hiss('highpass', 5200, { at: 0.05, dur: 0.55, vol: 0.05, attack: 0.2, pan, hall: 0.5 })
      break
    case 'sell': for (let k = 0; k < 6; k++) tone(2100 + Math.random() * 1500, { at: k * 0.045, dur: 0.09, vol: 0.13, pan, hall: 0.3 }); break
    case 'leak':
      thud(0.8, pan, 0, 38)
      tone(note(0) * 1.06, { to: note(0) * 0.94, dur: 0.7, vol: 0.16, type: 'triangle', pan, hall: 0.6 })
      tone(note(0), { dur: 0.7, vol: 0.16, type: 'triangle', pan, hall: 0.6 })
      break
    case 'waveStart':
      thud(0.5)
      thud(0.4, 0, 0.26)
      for (const [n, at] of [[0, 0], [3, 0.12]]) for (const d of [0.996, 1.004]) tone(note(n) * d, { at, dur: 1.3, vol: 0.07, type: 'triangle', attack: 0.16, hall: 0.7 })
      break
    case 'waveEnd':
      hiss('lowpass', 300, { to: 2600, dur: 1.1, vol: 0.12, attack: 0.5, hall: 0.6 })
      ;[0, 2, 4, 7, 9].forEach((n, i) => mallet(note(n, 1), 0.15, (i - 2) * 0.25, 0.1 + i * 0.075, 1.3))
      tone(note(0, -1), { dur: 1.4, vol: 0.28, attack: 0.03 })
      break
    case 'won':
      for (let k = 0; k < 14; k++) mallet(note(k, 1), 0.15, Math.sin(k) * 0.6, k * 0.085, 1.5)
      ;[0, 2, 4, 7].forEach(n => tone(note(n), { at: 1.2, dur: 2.6, vol: 0.09, type: 'triangle', attack: 0.3, hall: 0.8 }))
      break
    case 'lost': [7, 5, 4, 2, 0].forEach((n, i) => mallet(note(n), 0.18, 0, i * 0.24, 1.6)); thud(0.6, 0, 1); break
  }
}

/** A coin dropping into the purse. */
let pour = 0
export function coinSound() {
  if (!ctx || muted) return
  // a stream of coins rings higher and higher
  const since = now() - (last.get('coin') ?? -9)
  if (!every('coin', 0.04)) return
  pour = since < 0.25 ? Math.min(6, pour + 0.34) : 0
  tone(note(9 + Math.floor(pour) + Math.floor(Math.random() * 2), 1) * vary(0.004), { dur: 0.09, vol: 0.075, pan: -0.8, hall: 0.2 })
  hiss('highpass', 7000, { dur: 0.015, vol: 0.03, pan: -0.8 })
}

/* ---------- the air: slow chords, wind, a stray note now and then ---------- */

interface Pad { biome: Biome; voices: OscillatorNode[]; chord: number; next: number; bell: number; gain: GainNode; stop: (at: number) => void }
let pad: Pad | null = null

/** Called every frame; keeps the background music breathing. */
export function breathe(where: Biome) {
  if (!ctx || !music) return
  biome = where
  const t = now(), key = KEYS[where]
  if (pad && pad.biome !== where) {
    const old = pad
    // it may still be fading in
    const level = old.gain.gain.value
    old.gain.gain.cancelScheduledValues(t)
    old.gain.gain.setValueAtTime(level, t)
    old.gain.gain.setTargetAtTime(0, t, 0.5)
    old.stop(t + 3)
    pad = null
  }
  if (!pad) {
    const gain = ctx.createGain(), warm = ctx.createBiquadFilter()
    warm.type = 'lowpass'
    warm.frequency.value = where === 'storm' ? 520 : 760
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(1, t + 4)
    warm.connect(gain).connect(music)
    const send = ctx.createGain()
    send.gain.value = 0.5
    gain.connect(send).connect(echo!)
    const voices = key.chords[0].flatMap(n => [0.997, 1.003].map(detune => {
      const osc = ctx!.createOscillator(), level = ctx!.createGain()
      osc.type = 'triangle'
      osc.frequency.value = key.root * 2 ** (n / 12) * detune
      level.gain.value = 0.02
      osc.connect(level).connect(warm)
      osc.start(t)
      return osc
    }))
    // wind on the meadow and the ridge, rain in the forest
    const wind = ctx.createBufferSource(), band = ctx.createBiquadFilter(), force = ctx.createGain(), sway = ctx.createOscillator(), depth = ctx.createGain()
    wind.buffer = noise
    wind.loop = true
    band.type = 'bandpass'
    band.frequency.value = key.wind
    band.Q.value = where === 'storm' ? 0.35 : 0.7
    force.gain.value = key.air
    sway.frequency.value = 0.11
    depth.gain.value = key.air * 0.5
    sway.connect(depth).connect(force.gain)
    wind.connect(band).connect(force).connect(gain)
    wind.start(t)
    sway.start(t)
    pad = { biome: where, voices, chord: 0, next: t + 9, bell: t + 5, gain, stop: at => { for (const v of [...voices, wind, sway]) v.stop(at) } }
  }
  if (t > pad.next) {
    pad.chord = (pad.chord + 1) % key.chords.length
    pad.next = t + 9
    pad.voices.forEach((osc, i) => {
      const n = key.chords[pad!.chord][i >> 1]
      osc.frequency.setTargetAtTime(key.root * 2 ** (n / 12) * (i % 2 ? 1.003 : 0.997), t, 0.7)
    })
  }
  if (t > pad.bell) {
    pad.bell = t + 2.5 + Math.random() * 5
    if (!muted) mallet(note(Math.floor(Math.random() * 8), 1), 0.035, Math.random() * 1.6 - 0.8, 0, 1.8)
  }
}
