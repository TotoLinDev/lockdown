# AI_SHOWCASE

Development log for Skydetour, called Lockdown until 2026-12-31 (Cloud9 x JetBrains hackathon, Event Mini Game
track). It records only what actually happened.

## Tools

- AI assistant: Claude (Anthropic). It wrote most of the code.
- JetBrains Junie, the coding agent, through its command line with the free Junie
  Lite model: the new name and the daily scoreboard.
- JetBrains: the project is a WebStorm project (`.idea/` is in the repository).

## 2026-12-30: first version

A 2D placement puzzle (place three tools, lock in, watch the run) was built in
the WebStorm project with AI assistance. Playtesting it, the author found it too
simple and without a distinctive idea.

## 2026-12-30: rebuild as Lockdown: Skyhold

The author asked for a tower defense game in the spirit of the open-source
Cinderwatch, and to delete the first version and start again. The old code is
still in git history.

Claude wrote the new version by editing files in its own Linux sandbox, not
inside a JetBrains IDE. Gameplay ideas came from Cinderwatch; code, art and
names are new.

What happened along the way:

- The AI commander first lost to the boss: it placed towers without accounting
  for enemies rerouting around them. Fixed by scoring each spot against the road
  as it would be *after* building, and by lowering the boss health and armor.
- Automated screenshots timed out under software rendering because the
  fast-forward test hook drew every simulated frame. The hook now skips drawing.
- Difficulty was adjusted with a script that lets the commander play each island
  under different health and gold settings. This is a rough guide only; it has
  not been balanced with human players yet.

## 2026-12-30: independent review

A second AI agent that had not written the code reviewed it and reported ten
problems, mostly ones that matter on a booth laptop: a paused game never reset,
AI-played runs could be saved to the leaderboard, a corrupt stored value
disabled it, selling before the last kill raised the score, pausing kept the
early-call bonus, swapping wall gaps could stall enemies, Enter repeated a
clicked button, and GPU buffers piled up across restarts. All ten were fixed and
rechecked with unit tests and a scripted headless browser.

Trying it in the author's Chrome also showed that automatic page translation
garbled the game's terms, so the page now opts out of translation.

## 2026-12-30: guided first battle

The author opened the game and did not know how to play it, and asked for a
step-by-step introduction like a commercial game has.

- A script searched the first island for a tower tile that makes the road swing
  away visibly and a wall tile that brings it back, so the lesson shows the
  game's main idea in two clicks. Unit tests lock both effects in.
- A simulated beginner that builds at random beside the road won at most 4 of 24
  games on the first island. Enemy health was lowered on all three islands; the
  same bot then won 17 of 24 on the first one after the lesson.
- The lesson was walked through with scripted mouse clicks at 1366x768 and
  1920x1080, along with wrong clicks, skipping, quitting and walking away.

## 2026-12-30: realistic islands, and two more lesson steps

After playing a full game, the author asked for two things: teach the speed
button and the AI button in the introduction, and make the map look realistic,
like Cinderwatch, instead of flat coloured blocks.

- The lesson now has the player speed the battle up, hand it to the AI, watch it
  build, and take control back.
- The ground, cliffs, rocks, trees, masonry and clouds were rebuilt with textures
  computed on the GPU. Cinderwatch's screenshots were used to see what was
  missing (surface detail, layered cliffs, warm light against cool shadow); no
  code or art was taken from it.
- The trail is tied to the game's main rule: when a tower makes creatures change
  their road, the paving moves with them.
- The first version ran at 41 to 49 frames per second on the author's Apple M3.
  Timing each step showed that anti-aliasing was being applied to every
  post-processing step. Applying it to the scene only gave about 70, faster than
  the plain version before it (43 on the menu).

## 2026-12-30: tall buildings, impact and sound

The author asked for tall 3D buildings, for vibration, and for sound and effects
that feel satisfying and relaxing.

