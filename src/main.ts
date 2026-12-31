/** Screens, input and the main loop. */
import { DT, ENEMIES, ISLANDS, TOWERS, WAVES, type EnemyKind, type TowerKind } from './engine/data'
import {
  build, callWave, createGame, earlyBonus, score, sell, sellValue, step, upgrade, upgradeCost,
  type Game, type GameEvent, type Tower,
} from './engine/game'
import { command } from './engine/commander'
import { View, type Cell } from './view/view'
import { breathe, coinSound, isMuted, playEvent, toggleMute, unlockAudio } from './audio'
import { loadRanks, ranksToKeep, readFlag, saveRanks, todayRanks, topRanks, writeFlag, type RankEntry } from './storage'
import { feel, isStill, tap, toggleVibration } from './haptics'
import { lessonFor, type Act, type Target } from './tutorial'

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const KINDS: TowerKind[] = ['bolt', 'mortar', 'arc', 'frost', 'wall']
const ENEMY_COLOR: Record<EnemyKind, string> = {
  drifter: '#9a6fd0', skitter: '#ff5c95', bulwark: '#a9a3c6', splitter: '#ff9ccf',
  mote: '#ffc1e0', gale: '#6f9be8', mender: '#5dffa0', tempest: '#ffc65c',
}
const ICONS: Record<TowerKind, string> = {
  bolt: '<path style="fill:#9f7bff" d="M3 11h13l-3-4 9 5-9 5 3-4H3Z"/><path style="fill:#ffc65c" d="M9 4q5 8 0 16h2q6-8 0-16Z"/>',
  mortar: '<path style="fill:#ffa050" d="m8 14 7-10 5 3-6 10Z"/><circle style="fill:#8d85b5" cx="10" cy="17" r="5"/>',
  arc: '<path style="fill:#b79dff" d="M13 2 5 13h6l-1 9 9-13h-6Z"/>',
  frost: '<path style="fill:#4ff0ff" d="m12 2 4 7-4 13-4-13Z"/><path style="fill:#a6f8ff" d="m4 10 3 3-1 7-3-7Zm16 0-3 3 1 7 3-7Z"/>',
  wall: '<path style="fill:#b5adcf" d="M3 8h4V5h3v3h4V5h3v3h4v12H3Z"/>',
}

type Mode = 'menu' | 'play' | 'end'

let view: View
let game: Game
let mode: Mode = 'menu'
let islandChoice = 0
let kind: TowerKind | null = 'bolt'
let selected: Tower | null = null
let hovered: Cell | null = null
let speed = 1
let paused = false
let auto = false
let aiUsed = false
/** seconds of slow motion left after a boss falls */
let slowmo = 0
let lastHold = 0
let shownGold = 0
let acc = 0
let lastFrame = 0
let thinkT = 0
let idle = 0
/** until then the map ignores presses: the second half of a double click must not buy a tower */
let settled = 0
const settle = () => { settled = performance.now() + 400 }
let endDelay = -1
let bannerT = 0
let toastTimer = 0
let finalScore = 0
let saved = false
const seen = new Set<EnemyKind>()
let steps = lessonFor(0)
/** current tutorial step, or -1 */
let lesson = -1
const TAUGHT = 'skydetour.taught'

/* ---------- screens ---------- */

function load(islandIndex: number) {
  game = createGame(islandIndex)
  shownGold = game.gold
  view.load(game)
  selected = null
  hovered = null
  upNext.length = 0
  acc = 0
  endDelay = -1
}

const touch = matchMedia('(pointer: coarse)')
/** the visitor asked their system for less movement */
const still = matchMedia('(prefers-reduced-motion: reduce)')
/** a phone held upright shows a turn sign, and the battle waits for it */
const upright = matchMedia('(orientation: portrait) and (max-width: 600px)')

