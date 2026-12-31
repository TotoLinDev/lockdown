# Guidelines for Junie

A 3D tower defense for an event booth. TypeScript, three.js, Vite, Vitest. No framework.

## Layout
- `src/engine/`: the simulation. Deterministic, no DOM, no randomness. Tuning is in `data.ts`.
- `src/view/`: draws the game with three.js. It reads the game and never changes it.
- `src/main.ts`: screens, input and the main loop. `src/storage.ts`: everything kept in the browser.
- `tests/`: Vitest.

## Rules
- Make the smallest change that does the task. Do not reformat or rename anything else.
- Do not change tower, creature or wave numbers. The balance is final.
- No new dependencies, images, fonts or sound files.
- The interface is in English. Add no helper labels or explanations; layout should speak for itself.
- The game must keep working when `localStorage` is blocked or holds broken data.
- Do not use names, terms or art from other games.
- Do not edit `AI_SHOWCASE.md`, `PROJECT_STATUS.md` or `RULES.md`.
- Do not commit or push. The author reviews and commits.

## Before you finish
Run `npx tsc`, `npx vitest run` and `npm run build`. All three must pass. Report what you ran and the result.
