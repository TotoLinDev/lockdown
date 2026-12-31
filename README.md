# Skydetour

**Play it now: https://totolindev.github.io/skydetour/** (best on a computer with a mouse; also runs on a phone held sideways)

![Dawn Reach under attack](docs/dawn.jpg)

A 3D isometric tower defense for a walk-up event booth, built for the
Cloud9 x JetBrains "Sky's The Limit" hackathon (Event Mini Game track).

Creatures pour out of a gate and march on your beacon across a floating island.
They do not follow a fixed track: **they take the road that is under the least
fire.** Every tower and wall you place redraws that road, and a dotted line shows
the new one before you commit.

| Amber Shelf | Storm Crown |
|---|---|
| ![Amber Shelf](docs/amber.jpg) | ![Storm Crown](docs/storm.jpg) |

## Play

- A guided first battle teaches the rules one action at a time; replay it with
  **How to play** on any island
- Under three minutes a battle: 3 waves per island, two bosses in the last one
- 3 islands: Dawn Reach, Amber Shelf, Storm Crown (two gates)
- 4 towers with 3 levels each, plus walls to bend the road
- 8 kinds of enemy, including flyers that ignore walls and healers; about
  four hundred and fifty creatures in a full battle, over 150 on screen at once
- Call the next wave early for bonus gold
- AI commander: watch it play from the menu, or switch it on mid-battle
- The paved trail follows the creatures' real road; where they stop walking,
  the grass grows back
- Kills play a rising scale in tune with the background music; explosions flatten
  the grass, creatures shatter into rubble, coins fly to your purse
- Vibration on phones that support it and on connected gamepads
- Local top scores, with today's best on the start screen; the game returns to the
  menu when left idle

| Tower | Cost | Role |
|---|---|---|
| Ballista | 40 | Fast, single target, hits air |
| Mortar | 75 | Splash damage, ground only |
| Arc Spire | 90 | Chain lightning, ignores armor |
| Rime Obelisk | 60 | Slows everything in range |
| Wall | 10 | Bends the road (cannot seal it) |

## Controls

Mouse to pick and place. On a touch screen, hold to see the building and the new
road, lift to build. Keyboard shortcuts:

| Key | Action |
|---|---|
| `1`–`5` | Pick Ballista, Mortar, Arc Spire, Rime Obelisk, Wall |
| `U` / `X` | Upgrade / sell the selected tower |
| `Space` | Send the next wave |
| `Tab` | Change speed |
| `P` | Pause |
| `C` | AI commander |
| `M` | Mute |
| `Esc` | Deselect |

Selling gives a full refund during the build pause in which the tower was
placed, and 70% afterwards. Walls cannot be sold while a wave is running.
Pausing during a build phase gives up that wave's early-call bonus, and runs
that used the AI commander are not entered on the leaderboard.

## At a booth

- One link in a full-screen browser is the whole setup; no server or account
- Nobody playing: the menu shows the AI defending the chosen island
- Walked away: an unfinished game returns to the menu after two minutes, a score
  screen after 30 seconds, and the next visitor gets the lesson again
- A visitor learns the game inside the battle they then play
- Once loaded, it no longer needs the network
- The top scores live in that browser; clearing the site's data resets them

## Run it

Requires Node.js 18 or newer and a browser with WebGL 2.

```bash
npm install
npm run dev      # development server
npm test         # unit tests
npm run build    # production build in dist/
npm run preview  # serve the production build
```

WebStorm picks up two shared run configurations from `.run/`: **Play** starts
the game, **Unit tests** runs the tests.

## How it works

- `src/engine/` is a pure, deterministic fixed-step simulation with no DOM.
  Ground enemies follow a Dijkstra flow field whose step cost grows with the
  damage covering each tile, so the road shifts as defenses change.
- `src/view/` renders the engine state with three.js. Towers, creatures, islands
  and effects are all generated in code; `textures.ts` paints the grass, soil,
  stone and paving on the GPU when an island is first visited, and
  `buildings.ts` lays the citadel, bridge and towers. If the frame rate
  stays low, the renderer lowers its resolution by itself.
- `src/tutorial.ts` lists the steps of the guided first battle. It runs inside a
  real game that simply carries on when the lesson ends.
- `src/audio.ts` synthesizes every sound and the music with the Web Audio API. There are no
  image, model or audio files in the game.
- `tests/` covers pathing, building rules, gold, determinism, the lesson and the
  vibration rules, and checks that the AI commander can clear every island while
  an empty field loses.

## JetBrains tools

- **Junie** gave the game its current name and wrote the daily scoreboard with its
  tests. Its project rules and both task descriptions are in `.junie/`.
- **WebStorm** runs the unit tests from a shared run configuration. Its inspections
  found two broken font rules, an unused function and several smaller faults.

The full development log is in [AI_SHOWCASE.md](AI_SHOWCASE.md).

## Credits

- Gameplay inspired by [Cinderwatch](https://github.com/kevintngo/cinderwatch)
  by kevintngo (MIT). No code, art or other assets were copied.
- 3D rendering: [three.js](https://threejs.org/) (MIT).
- Typeface: [Jost](https://github.com/indestructible-type/Jost) (SIL Open Font
  License, `src/fonts/OFL.txt`).

## License

[MIT](LICENSE)
