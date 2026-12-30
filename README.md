# Lockdown

A one-minute tower-defense puzzle for the Cloud9 x JetBrains hackathon (Sky's The
Limit, Event Mini Game track). Place up to 3 tools on an original tactical map, lock
in, and watch the deterministic simulation play out live. Stop every attacker before
they reach the core.

![Gameplay](docs/screenshot-plan.png)

## How to play

1. Click **Play**. You get 45 seconds to place tools on the plan screen.
2. Pick a tool from the dock and click a grid cell:
   - **Barrier** — blocks one cell. Attackers reroute around it; sealing every route is rejected.
   - **Mist** — slows enemies to half speed inside its radius.
   - **Sentry** — fires at the nearest enemy within range every couple of seconds.
3. Click **Lock in** (or let the 45s clock run out) and watch the battle unfold in
   real time on the same map.
4. **Held** — every attacker stopped: 200 points per takedown, plus 150 for each
   unused tool slot. **Breached** — the core fell, no points.
5. Win and you can enter a 3-letter nickname on the local leaderboard. The result
   screen returns to the start after 30 seconds of inactivity.

Three levels with rising difficulty. Random placement loses — stacked sentries
over a mist zone is the pattern that wins. Every level is proven winnable by unit
tests, and a set of "naive" layouts is proven to lose.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # static build in dist/ (works offline after load)
npm test         # Vitest: determinism, placement rules, difficulty proofs
```

No backend, no accounts. Scores live in `localStorage` and the game degrades
gracefully if storage is unavailable.

## Tech

TypeScript + Vite + Vitest. The simulation is a pure, fixed-step (1/60s) engine —
the same `runSim()` produces the live playback on the plan map and the final
result, and identical placements always produce identical outcomes. All art is
original SVG. Developed in WebStorm (see [AI_SHOWCASE.md](AI_SHOWCASE.md) for the
AI-assisted development log).

## For judges

Open the hosted build (or `npm run dev`). A full round takes under a minute:
Play → place tools → Lock in → watch → result → leaderboard. Mouse-only, no
instructions needed. Works offline once loaded.

## License

[MIT](LICENSE)
