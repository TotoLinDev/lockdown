[![Skydetour: every tower you build redraws their road](docs/hero.jpg)](https://totolindev.github.io/skydetour/)

<h2 align="center"><a href="https://totolindev.github.io/skydetour/">▶ Play now in your browser</a></h2>
<p align="center">Free, no download, no account. One round takes about three minutes.</p>

## They never take the road you guarded

![A tower goes up and the whole column swings around it](docs/road.webp)

Creatures pour out of a gate and march on your beacon. They are not on rails:
**they take the road under the least fire.** Put up a tower and the whole column
swings around it. Close that way with a wall and they must walk past your tower
after all. A dotted line shows the new road before you pay for it.

## Three islands, one round each

| Dawn Reach | Amber Shelf | Storm Crown |
|---|---|---|
| ![Dawn Reach](docs/dawn.jpg) | ![Amber Shelf](docs/amber.jpg) | ![Storm Crown](docs/storm.jpg) |

Pick any island, hold three waves, get a score. Nobody has to finish all three.

- **Huge crowds.** About four hundred and fifty creatures a round, over 150 on
  screen at once, and two bosses in the last wave
- **Every hit lands.** Explosions flatten the grass, creatures shatter into rubble,
  coins fly to your purse, and kills play a rising scale in tune with the music
- **Learn by doing.** The first battle teaches one action at a time, then simply
  carries on
- **Beat today's best.** The day's top scores wait on the start screen
- **Never an empty screen.** An AI commander defends the island while nobody plays,
  and you can hand it the controls mid-battle
- **All made of code.** Islands, creatures, sound and music are generated; there is
  not a single image, model or audio file in the game

Best on a computer with a mouse; also runs on a phone held sideways. Built for the
Cloud9 x JetBrains "Sky's The Limit" hackathon (Event Mini Game track).

## Your defenses

| Tower | Cost | Role |
|---|---|---|
| Ballista | 40 | Fast, single target, hits air |
| Mortar | 75 | Splash damage, ground only |
| Arc Spire | 90 | Chain lightning, ignores armor |
| Rime Obelisk | 60 | Slows everything in range |
| Wall | 10 | Bends the road (cannot seal it) |

Every tower has three levels. Eight kinds of creature test them, including healers
and flyers that ignore walls.

## Controls

Mouse to pick and place. On a touch screen, hold to see the building and the new
road, lift to build. Keyboard shortcuts:

| Key | Action |
|---|---|
| `1`–`5` | Pick Ballista, Mortar, Arc Spire, Rime Obelisk, Wall |
| `U` / `X` | Upgrade / sell the selected tower |
| `Space` | Send the next wave; early pays bonus gold |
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