/** Phones are short on height, so there the browser's own bars go away while playing. */
async function fillPhone() {
  if (!touch.matches || document.fullscreenElement) return
  try {
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' })
    // only some browsers let a page hold the screen sideways
    await (screen.orientation as ScreenOrientation & { lock?: (to: string) => Promise<void> }).lock?.('landscape')
  } catch { /* the game works without it */ }
}

/** Leaves room for whatever covers the picture on this screen and in this mode. */
function fitView() {
  placePurse()
  const wide = innerWidth > innerHeight * 1.3
  if (mode === 'menu') view.setInsets(20, 20, wide ? innerWidth * 0.3 : 0)
  else if (innerHeight <= 520) view.setInsets(42, 58)
  else view.setInsets(innerWidth > 1100 ? 100 : 80, innerWidth > 1100 ? 108 : 230)
}

function showMenu() {
  mode = 'menu'
  lesson = -1
  $('lesson').hidden = true
  $('hud').classList.remove('teaching')
  auto = true
  paused = false
  speed = 1
  $('menu').hidden = false
  $('hud').hidden = true
  $('end').hidden = true
  $('toast').hidden = true
  renderTodayRanks()
  fitView()
  load(islandChoice)
  // the attract battle starts at once
  game.timer = 4
  renderIslands()
}

function startGame(islandIndex: number, teach = false) {
  unlockAudio()
  mode = 'play'
  auto = false
  aiUsed = false
  slowmo = 0
  paused = false
  speed = 1
  idle = 0
  kind = 'bolt'
  seen.clear()
  seen.add('drifter').add('mote')
  $('menu').hidden = true
  $('end').hidden = true
  $('hud').hidden = false
  settle()
  fitView()
  load(islandIndex)
  syncButtons()
  if (teach) {
    $('banner').classList.remove('show')
    $('hud').classList.add('teaching')
    $('lesson').hidden = false
    steps = lessonFor(islandIndex)
    setLesson(0)
  } else endLesson()
}

/* ---------- tutorial ---------- */

function setLesson(i: number) {
  lesson = i
  const step = steps[i]
  // picking is part of the lesson, so explanations empty the player's hand
  if (step.next) kind = null
  const first = step.at?.[0]
  if (!(typeof first === 'object' && 'ui' in first && first.ui === '#up')) selected = null
  $('coachtext').textContent = step.text
  $('next').hidden = !step.next
  $('next').textContent = step.next ?? ''
  $('coach').classList.toggle('act', !step.next)
  $('skip').hidden = i === steps.length - 1
  placeLesson()
}

function endLesson() {
  if (lesson >= 0) { writeFlag(TAUGHT, true); settle() }
  lesson = -1
  // the player starts in charge, at normal pace
  auto = false
  speed = 1
  syncButtons()
  $('lesson').hidden = true
  $('hud').classList.remove('teaching')
  kind = 'bolt'
  selected = null
  banner(game.island.name, `Hold the beacon for ${WAVES.length} waves`)
}

function nextLesson() {
  if (lesson + 1 < steps.length) setLesson(lesson + 1)
  else endLesson()
}

/** Outside the lesson everything goes; inside it only the action being taught. */
const may = (act: Act) => lesson < 0 || !!steps[lesson].allow?.(act)
function guard(act: Act): boolean {
  if (may(act)) return true
  const coach = $('coach')
  coach.classList.remove('nudge')
  void coach.offsetWidth
  coach.classList.add('nudge')
  return false
}

function targetBox(t: Target): { x: number; y: number; w: number; h: number; round: boolean } {
  if (typeof t === 'object' && 'ui' in t) {
    const b = document.querySelector(t.ui)!.getBoundingClientRect()
    return { x: b.left - 8, y: b.top - 8, w: b.width + 16, h: b.height + 16, round: false }
  }
  const px = view.cellPixels
  const tall = typeof t === 'string' || t.tall
  const cell = typeof t === 'object' ? t.cell : (i => ({ c: i % game.w, r: Math.floor(i / game.w) }))(t === 'rift' ? game.spawns[0] : game.core)
  const p = view.project(cell.c + 0.5, cell.r + 0.5, tall ? (t === 'beacon' ? 1.7 : t === 'rift' ? 1.05 : 0.8) : 0)
  const w = px * (t === 'beacon' ? 2.7 : tall ? 2.1 : 1.7), h = t === 'beacon' ? w * 1.35 : tall ? w * 1.2 : w * 0.85
  return { x: p.x - w / 2, y: p.y - h / 2, w, h, round: true }
}

