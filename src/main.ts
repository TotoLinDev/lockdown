/** Screens, input and the main loop. */
import { DT, ENEMIES, ISLANDS, TOWERS, WAVES, type EnemyKind, type TowerKind } from './engine/data'
import {
  build, callWave, createGame, earlyBonus, score, sell, sellValue, step, upgrade, upgradeCost,
  type Game, type GameEvent, type Tower,
} from './engine/game'
import { command } from './engine/commander'
import { View, type Cell } from './view/view'
import { isMuted, playEvent, toggleMute, unlockAudio } from './audio'
import { loadRanks, saveRanks, type RankEntry } from './storage'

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
let acc = 0
let lastFrame = 0
let thinkT = 0
let idle = 0
let endDelay = -1
let bannerT = 0
let toastTimer = 0
let finalScore = 0
let saved = false
const seen = new Set<EnemyKind>()

/* ---------- screens ---------- */

function load(islandIndex: number) {
  game = createGame(islandIndex)
  view.load(game)
  selected = null
  hovered = null
  acc = 0
  endDelay = -1
}

function showMenu() {
  mode = 'menu'
  auto = true
  paused = false
  speed = 1
  $('menu').hidden = false
  $('hud').hidden = true
  $('end').hidden = true
  $('toast').hidden = true
  view.setInsets(20, 20, innerWidth > 900 ? innerWidth * 0.3 : 0)
  load(islandChoice)
  // the attract battle starts at once
  game.timer = 4
  renderIslands()
}

