import { CS, GW, GH, SPAWN, CORE, type Tool } from './engine/types'
import { START_DEMO } from './engine/levels'

const NS = 'http://www.w3.org/2000/svg'
export function el(n: string, at: Record<string, string | number>): SVGElement {
  const e = document.createElementNS(NS, n)
  for (const k in at) e.setAttribute(k, String(at[k]))
  return e
}

export interface MapParts { root: SVGElement }

export function drawMap(svg: SVGElement, rocks: [number, number][]): MapParts {
  svg.innerHTML = ''
  const root = el('g', {})
  svg.appendChild(el('rect', { class: 'ground', x: 0, y: 0, width: GW * CS, height: GH * CS }))
  for (let i = 0; i <= GW; i++) svg.appendChild(el('line', { class: 'grid', x1: i * CS, y1: 0, x2: i * CS, y2: GH * CS }))
  for (let j = 0; j <= GH; j++) svg.appendChild(el('line', { class: 'grid', x1: 0, y1: j * CS, x2: GW * CS, y2: j * CS }))
  svg.appendChild(root)
  for (const [c, r] of rocks) root.appendChild(el('rect', { class: 'rock', x: c * CS + 4, y: r * CS + 4, width: CS - 8, height: CS - 8 }))
  root.appendChild(el('rect', { class: 'spawn', x: 2, y: SPAWN.y * CS - 30, width: 14, height: 60 }))
  root.appendChild(el('circle', { class: 'corep', cx: CORE.x * CS, cy: CORE.y * CS, r: 30 }))
  root.appendChild(el('circle', { class: 'coredot', cx: CORE.x * CS, cy: CORE.y * CS, r: 12 }))
  return { root }
}

export function drawRoute(svg: SVGElement, pts: [number, number][]) {
  svg.appendChild(el('polyline', { class: 'route', points: pts.map(p => p.join(',')).join(' ') }))
}

export function drawTool(g: SVGElement, p: Tool, mistR: number, sentryR: number, ghost = false) {
  const x = p.c * CS + CS / 2, y = p.r * CS + CS / 2
  const cls = (base: string) => base + (ghost ? ' ghost' : '')
  if (p.t === 'barrier') {
    g.appendChild(el('rect', { class: cls('wall'), x: x - 30, y: y - 18, width: 60, height: 36 }))
  } else if (p.t === 'mist') {
    g.appendChild(el('circle', { class: cls('mistc'), cx: x, cy: y, r: mistR }))
    g.appendChild(el('circle', { class: cls('sentryp'), cx: x, cy: y, r: 16 }))
  } else {
    g.appendChild(el('circle', { class: cls('range'), cx: x, cy: y, r: sentryR }))
    g.appendChild(el('circle', { class: cls('sentryp'), cx: x, cy: y, r: 26 }))
    g.appendChild(el('rect', { class: cls('barrel'), x: x - 6, y: y - 44, width: 12, height: 36 }))
  }
}

export function drawFoe(g: SVGElement, x: number, y: number, slow = false, spawn = false, hp = 0, maxHp = 0, flash = false) {
  const grp = el('g', {})
  grp.appendChild(el('path', { class: 'foe' + (slow ? ' slowed' : '') + (spawn ? ' spawn' : '') + (flash ? ' hit' : ''), d: `M${x - 22} ${y - 20}L${x + 22} ${y}L${x - 22} ${y + 20}Z` }))
  if (maxHp > 1) {
    const w = 44
    grp.appendChild(el('rect', { class: 'hpbg', x: x - w / 2, y: y - 34, width: w, height: 6 }))
    grp.appendChild(el('rect', { class: 'hpbar', x: x - w / 2, y: y - 34, width: w * Math.max(0, hp) / maxHp, height: 6 }))
  }
  g.appendChild(grp)
}

export function drawTracer(g: SVGElement, x1: number, y1: number, x2: number, y2: number, life: number) {
  g.appendChild(el('line', { class: 'tracer', x1, y1, x2, y2, opacity: Math.max(0, life / 0.35) }))
}

/** Static demo decoration for the start screen. */
export function drawStartDemo(svg: SVGElement, rocks: [number, number][], pts: [number, number][]) {
  drawMap(svg, rocks)
  drawRoute(svg, pts)
  for (const d of START_DEMO) drawTool(svg, d as Tool, 112, 170)
}