/** Rings the target, points at it and keeps the text beside it. */
function placeLesson() {
  const step = steps[lesson]
  const rings = document.querySelectorAll<HTMLElement>('.ring')
  const boxes = (step.at ?? []).map(targetBox)
  rings.forEach((ring, i) => {
    const b = boxes[i]
    ring.hidden = !b
    if (!b) return
    ring.className = `ring${step.bright ? '' : ' dim'}${b.round ? ' round' : ''}`
    Object.assign(ring.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' })
  })
  const t = boxes[0], coach = $('coach'), arrow = $('arrow')
  const w = coach.offsetWidth, h = coach.offsetHeight
  // text goes under targets in the upper part of the screen, above the others
  const below = t.y + t.h / 2 < innerHeight * 0.45
  const x = t.x + t.w / 2
  const ay = below ? t.y + t.h + 34 : t.y - 34
  arrow.style.left = x + 'px'
  arrow.style.top = ay + 'px'
  arrow.style.transform = below ? 'rotate(180deg)' : ''
  coach.style.left = Math.max(12, Math.min(innerWidth - w - 12, x - w / 2)) + 'px'
  coach.style.top = Math.max(12, Math.min(innerHeight - h - 12, below ? ay + 28 : ay - 28 - h)) + 'px'
}

function showEnd() {
  mode = 'end'
  idle = 0
  saved = false
  const won = game.phase === 'won'
  finalScore = score(game)
  $('end').hidden = false
  $('popup').hidden = true
  const verdict = $('verdict')
  verdict.textContent = won ? 'Held' : 'Breached'
  verdict.className = won ? 'held' : 'breached'
  $('score').textContent = String(finalScore)
  $('summary').textContent = `${game.kills} stopped · wave ${game.wave}/${WAVES.length}${aiUsed ? ' · AI assisted' : ''}`
  $('again').textContent = won && game.islandIndex < ISLANDS.length - 1 ? 'Next island' : 'Play again'
  const { list, err } = loadRanks()
  const allTime = topRanks(list)
  const today = todayRanks(list, localDate())
  renderRanks(err ? null : allTime)
  const qualifies = allTime.length < 5 || finalScore > allTime[4].s || today.length < 5 || finalScore > today[4].s
  $('nameform').hidden = err || aiUsed || finalScore <= 0 || !qualifies
  $<HTMLInputElement>('nick').value = ''
  // typing straight away must land in the box, not on shortcuts
  if (!$('nameform').hidden) $('nick').focus()
}

function localDate() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

function renderTodayRanks() {
  const { list, err } = loadRanks()
  const ranks = todayRanks(list, localDate())
  const panel = $('today')
  panel.hidden = err || !ranks.length
  const ol = $('todayranks')
  ol.replaceChildren(...ranks.map(entry => {
    const li = document.createElement('li')
    const name = document.createElement('b'), value = document.createElement('span')
    name.textContent = entry.n
    value.textContent = String(entry.s)
    li.append(name, value)
    return li
  }))
}

function renderRanks(list: RankEntry[] | null, mine = -1) {
  const ol = $('ranks')
  ol.replaceChildren()
  const none = (text: string) => {
    const li = document.createElement('li')
    li.className = 'none'
    li.textContent = text
    ol.appendChild(li)
  }
  if (!list) return none('Scores unavailable')
  if (!list.length) return
  list.forEach((entry, i) => {
    const li = document.createElement('li')
    if (i === mine) li.className = 'me'
    const name = document.createElement('b'), value = document.createElement('span')
    name.textContent = entry.n
    value.textContent = String(entry.s)
    li.append(name, value)
    ol.appendChild(li)
  })
}

function renderIslands() {
  $('islands').replaceChildren(...ISLANDS.map((island, i) => {
    const b = document.createElement('button')
    b.textContent = island.name
    b.className = i === islandChoice ? 'on' : ''
    b.onclick = () => { islandChoice = i; showMenu() }
    return b
  }))
}

/* ---------- feedback ---------- */

const upNext: EnemyKind[] = []

function banner(title: string, sub = '') {
  if (lesson >= 0) return
  const el = $('banner')
  el.innerHTML = ''
  const b = document.createElement('b'), s = document.createElement('span')
  b.textContent = title
  s.textContent = sub
  el.append(b, s)
  el.classList.add('show')
  bannerT = 2.6
}

function introduce(k: EnemyKind) {
  seen.add(k)
  banner(ENEMIES[k].name, ENEMIES[k].trait)
}

function toast(text: string) {
  $('toast').textContent = text
  $('toast').hidden = false
  toastTimer = 1.6
}

function float(x: number, y: number, height: number, text: string, bad = false) {
  const p = view.project(x, y, height)
  const el = document.createElement('div')
  el.className = 'float' + (bad ? ' bad' : '')
  el.textContent = text
  el.style.left = p.x + 'px'
  el.style.top = p.y + 'px'
  el.onanimationend = () => el.remove()
  $('floats').appendChild(el)
}

/** The purse gives a little jump as coins drop in. */
let jingled = 0
function coinLanded() {
  if (mode !== 'play') return
  coinSound()
  const now = performance.now()
  if (now - jingled < 70) return
  jingled = now
  document.querySelector('.gold')!.animate([{ transform: 'scale(1.16)' }, { transform: 'scale(1)' }], { duration: 170, easing: 'ease-out' })
}

function placePurse() {
  if (mode !== 'play') { view.purse = null; return }
  const b = document.querySelector('.gold svg')!.getBoundingClientRect()
  view.purse = { x: b.left + b.width / 2, y: b.top + b.height / 2 }
}

/** Where on the screen something happens, -1 left to 1 right, for stereo. */
function side(ev: GameEvent): number {
  const at = 'enemy' in ev ? ev.enemy.x : 'tower' in ev ? ev.tower.c : 'x' in ev ? ev.x : game.w / 2
  return Math.max(-1, Math.min(1, at / game.w * 2 - 1))
}

function react(events: GameEvent[]) {
  view.handle(events)
  if (mode === 'menu') return
  // time catches its breath when one blow fells many
  const felled = events.filter(ev => ev.type === 'death').length
  if (felled >= 6 && !still.matches && performance.now() - lastHold > 5000) {
    lastHold = performance.now()
    slowmo = Math.max(slowmo, 0.13)
  }
  for (const ev of events) {
    playEvent(ev, side(ev))
    feel(ev)
    if (ev.type === 'death') {
      if (still.matches) coinSound()
      if (ENEMIES[ev.enemy.kind].boss) { if (!still.matches) slowmo = 0.9; float(ev.enemy.x, ev.enemy.y, 0.9, `+${ev.bounty}`) }
    } else if (ev.type === 'leak') {
      float(game.core % game.w + 0.5, Math.floor(game.core / game.w) + 0.5, 3.3, `-${ENEMIES[ev.enemy.kind].leak}`, true)
      const flash = $('flash')
      flash.classList.remove('hit')
      void flash.offsetWidth
      flash.classList.add('hit')
    } else if (ev.type === 'spawn' && (!seen.has(ev.enemy.kind) || ENEMIES[ev.enemy.kind].boss)) {
      introduce(ev.enemy.kind)
    } else if (ev.type === 'waveStart') {
      upNext.length = 0
      banner(`Wave ${ev.wave}`, ev.bonus ? `Early call +${ev.bonus}` : '')
    } else if (ev.type === 'waveEnd' && ev.wave < WAVES.length) {
      banner('Wave cleared', `+${ev.bonus} gold`)
      // meet new creatures while there is still time to build for them
      upNext.push(...new Set(WAVES[ev.wave].map(group => group.kind).filter(k => !seen.has(k))))
    } else if (ev.type === 'won' || ev.type === 'lost') {
      endDelay = 1.6
    }
  }
}

/* ---------- HUD ---------- */

function buildDock() {
  $('dock').replaceChildren(...KINDS.map((k, i) => {
    const b = document.createElement('button')
    b.className = 'card-tool'
    b.dataset.kind = k
    b.innerHTML = `<kbd>${i + 1}</kbd><svg viewBox="0 0 24 24">${ICONS[k]}</svg><b>${TOWERS[k].name}</b><span>${TOWERS[k].cost[0]}</span><em>${TOWERS[k].blurb}</em>`
    b.onclick = () => { if (guard({ kind: k })) pickKind(k) }
    return b
  }))
}

function pickKind(k: TowerKind | null) {
  kind = k
  selected = null
}

function syncButtons() {
  $('auto').classList.toggle('on', auto)
  $('speed').textContent = speed + '×'
  $('speed').classList.toggle('on', speed > 1)
  $('pause').classList.toggle('on', paused)
  $('pauseicon').setAttribute('d', paused ? 'M8 5l11 7-11 7Z' : 'M7 5h4v14H7zM13 5h4v14h-4z')
  $('waves').style.display = isMuted() ? 'none' : ''
  $('shakes').style.display = isStill() ? 'none' : ''
}

let incomingKey = ''
function updateHud(dt: number) {
  $('lives').textContent = String(game.lives)
  // the purse counts up and down instead of jumping
  const gap = game.gold - shownGold
  shownGold = Math.abs(gap) < 1 ? game.gold : shownGold + Math.sign(gap) * Math.max(1, Math.abs(gap) * (1 - Math.exp(-dt * 10)))
  $('gold').textContent = String(Math.round(shownGold))
  const building = game.phase === 'build'
  const shown = building ? game.wave + 1 : game.wave
  $('wavenum').textContent = `Wave ${Math.min(shown, WAVES.length)}/${WAVES.length}`
  $('islandname').textContent = game.island.name

  const counts = new Map<EnemyKind, number>()
  if (building) {
    for (const group of WAVES[game.wave]) counts.set(group.kind, (counts.get(group.kind) ?? 0) + group.count)
  } else {
    for (const e of [...game.enemies, ...game.queue]) counts.set(e.kind, (counts.get(e.kind) ?? 0) + 1)
  }
  const key = [...counts].join()
  if (key !== incomingKey) {
    incomingKey = key
    $('incoming').replaceChildren(...[...counts].map(([k, n]) => {
      const span = document.createElement('span')
      span.title = `${ENEMIES[k].name}: ${ENEMIES[k].trait}`
      const dot = document.createElement('i')
      dot.style.background = ENEMY_COLOR[k]
      span.append(dot, `${n} ${ENEMIES[k].name}`)
      return span
    }))
  }

  const call = $<HTMLButtonElement>('call')
  call.hidden = !building
  if (building) {
    const bonus = earlyBonus(game)
    call.textContent = `Send wave · ${Math.ceil(game.timer)}s${bonus ? ` · +${bonus}` : ''}`
  }
  const total = building ? 1 : WAVES[game.wave - 1].reduce((s, gr) => s + gr.count, 0)
  const left = building ? 0 : game.enemies.length + game.queue.length
  $('meter').style.width = building ? '0' : `${Math.max(0, Math.min(1, 1 - left / total)) * 100}%`

  document.querySelectorAll<HTMLButtonElement>('.card-tool').forEach(b => {
    const k = b.dataset.kind as TowerKind
    b.classList.toggle('on', !selected && kind === k)
    b.classList.toggle('poor', game.gold < TOWERS[k].cost[0])
  })
  updatePopup()
}

function updatePopup() {
  const popup = $('popup')
  if (selected && !game.towers.includes(selected)) selected = null
  popup.hidden = !selected || mode !== 'play'
  if (!selected || popup.hidden) return
  const t = selected
  $('pname').textContent = TOWERS[t.kind].name
  $('pips').textContent = t.kind === 'wall' ? '' : '◆'.repeat(t.level + 1) + '◇'.repeat(2 - t.level)
  const cost = upgradeCost(t)
  const up = $<HTMLButtonElement>('up')
  up.hidden = t.kind === 'wall'
  up.textContent = cost === null ? 'Max level' : `Upgrade ${cost}`
  up.disabled = cost === null || game.gold < cost
  const sellButton = $<HTMLButtonElement>('sell')
  sellButton.textContent = `Sell +${sellValue(t)}`
  sellButton.disabled = t.kind === 'wall' && game.phase === 'wave'
  const p = view.project(t.c + 0.5, t.r + 0.5, 1)
  const box = popup.getBoundingClientRect()
  popup.style.left = Math.max(8, Math.min(innerWidth - box.width - 8, p.x + 36)) + 'px'
  popup.style.top = Math.max(8, Math.min(innerHeight - box.height - 8, p.y - box.height / 2)) + 'px'
}

/* ---------- input ---------- */

function clickCell(cell: Cell) {
  if (mode !== 'play' || !guard({ cell })) return
  const existing = game.at[cell.r * game.w + cell.c]
  if (existing) { selected = selected === existing ? null : existing; return }
  if (selected) { selected = null; return }
  if (!kind) return
  const why = build(game, kind, cell.c, cell.r)
  if (why) { if (why !== 'Cannot build here') toast(why) }
  else flush()
}

function flush() {
  if (!game.events.length) return
  react(game.events)
  game.events = []
}

function doUpgrade() {
  if (mode !== 'play' || !selected || !guard('upgrade')) return
  const why = upgrade(game, selected)
  if (why) toast(why)
  flush()
}
function doSell() {
  if (mode !== 'play' || !selected || lesson >= 0) return
  const why = sell(game, selected)
  if (why) toast(why)
  else selected = null
  flush()
}
function doCall() {
  if (mode !== 'play' || !guard('call')) return
  callWave(game)
  flush()
}
function toggleAuto() {
  if (!guard('auto')) return
  auto = !auto
  // trying it out in the lesson does not cost the player a ranking
  aiUsed ||= auto && lesson < 0
  syncButtons()
}
function cycleSpeed() {
  if (!guard('speed')) return
  speed = speed === 3 ? 1 : speed + 1
  syncButtons()
}
function togglePause() {
  paused = !paused
  if (paused && game.phase === 'build') game.noBonus = true
  syncButtons()
}
function mute() { unlockAudio(); toggleMute(); syncButtons() }
function shake() {
  if (toggleVibration() === 'unsupported') toast('This browser cannot vibrate. Try Chrome on Android')
  syncButtons()
}

function bind() {
  const canvas = $<HTMLCanvasElement>('scene')
  const at = (e: PointerEvent) => mode === 'play' ? view.pick(e.clientX, e.clientY) : null
  const press = (cell: Cell | null) => {
    if (performance.now() < settled) return
    if (cell) clickCell(cell)
    else if (lesson < 0) selected = null
  }
  // A finger covers what it touches and cannot hover, so on touch screens the
  // building shows while the finger is down and is placed when it lifts.
  let finger = -1
  canvas.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' || e.pointerId === finger) hovered = at(e) })
  canvas.addEventListener('pointerleave', () => { hovered = null })
  canvas.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') {
      // a second finger means zooming or an accident, not a building
      finger = e.isPrimary && performance.now() >= settled ? e.pointerId : -1
      hovered = finger < 0 ? null : at(e)
    } else if (e.button === 2) { if (lesson < 0) pickKind(null) }
    else if (e.button === 0) press(at(e))
  })
  canvas.addEventListener('pointerup', e => {
    if (e.pointerType !== 'touch') return
    if (e.pointerId === finger) press(at(e))
    finger = -1
    hovered = null
  })
  canvas.addEventListener('pointercancel', () => { finger = -1; hovered = null })
  // everything baked on the graphics chip is gone when it resets, so start afresh
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault()
    gone = true
    setTimeout(() => location.reload(), 4000)
  })
  canvas.addEventListener('webglcontextrestored', () => location.reload())
  canvas.addEventListener('contextmenu', e => e.preventDefault())

  $('play').onclick = () => { void fillPhone(); startGame(islandChoice, islandChoice === 0 && !readFlag(TAUGHT)) }
  $('learn').onclick = () => { void fillPhone(); startGame(islandChoice, true) }
  $('next').onclick = nextLesson
  $('skip').onclick = endLesson
  $('call').onclick = doCall
  $('up').onclick = doUpgrade
  $('sell').onclick = doSell
  $('auto').onclick = toggleAuto
  $('speed').onclick = cycleSpeed
  $('pause').onclick = togglePause
  $('mute').onclick = mute
  $('shake').onclick = shake
  // only something held in the hand has a use for this button
  $('shake').hidden = !touch.matches
  $('quit').onclick = showMenu
  $('home').onclick = showMenu
  $('again').onclick = () => {
    if (game.phase === 'won' && game.islandIndex < ISLANDS.length - 1) islandChoice = game.islandIndex + 1
    else islandChoice = game.islandIndex
    startGame(islandChoice)
  }
  $('nameform').addEventListener('submit', e => {
    e.preventDefault()
    if (saved) return
    const n = $<HTMLInputElement>('nick').value.toUpperCase().replace(/[^A-Z0-9]/g, '').padEnd(3, '?')
    const entry = { n, s: finalScore, d: localDate() }
    const list = ranksToKeep([...loadRanks().list, entry], entry.d)
    if (!saveRanks(list)) { toast('Could not save score'); return }
    saved = true
    const allTime = topRanks(list)
    renderRanks(allTime, allTime.indexOf(entry))
    $('nameform').hidden = true
  })

  // a clicked button must not stay focused, or Enter repeats it
  addEventListener('click', e => {
    const button = (e.target as Element).closest?.('button')
    button?.blur()
    if (button && button.id !== 'shake') tap()
  })
  addEventListener('pointerdown', () => { idle = 0; unlockAudio() }, true)
  addEventListener('pointermove', () => { idle = 0 }, true)
  addEventListener('keydown', e => {
    idle = 0
    // typing initials must never trigger a shortcut
    if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return
    const key = e.key.toLowerCase()
    if (e.repeat) {
      // holding a key must not buy, skip or switch anything twice
      if (key === ' ' || key === 'tab') e.preventDefault()
      return
    }
    if (key === 'm') return mute()
    if (mode !== 'play') return
    const n = Number(key)
    if (lesson >= 0 && steps[lesson].next && (key === ' ' || key === 'enter')) {
      e.preventDefault()
      nextLesson()
      return
    }
    if (n >= 1 && n <= KINDS.length) { if (guard({ kind: KINDS[n - 1] })) pickKind(KINDS[n - 1]) }
    else if (lesson >= 0 && ![' ', 'u', 'c', 'tab'].includes(key)) return
    else if (key === 'u') doUpgrade()
    else if (key === 'x') doSell()
    else if (key === 'c') toggleAuto()
    else if (key === 'p') togglePause()
    else if (key === 'escape') { selected = null; kind = null }
    else if (key === ' ') { e.preventDefault(); doCall() }
    else if (key === 'tab') { e.preventDefault(); cycleSpeed() }
  })
  addEventListener('resize', fitView)
}

