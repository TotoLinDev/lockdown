import { CS, type Level, type Tool } from './engine/types'
import { LEVELS } from './engine/levels'
import { routePoints, canPlaceBarrier, isRock, isProtectedCell } from './engine/pathfind'
import { newSim, simStep, DT, type Sim, type SimShot } from './engine/sim'
import { drawMap, drawRoute, drawTool, drawFoe, drawTracer, drawStartDemo, el } from './render'
import { loadRanks, saveRanks, type RankEntry } from './storage'

const $ = (id: string) => document.getElementById(id) as HTMLElement
const screens = ['loading', 'start', 'plan', 'result']

let levelIdx = 0
let tool: Tool['t'] = 'barrier'
let placed: Tool[] = []
let timer: number | null = null
let left = 45
let toastT: number | null = null
let playRAF = 0
let idleT: number | null = null
let pending: string | null = null
let sim: Sim | null = null
let result: { held: boolean; stopped: number; score: number; placed: Tool[]; final: { dead: boolean; x: number; y: number; slow: boolean; hp: number }[] } | null = null

const level = (): Level => LEVELS[levelIdx]

function go(n: string) {
  if (n === 'loading') { pending = pending || 'start' }
  screens.forEach(s => { $(s).hidden = s !== n })
  if (n === 'loading') { setTimeout(() => { go(pending!); pending = null }, 700); return }
  if (n === 'start') initStart()
  if (n === 'plan') initPlan()
  if (n === 'result') initResult()
}

function toast(msg: string, err = false, retry = false) {
  $('toastmsg').textContent = msg
  const t = $('toast')
  t.className = err ? 'err' : ''
  t.hidden = false
  ;($('toastbtn') as HTMLButtonElement).hidden = !retry
  clearTimeout(toastT!)
  toastT = window.setTimeout(() => { t.hidden = true }, err ? 6000 : 2500)
}

/* ---- start ---- */
function initStart() {
  levelIdx = 0
  drawStartDemo($('startmap') as unknown as SVGSVGElement, level().rocks, routePoints(level(), [])!)
}
$('play').onclick = () => { go('loading'); pending = 'plan' }

/* ---- plan ---- */
let ghostG: SVGElement | null = null
function evtCell(e: MouseEvent, svg: SVGSVGElement) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
  return { c: Math.floor(p.x / CS), r: Math.floor(p.y / CS) }
}
function blockedCell(c: number, r: number): boolean {
  return isRock(level(), c, r) || isProtectedCell(c, r)
}
function initPlan() {
  placed = []; left = level().planTime; tool = 'barrier'
  ;($('clock') as HTMLElement).textContent = '0:' + (left < 10 ? '0' : '') + left
  ;($('foes') as HTMLElement).textContent = 'Attack ' + level().foes
  document.querySelectorAll<HTMLButtonElement>('.tool').forEach(b => {
    b.disabled = false
    b.classList.toggle('on', b.dataset.t === 'barrier')
  })
  ;($('lockin') as HTMLButtonElement).disabled = false
  cancelAnimationFrame(playRAF)
  const svg = $('planmap') as unknown as SVGSVGElement
  redrawPlan()
  const hit = el('rect', { class: 'cellhit', x: 0, y: 0, width: 12 * CS, height: 8 * CS })
  svg.appendChild(hit)
  hit.onmousemove = e => updateGhost(svg, e)
  hit.onmouseleave = () => removeGhost(svg)
  hit.onclick = e => place(svg, e)
  clearInterval(timer!)
  timer = window.setInterval(() => {
    left--
    if (left <= 0) { ($('clock') as HTMLElement).textContent = '0:00'; lockIn() }
    else ($('clock') as HTMLElement).textContent = '0:' + (left < 10 ? '0' : '') + left
  }, 1000)
}
function removeGhost(_svg: SVGSVGElement) { if (ghostG) { ghostG.remove(); ghostG = null } }
function updateGhost(svg: SVGSVGElement, e: MouseEvent) {
  removeGhost(svg)
  const { c, r } = evtCell(e, svg)
  if (c < 0 || r < 0 || c >= 12 || r >= 8 || blockedCell(c, r) || placed.find(p => p.c === c && p.r === r)) return
  ghostG = el('g', {})
  drawTool(ghostG, { t: tool, c, r }, level().mistRadius, level().sentryRange, true)
  svg.appendChild(ghostG)
}
function place(svg: SVGSVGElement, e: MouseEvent) {
  const { c, r } = evtCell(e, svg)
  if (c < 0 || r < 0 || c >= 12 || r >= 8) return
  const old = placed.findIndex(p => p.c === c && p.r === r)
  if (old >= 0) { placed.splice(old, 1); redrawPlan(); return }
  if (blockedCell(c, r)) { deny(svg, c, r, 'Blocked cell'); return }
  if (placed.length >= 3) { toast('Only 3 items per round'); return }
  const p: Tool = { t: tool, c, r }
  if (tool === 'barrier' && !canPlaceBarrier(level(), placed, c, r)) { deny(svg, c, r, 'Path must stay open'); return }
  placed.push(p)
  redrawPlan()
}
function deny(svg: SVGSVGElement, c: number, r: number, msg: string) {
  toast(msg, true)
  const g = el('g', { class: 'deny' })
  drawTool(g, { t: tool, c, r }, level().mistRadius, level().sentryRange)
  svg.appendChild(g)
  setTimeout(() => g.remove(), 350)
}
function redrawPlan() {
  const svg = $('planmap') as unknown as SVGSVGElement
  const hit = svg.querySelector('.cellhit')
  svg.innerHTML = ''
  drawMap(svg, level().rocks)
  drawRoute(svg, routePoints(level(), placed)!)
  placed.forEach(p => drawTool(svg, p, level().mistRadius, level().sentryRange))
  if (hit) svg.appendChild(hit)
}
document.querySelectorAll<HTMLButtonElement>('.tool').forEach(b =>
  b.onclick = () => {
    document.querySelectorAll<HTMLButtonElement>('.tool').forEach(t => t.classList.remove('on'))
    b.classList.add('on')
    tool = b.dataset.t as Tool['t']
  })