- Added a citadel joined to the beacon by a bridge, a beacon tower, a stone gate
  around the rift, a ruined tower and drifting watchtowers. Bricks and roof tiles
  are drawn by shaders on simple shapes, which kept the frame rate at 61 to 73 on
  an Apple M3.
- Web pages cannot vibrate a laptop. Phones and gamepads get real vibration; on a
  computer the camera shake and low bass carry the impact.
- The sound was rewritten. Nobody had listened to it at this point, so it was
  checked by measurement: each sound was rendered offline and its loudness
  compared. The first mix had the music louder than the kills, which was reversed.
- Trying a phone-sized screen caught a serious bug in a new glow effect: it
  produced invalid numbers that spread through the bloom and turned the whole
  picture black. The cause was fixed and a guard added so that one bad pixel can
  no longer do that.

## 2026-12-30: vibration that can be felt

The author tried the published game on an Android phone: the sound was
satisfying, but nothing vibrated. The code had been sending vibrations, but as
short as 9 milliseconds, and each new one replaced the one still running, so a
kill could cut off a boss rumble. Pulses are now at least 35 milliseconds, small
events wait for bigger ones, and phones have a vibration button that buzzes as
proof when switched on or says so if the browser cannot vibrate. Seven unit tests
cover these rules.

## 2026-12-30: WebStorm runs the tests and inspects the project

At the author's request, Claude operated WebStorm on the author's Mac by mouse
clicks, with the author approving screen control each time.

- Two shared run configurations were added in `.run/`. **Unit tests** was started
  with WebStorm's Run button: 31 tests passed. After the second review the run was
  repeated on the finished code: 36 tests passed.
- WebStorm's inspections were read file by file in the Problems panel, then run
  once on the whole project with Inspect Code (174 items, 103 of them spelling
  hints such as hex colors and shader words).
- What they found and what was done: two invalid `font` declarations in the
  stylesheet, which had made the card numbers and the initials box fall back to
  the wrong typeface (fixed); an exported function nothing used (removed); two
  needless multiplications and a redundant variable (simplified); seven fields
  that never change (now `readonly`); a few misspellings (corrected).
- Left alone: "duplicated jQuery selector" warnings, because `$` in this project
  is a small helper and not jQuery, and "unused property" on the development
  hook, which is stripped from the published build.

## 2026-12-30: second independent review

A separate AI agent reviewed everything added since the first review: the lesson,
sound, vibration, visuals and touch input. It reported eleven problems, each with
steps to reproduce. The ones a booth visitor would have met:

- Walking away at the AI step of the lesson left the game stuck there for good.
- The AI step usually showed nothing, because the battle had already paused.
- Clicks passed through the gaps in a wooden tower and could buy another tower
  behind it.
- If the graphics chip reset, the island stayed black until a reload.
- Every move of a building preview rebuilt its shaders.
- The automatic resolution could go down but never up again.

All eleven were fixed. The scenarios were then replayed by script in a headless
browser, and the resolution rules got their own unit tests.

A last measurement in Chrome on the author's Mac found one more: the first
building preview froze the game for up to 0.29 seconds, because a graphics chip
finishes a shader only when it first draws with it. Every model is now drawn once,
out of sight, while the menu is showing; the same frame takes under 2 ms.

Also added: a bundled open typeface, because the previous one exists only on
Apple computers; pictures in the README; a link preview; and a sign asking phone
players to turn the phone sideways.

## 2026-12-30 and 31: crowds, impact and an AI that fights early

The author played on and asked for three changes in turn: more creatures and
more satisfying kills, as in Cinderwatch; an AI that builds in front and in the
middle instead of only at the beacon; and tougher creatures.

- A battle went from 174 creatures to about 1,080. Creatures, towers and shots
  are now drawn in shared batches: with 134 to 142 creatures on screen the game
  ran at 65 to 69 frames per second in Chrome on the author's Mac.
- Coins spill out of fallen creatures and fly to the purse, blasts throw bodies
  through the air, and hits flash and push.
