# AI_SHOWCASE

Development log for Lockdown (Cloud9 x JetBrains hackathon, Event Mini Game track).
This file records what actually happened while building the project with AI-assisted
JetBrains tooling — prompts used, problems hit, and how they were solved.

## Setup

- Editor: WebStorm (JetBrains AI Assistant available in IDE)
- Stack: TypeScript, Vite, Vitest. No backend; static hosting planned.

## 2026-12-30 — Project scaffolding + engine (PLAN step 5, tasks 1–3)

### What was done

1. **Scaffolded the project** (package.json, tsconfig, vite.config.ts, index.html,
   `src/engine/`, `src/` UI modules) from the approved clickable prototype
   (`design/prototype.html`).
2. **Extracted a deterministic simulation engine** into pure modules:
   `src/engine/types.ts`, `pathfind.ts` (BFS route + placement legality),
   `sim.ts` (fixed-step 1/60s simulation), `levels.ts` (3 levels).
3. **Unit tests** (`tests/engine.test.ts`, Vitest): determinism (same placement →
   same result), path-sealing rejection, "every level has a winning placement",
   and "naive placements must lose" per level.
4. **Difficulty balancing** — the interesting part, done with exhaustive search scripts.

### How balancing was done

The design goal: *randomly* placing 3 tools must lose; thinking wins. To prove both
sides, I wrote throwaway tsx scripts that brute-forced placements against
`runSim()`:

- Sweep all barrier/mist/sentry combinations per level to check whether ANY
  placement wins (spec requires every level to be winnable).
- Sweep "naive" candidates (sentries spread evenly, clustered near spawn,
  barriers without a kill zone) to confirm they lose.

Prompt that drove this step (user's words):
> 调整难度，让随便摆会输、动脑摆才能赢，并用单元测试证明每关有赢法。

### Problems hit and fixes

1. **My first "naive" placement (3 sentries spread along the path) actually WON** —
   spread sentries happen to cover almost the whole route. Fix: redefined naive
   layouts to what a new player would really do (scatter to corners, cluster in one
   blob, barriers-only) and re-verified each loses on every level.
2. **Level 1 had zero winning placements** in the exhaustive sweep (5 foes × 2 HP
   exceeded a single sentry's damage window). Fix: found that *stacking* two
   sentries so their fire converges on slowed foes wins (sentries (7,2)+(7,3) +
   mist (5,4)); that insight became the core strategy the game teaches.
3. **Level 3 (9 foes, HP 3) was unwinnable with any 3-tool layout.** Fix: tuned it
   down (foeHp 2, shotEvery 1.8, spawnGap 0.8) and re-swept; win = layered sentries
   (0,3)+(1,6)+(2,4). All tuning is now locked by tests, not by memory.
4. **A full 3-cell sweep (~76k sims) overran a 10-minute shell timeout**; killed it
   and switched to a background task + narrower sweeps near the route. Lesson:
   bound the search space before brute-forcing.

### UI + verification

- Ported the prototype UI to `src/game.ts` (screens, placement with ghost preview,
  live battle playback, results + localStorage leaderboard).
- Verified end-to-end with Playwright (headless Chromium): full flow start →
  placement → lock-in → live playback → result, empty/loaded leaderboard, save,
  advance to level 2, zero console errors.
- `npx tsc` clean; `npx vitest run` 17/17 passing.

### False alarm worth remembering

Playwright first reported the winning placement only scoring "Defense 4" in-browser.
After ~20 minutes of debugging (MutationObserver shot counters, sim state dumps) the
cause was in the **test script, not the game**: the script's manual
coordinate math ignored SVG letterboxing, so clicks landed one cell off
((8,2)/(8,3) instead of (7,2)/(7,3)). Fix: dispatch clicks through the page's own
`getScreenCTM()` conversion. The engine itself was deterministic and correct the
whole time.

## 2026-12-30 — Polish round (PLAN step 5 wrap-up)

- Verified both required resolutions (1366×768, 1920×1080): no scrollbars, map and
  dock fully visible, clock ticking. Used Playwright `getBoundingClientRect` checks.
- Verified the two "boring" timers for real (45s auto-lock-in → breach result with
  no tools; 30s idle on result → back to start screen). First attempt used a 30s
  waitForFunction timeout against a 45s timer — simply raise the timeout; not a bug.
- Polish added: verdict text colored (teal Held / pink Breached), foe spawn
  scale-in animation, core pulse effect on breach, all respecting
  `prefers-reduced-motion`.
- Unit tests still 17/17; `npx tsc` clean; full browser flow re-verified, zero
  console errors. Committed.

## 📸 Screenshot moments (for the submission video)

Good moments to capture now or later from `npm run dev`:

1. **Start screen** — title over the tactical map backdrop (1920×1080).
2. **Plan screen with a 3-tool placement + ghost preview** — shows the placement UX.
3. **Mid-battle frame** — foes advancing, one slowed (teal) inside mist, a purple
   sentry tracer line visible. This is the money shot for "live simulation".
4. **Result screen, Held, score + leaderboard with your entry highlighted.**

## Where JetBrains tools were used

- WebStorm as the IDE for all TypeScript/Vitest work (this repo, `.idea` committed).
- WebStorm's built-in test runner UI for `tests/engine.test.ts` (Vitest) — used to
  re-run the balance suite after each tuning change.