$('lockin').onclick = () => lockIn()
function lockIn() {
  clearInterval(timer!)
  removeGhost($('planmap') as unknown as SVGSVGElement)
  const hit = ($('planmap') as unknown as SVGSVGElement).querySelector('.cellhit')
  if (hit) hit.remove()
  document.querySelectorAll<HTMLButtonElement>('.tool').forEach(b => { b.disabled = true })
  ;($('lockin') as HTMLButtonElement).disabled = true
  sim = newSim(level(), placed)
  startPlayback()
}

/* ---- live playback on the plan map ---- */
let playAcc = 0, playLast = 0
function startPlayback() {
  const svg = $('planmap') as unknown as SVGSVGElement
  const layer = el('g', {})
  svg.appendChild(layer)
  playAcc = 0; playLast = performance.now()
  cancelAnimationFrame(playRAF)
  const frame = (now: number) => {
    playAcc += Math.min((now - playLast) / 1000, 0.1); playLast = now
    let shots: SimShot[] = []
    while (playAcc >= DT) { playAcc -= DT; shots = shots.concat(simStep(sim!)) }
    if (sim!.breached) coreHitFx()
    renderSim(layer, sim!)
    const remaining = level().foes - sim!.stopped - sim!.foes.filter(f => f.done).length
    ;($('foes') as HTMLElement).textContent = 'Attack ' + remaining
    if (!sim!.finished) playRAF = requestAnimationFrame(frame)
    else { playRAF = 0; finalize(sim!); setTimeout(() => go('result'), 900) }
  }
  playRAF = requestAnimationFrame(frame)
}
function renderSim(g: SVGElement, S: Sim) {
  g.innerHTML = ''
  S.foes.forEach(f => {
    if (S.t >= f.born && !f.done && !f.dead) {
      // spawn animation only on the first frame the foe appears
      drawFoe(g, f.x, f.y, f.slow, S.t - f.born < DT * 1.5, f.hp, S.level.foeHp, S.t - f.hitT < 0.2)
    }
  })
  S.tracers.forEach(tr => drawTracer(g, tr.x1, tr.y1, tr.x2, tr.y2, tr.life))
}
function coreHitFx() {
  const svg = $('planmap') as unknown as SVGSVGElement
  const core = svg.querySelector('.corep')
  if (core && !core.classList.contains('hit')) {
    core.classList.add('hit')
    setTimeout(() => core.classList.remove('hit'), 450)
  }
  if (!$('toast').hidden) return
  toast('Core breached!', true)
}
function finalize(S: Sim) {
  result = {
    held: !S.breached, stopped: S.stopped,
    score: !S.breached ? 200 * S.stopped + 150 * (3 - S.placed.length) : 0,
    placed: S.placed.slice(),
    final: S.foes.filter(f => !f.dead).map(f => ({ dead: f.dead, x: f.x, y: f.y, slow: f.slow, hp: f.hp })),
  }
}