- Measuring the author's complaint about the AI confirmed it: in the first wave
  all its towers stood in the last third of the way. It now spreads its gold over
  three belts. Its path finding was rewritten with a heap; 600 random boards gave
  the same roads as before.
- Late creatures used to fall within 0 to 2 seconds of the first hit (median).
  Health is now set per wave, and they last 4 to 11 seconds.
- The author found that "How to play" always jumped to the first island. Each
  island now has its own lesson.
- The author played the result and confirmed the difficulty.
- Checked against the category description ("quick rounds"), a battle of eight to
  nine minutes was too long. Each island now has five waves instead of eight and
  takes about five to six minutes at normal speed.

## 2026-12-31: a new name and a daily scoreboard, by Junie

A check against the official rules found that both words of the old name were
already used by other games, so it had to go. The author chose "Skydetour".
Two jobs were given to JetBrains Junie. Claude wrote the task descriptions, which
are kept in `.junie/tasks/`, and started Junie from the command line on the
author's Mac, signed in with the author's JetBrains account. Project rules for
Junie are in `.junie/AGENTS.md`.

- **Rename.** Junie changed 12 files: title, start screen, package metadata,
  license holder, storage keys and the word "gate" in place of "rift". It ran the
  type check, the tests and a build, then searched for leftovers and explained
  each one. The change needed no corrections.
- **Daily scoreboard.** The start screen now shows today's best scores, so people
  passing the booth see a score to beat. Junie worked out which scores to keep
  (the five best ever plus the five best today), handled old and broken data, and
  added five tests. It could not try the result in a browser and said so.
- Claude read both changes line by line and then tried them in Chrome: an empty
  board, saving initials with the keyboard, a score that makes only today's list,
  and broken stored data. Nothing had to be fixed.
- In WebStorm 2026.3, the **Unit tests** configuration passed all 50 tests and the
  Problems view reported no errors in the project.

What helped: a short list of what must not change. Junie stayed inside it both
times, and its report of what it had not checked showed where to look next.

## 2026-12-31: the demo video, and a bug it uncovered

Claude filmed and cut the demo video from the running game. A script steps the
game frame by frame in Chrome, moves a drawn pointer, clicks the real buttons and
records the game's own sound; the cut is made with Remotion. The author reviewed
each part and asked for a faster lesson and captions without a dark bar.

- The battle that ends on the score screen had to be played without the game's AI,
  because battles it plays are not ranked. Repeating the AI's moves with mouse
  clicks failed at first: late in a battle, two to seven free cells or buildings
  per island were completely hidden behind taller towers and could not be clicked.
- `View.pick` now gives such a cell its own spot on the screen. Checked in Chrome
  on all three islands: no unreachable cells left, and a click on the middle of a
  visible tower still selects that tower. All 50 unit tests pass; they do not
  cover this function.
- The narration is an AI voice: Kokoro-82M (Apache 2.0), run on the author's Mac.
  A speech recognizer wrote down every line again, alone and in the finished mix,
  and the words matched the script.

## 2026-12-31: one round in under three minutes

The category asks for a session that is ideally under three minutes; a battle took
five to six. The author asked for one island to fit into that time.

- Measured first: of about 300 seconds, 94 were spent waiting for the next wave and
  80 to 98 on the last wave, mostly following two slow bosses.
- Now three waves instead of five, shorter pauses, and both bosses early in the
  last wave. The first attempt broke two tests written after earlier feedback from
  the author: with more gold, the towers killed 90% of the creatures on Amber
  Shelf near the gate. Health and gold were tuned again until the fight reached the
  middle of the island; the limits in those tests stayed as they were. "Late
  creatures" there now means the last wave, no longer the last two.
- The search used a throwaway simulation of the engine: the AI commander at five
  thinking speeds, and simulated visitors who build at random near the road.
- It also showed that the old AI lost Amber Shelf when it thought 1/60 second
  slower. A new test plays every island at five thinking speeds and checks the time.