/* ---------- loop ---------- */

function tick(dt: number, draw = true) {
  slowmo = Math.max(0, slowmo - dt)
  breathe(mode === 'menu' ? ISLANDS[islandChoice].biome : game.island.biome)
  if (!paused && !upright.matches && (lesson < 0 || steps[lesson].live && (game.phase === 'wave' || auto))) {
    acc += dt * speed * (slowmo > 0 ? 0.3 : 1)
    while (acc >= DT) {
      acc -= DT
      if (auto && mode !== 'end') {
        thinkT += DT
        if (thinkT > 0.35) { thinkT = 0; command(game) }
      }
      step(game)
    }
  }
  flush()

  // the attract battle replays on whichever island is selected
  if (mode === 'menu' && (game.phase === 'won' || game.phase === 'lost')) showMenu()
  if (endDelay >= 0 && (endDelay -= dt) < 0 && mode === 'play') showEnd()
  if (bannerT > 0 && (bannerT -= dt) <= 0) {
    if (upNext.length) introduce(upNext.shift()!)
    else $('banner').classList.remove('show')
  }
  if (toastTimer > 0 && (toastTimer -= dt) <= 0) $('toast').hidden = true
  // a booth game must reset itself for the next visitor
  idle += dt
  if ((mode === 'end' && idle > 30) || (mode === 'play' && (!auto || paused || lesson >= 0) && idle > 120)) {
    islandChoice = 0 // the next visitor starts at the beginning, lesson included
    writeFlag(TAUGHT, false)
    showMenu()
  }

  if (mode === 'play') updateHud(dt)
  if (lesson >= 0 && (game.phase === 'won' || game.phase === 'lost')) endLesson()
  if (lesson >= 0) {
    if (steps[lesson].done?.(game, kind, selected, { speed, auto })) nextLesson()
    else placeLesson()
  }

  const aiming = mode === 'play' && !selected && hovered && may({ cell: hovered }) ? hovered : null
  if (!draw) return
  view.hover(aiming, kind)
  const onTower = hovered ? game.at[hovered.r * game.w + hovered.c] : null
  const focus = selected ?? (mode === 'play' ? onTower : null)
  if (focus && focus.kind !== 'wall') {
    view.showRange(focus.c + 0.5, focus.r + 0.5, TOWERS[focus.kind].levels[focus.level].range)
  } else if (aiming && kind && kind !== 'wall' && !onTower && game.tiles[aiming.r * game.w + aiming.c] === 1) {
    view.showRange(aiming.c + 0.5, aiming.r + 0.5, TOWERS[kind].levels[0].range)
  } else view.hideRange()
  view.render(dt * (slowmo > 0 ? 0.45 : 1))
}

/** the graphics chip was reset; the page is about to reload */
let gone = false

function frame(now: number) {
  if (gone) return
  const dt = Math.min((now - lastFrame) / 1000, 0.1)
  lastFrame = now
  tick(Math.max(0, dt))
  requestAnimationFrame(frame)
}

function boot() {
  try {
    view = new View($<HTMLCanvasElement>('scene'))
  } catch {
    $('fail').hidden = false
    return
  }
  view.onCoin = coinLanded
  buildDock()
  bind()
  showMenu()
  lastFrame = performance.now()
  requestAnimationFrame(frame)
  if (import.meta.env.DEV) {
    // inspection hooks for automated screenshots, not part of the built game
    Object.assign(window, {
      __sky: {
        start: (i: number) => startGame(i),
        teach: (i = 0) => startGame(i, true),
        get lesson() { return lesson },
        get game() { return game },
        get memory() { return view.memory },
        get stats() { return view.stats },
        get view() { return view },
        auto: (on: boolean) => { auto = on; aiUsed ||= on; syncButtons() },
        run: (seconds: number) => {
          for (let i = 0; i < seconds * 20 && $("end").hidden; i++) tick(0.05, false)
        },
      },
    })
  }
}

boot()