/* ---- result ---- */
function initResult() {
  const svg = $('resmap') as unknown as SVGSVGElement
  drawMap(svg, level().rocks)
  drawRoute(svg, routePoints(level(), result!.placed)!)
  result!.placed.forEach(p => drawTool(svg, p, level().mistRadius, level().sentryRange))
  const g = el('g', {})
  svg.appendChild(g)
  result!.final.forEach(f => drawFoe(g, f.x, f.y, f.slow, false, f.hp ?? 0, level().foeHp))
  ;($('rdef') as HTMLElement).textContent = 'Defense ' + result!.stopped
  const verdict = $('rverdict') as HTMLElement
  verdict.textContent = result!.held ? 'Held' : 'Breached'
  verdict.className = result!.held ? 'held' : 'breached'
  ;($('ratk') as HTMLElement).textContent = 'Attack ' + (level().foes - result!.stopped)
  ;($('score') as HTMLElement).textContent = String(result!.score)
  const { list, err } = loadRanks()
  renderRanks(list, err)
  ;($('namebox') as HTMLElement).hidden = err || !result!.held
  ;($('again') as HTMLElement).onclick = () => {
    if (result!.held && levelIdx < LEVELS.length - 1) levelIdx++
    go('loading'); pending = 'plan'
  }
  resetIdle()
}
function renderRanks(list: RankEntry[], err: boolean) {
  const ol = $('ranks') as unknown as HTMLOListElement
  ol.innerHTML = ''
  if (err) { addNone(ol, 'Scores unavailable'); return }
  if (!list.length) { addNone(ol, 'No scores yet'); return }
  for (const e of list) {
    const li = document.createElement('li')
    if (e.you) li.className = 'me'
    const b = document.createElement('b'); b.textContent = e.n
    const s = document.createElement('span'); s.textContent = String(e.s)
    li.append(b, s)
    ol.appendChild(li)
  }
}
function addNone(ol: HTMLOListElement, msg: string) {
  const li = document.createElement('li')
  li.className = 'none'
  li.textContent = msg
  ol.appendChild(li)
}
$('save').onclick = () => {
  const nick = ($('nick') as HTMLInputElement)
  const n = (nick.value || '').toUpperCase().replace(/[^A-Z]/g, '').padEnd(3, '?')
  const { list } = loadRanks()
  list.push({ n, s: result!.score })
  list.sort((a, b) => b.s - a.s)
  const me = list.findIndex(e => e.n === n && e.s === result!.score)
  if (me >= 0) list[me].you = true
  if (saveRanks(list.slice(0, 5))) {
    renderRanks(list.slice(0, 5), false)
    ;($('namebox') as HTMLElement).hidden = true
  } else {
    renderRanks([], true)
    toast('Could not save score', true, true)
  }
}
$('toastbtn').onclick = () => { $('toast').hidden = true; ($('save') as HTMLButtonElement).click() }
$('nick').addEventListener('input', e => { (e.target as HTMLInputElement).value = (e.target as HTMLInputElement).value.toUpperCase() })

/* 30s idle on result -> start */
function resetIdle() {
  clearTimeout(idleT!)
  idleT = window.setTimeout(() => { if (!$('result').hidden) go('start') }, 30000)
}
addEventListener('click', () => { if (!$('result').hidden) resetIdle() }, true)
addEventListener('keydown', () => { if (!$('result').hidden) resetIdle() }, true)

/* prototype review shortcuts: 1/2/3 screens, e = simulated failure */
addEventListener('keydown', e => {
  if (e.key === '1') { pending = 'start'; go('loading') }
  if (e.key === '2' && !playRAF) { pending = 'plan'; go('loading') }
  if (e.key === '3' && result) go('result')
  if (e.key === 'e') toast('Connection lost — scores unavailable', true, true)
})

go('start')