function startGame(islandIndex: number) {
  unlockAudio()
  mode = 'play'
  auto = false
  aiUsed = false
  paused = false
  speed = 1
  idle = 0
  kind = 'bolt'
  seen.clear()
  $('menu').hidden = true
  $('end').hidden = true
  $('hud').hidden = false
  view.setInsets(innerWidth > 1100 ? 100 : 80, innerWidth > 1100 ? 108 : 230)
  load(islandIndex)
  syncButtons()
  banner(ISLANDS[islandIndex].name, 'Hold the beacon for 8 waves')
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
  renderRanks(err ? null : list)
  $('nameform').hidden = err || aiUsed || finalScore <= 0 || (list.length >= 5 && finalScore <= list[list.length - 1].s)
  $<HTMLInputElement>('nick').value = ''
  // typing straight away must land in the box, not on shortcuts
  if (!$('nameform').hidden) $('nick').focus()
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

function banner(title: string, sub = '') {
  const el = $('banner')
  el.innerHTML = ''
  const b = document.createElement('b'), s = document.createElement('span')
  b.textContent = title
  s.textContent = sub
  el.append(b, s)
  el.classList.add('show')
  bannerT = 2.6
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

function react(events: GameEvent[]) {
  view.handle(events)
  if (mode === 'menu') return
  for (const ev of events) {
    playEvent(ev)
    if (ev.type === 'death') float(ev.enemy.x, ev.enemy.y, 0.9, `+${ev.bounty}`)
    else if (ev.type === 'sell') float(ev.tower.c + 0.5, ev.tower.r + 0.5, 1, `+${ev.refund}`)
    else if (ev.type === 'leak') {
      float(game.core % game.w + 0.5, Math.floor(game.core / game.w) + 0.5, 2.4, `-${ENEMIES[ev.enemy.kind].leak}`, true)
      const flash = $('flash')
      flash.classList.remove('hit')
      void flash.offsetWidth
      flash.classList.add('hit')
    } else if (ev.type === 'spawn' && !seen.has(ev.enemy.kind)) {
      seen.add(ev.enemy.kind)
      if (ev.enemy.kind !== 'drifter') banner(ENEMIES[ev.enemy.kind].name, ENEMIES[ev.enemy.kind].trait)
    } else if (ev.type === 'waveStart') {
      banner(`Wave ${ev.wave}`, ev.bonus ? `Early call +${ev.bonus}` : '')
    } else if (ev.type === 'waveEnd' && ev.wave < WAVES.length) {
      banner('Wave cleared', `+${ev.bonus} gold`)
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
    b.title = TOWERS[k].blurb
    b.innerHTML = `<kbd>${i + 1}</kbd><svg viewBox="0 0 24 24">${ICONS[k]}</svg><b>${TOWERS[k].name}</b><span>${TOWERS[k].cost[0]}</span>`
    b.onclick = () => pickKind(k)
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
}

let incomingKey = ''
function updateHud() {
  $('lives').textContent = String(game.lives)
  $('gold').textContent = String(game.gold)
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
  if (mode !== 'play') return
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
  if (mode !== 'play' || !selected) return
  const why = upgrade(game, selected)
  if (why) toast(why)
  flush()
}
function doSell() {
  if (mode !== 'play' || !selected) return
  const why = sell(game, selected)
  if (why) toast(why)
  else selected = null
  flush()
}
function doCall() {
  if (mode !== 'play') return
  callWave(game)
  flush()
}
function toggleAuto() { auto = !auto; aiUsed ||= auto; syncButtons() }
function cycleSpeed() { speed = speed === 3 ? 1 : speed + 1; syncButtons() }
function togglePause() {
  paused = !paused
  if (paused && game.phase === 'build') game.noBonus = true
  syncButtons()
}
function mute() { unlockAudio(); toggleMute(); syncButtons() }

function bind() {
  const canvas = $<HTMLCanvasElement>('scene')
  canvas.addEventListener('pointermove', e => { hovered = mode === 'play' ? view.pick(e.clientX, e.clientY) : null })
  canvas.addEventListener('pointerleave', () => { hovered = null })
  canvas.addEventListener('pointerdown', e => {
    if (e.button === 2) { pickKind(null); return }
    const cell = view.pick(e.clientX, e.clientY)
    if (cell) clickCell(cell)
    else selected = null
  })
  canvas.addEventListener('contextmenu', e => e.preventDefault())

  $('play').onclick = () => startGame(islandChoice)
  $('call').onclick = doCall
  $('up').onclick = doUpgrade
  $('sell').onclick = doSell
  $('auto').onclick = toggleAuto
  $('speed').onclick = cycleSpeed
  $('pause').onclick = togglePause
  $('mute').onclick = mute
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
    const entry = { n, s: finalScore }
    const list = [...loadRanks().list, entry].sort((a, b) => b.s - a.s).slice(0, 5)
    if (!saveRanks(list)) { toast('Could not save score'); return }
    saved = true
    renderRanks(list, list.indexOf(entry))
    $('nameform').hidden = true
  })

  // a clicked button must not stay focused, or Enter repeats it
  addEventListener('click', e => (e.target as Element).closest?.('button')?.blur())
  addEventListener('pointerdown', () => { idle = 0; unlockAudio() }, true)
  addEventListener('pointermove', () => { idle = 0 }, true)
  addEventListener('keydown', e => {
    idle = 0
    // typing initials must never trigger a shortcut
    if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return
    const key = e.key.toLowerCase()
    if (key === 'm') return mute()
    if (mode !== 'play') return
    const n = Number(key)
    if (n >= 1 && n <= KINDS.length) pickKind(KINDS[n - 1])
    else if (key === 'u') doUpgrade()
    else if (key === 'x') doSell()
    else if (key === 'c') toggleAuto()
    else if (key === 'p') togglePause()
    else if (key === 'escape') { selected = null; kind = null }
    else if (key === ' ') { e.preventDefault(); if (!e.repeat) doCall() }
    else if (key === 'tab') { e.preventDefault(); cycleSpeed() }
  })
  addEventListener('resize', () => view.resize())
}

/* ---------- loop ---------- */

function tick(dt: number, draw = true) {
  if (!paused) {
    acc += dt * speed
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
  if (bannerT > 0 && (bannerT -= dt) <= 0) $('banner').classList.remove('show')
  if (toastTimer > 0 && (toastTimer -= dt) <= 0) $('toast').hidden = true
  // a booth game must reset itself for the next visitor
  idle += dt
  if ((mode === 'end' && idle > 30) || (mode === 'play' && (!auto || paused) && idle > 120)) {
    islandChoice = 0 // the next visitor starts at the beginning
    showMenu()
  }

  if (mode === 'play') updateHud()

  const aiming = mode === 'play' && !selected ? hovered : null
  if (!draw) return
  view.hover(aiming, kind)
  const onTower = hovered ? game.at[hovered.r * game.w + hovered.c] : null
  const focus = selected ?? (mode === 'play' ? onTower : null)
  if (focus && focus.kind !== 'wall') {
    view.showRange(focus.c + 0.5, focus.r + 0.5, TOWERS[focus.kind].levels[focus.level].range)
  } else if (aiming && kind && kind !== 'wall' && !onTower && game.tiles[aiming.r * game.w + aiming.c] === 1) {
    view.showRange(aiming.c + 0.5, aiming.r + 0.5, TOWERS[kind].levels[0].range)
  } else view.hideRange()
  view.render(dt)
}

function frame(now: number) {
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
  buildDock()
  bind()
  showMenu()
  lastFrame = performance.now()
  requestAnimationFrame(frame)
  if (import.meta.env.DEV) {
    // inspection hooks for automated screenshots, not part of the built game
    Object.assign(window, {
      __sky: {
        start: startGame,
        get game() { return game },
        get memory() { return view.memory },
        auto: (on: boolean) => { auto = on; aiUsed ||= on; syncButtons() },
        run: (seconds: number) => {
          for (let i = 0; i < seconds * 20 && $("end").hidden; i++) tick(0.05, false)
        },
      },
    })
  }
}

boot()
