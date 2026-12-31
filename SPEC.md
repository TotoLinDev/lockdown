# Skydetour specification

Numbers live in `src/engine/data.ts`; this file holds only rules and acceptance criteria.

## Goal
Someone walking past a booth understands the game at once, plays a round and wants another. Category: Event Mini Game.

## Core
- Floating islands on a grid. Creatures come out of a gate and march on the beacon, which has 40 health
- **Signature rule: walkers take the road under the least fire.** Every tower or wall redraws the road; the new one is previewed before placing
- The road can never be sealed, and nothing can be built under a creature
- Flyers go straight for the beacon and ignore walls
- Pace: many slow creatures that push deep into the defense. The first wave is easy; the third has 4.6 times its health. Plenty of starting gold, cheap towers and a large bonus between waves. About four hundred and fifty creatures a battle, over 150 on screen late on
- One island is one round: three waves, two bosses in the last one, under three minutes even if no wave is called early
- 20 seconds to build before the first wave, 10 before the others; calling a wave early pays 2 gold per second left
- A tower built in the current pause sells for its full price, otherwise for 70%
- Walls cannot be sold during a wave, so walkers cannot be kept pacing between two gaps
- Pausing during a build phase forfeits that wave's early bonus
- Towers count at resale value in the final score, so selling up at the end gains nothing
- Battles that used the AI commander are not ranked

## Content
- Towers: Ballista, Mortar (ground only), Arc Spire (chains, ignores armor), Rime Obelisk (slows), Wall
- Creatures: Drifter, Skitter, Bulwark, Splitter, Mote, Gale Ray, Mender, Tempest
- Islands: Dawn Reach, Amber Shelf, Storm Crown (two gates)
- AI commander: plays behind the menu and can be switched on or off in a battle. It spreads its gold over three belts along the road, always strengthens the weakest one, covers every gate, builds up to about 28 towers and then only upgrades

## First lesson
- Starts by itself the first time Play is pressed on the first island; How to play repeats it on the chosen island; it can be skipped at any time
- Runs inside a real battle, which carries on when the lesson ends
- Steps: gate and beacon, pick a Ballista, place it by the road, see the road move, pick a Wall, close the way around, send the wave, see kills pay gold, select the tower, upgrade it, change speed, let the AI play, take over again
- Trying the AI in the lesson does not cost the player a ranking; afterwards speed is 1x and the AI is off
- Each step allows only the action it teaches; the battle waits while text is read
- New creatures are introduced in the build phase before they appear
- After the game resets itself, the next visitor is taught again

## Screens
- Start: title, island choice, Play, today's five best scores; the AI fights in the background
- Battle: health and gold top left, wave and arrivals top center, AI, speed, pause, sound and exit top right, towers at the bottom; clicking a tower offers upgrade and sale
- End: Held or Breached, score, local top scores, initials, next island or again, menu
- No labels beyond what is needed; English only

## At the booth
- Returns to the start screen after 30 seconds on the end screen, or 120 seconds without input in a battle (paused battles included, battles the AI is playing excluded), and selects the first island
- Shortcuts are off while initials are typed
- Scores stay in the browser; the game runs without storage

## Look
- Realistic ground, rock, wood and metal, all generated in code; no image or model files
- A citadel, a beacon tower and stone gates that take up no building space
- The paved trail follows the road creatures really walk; abandoned stretches grow over
- The grid shows only while placing
- Smoothness first: resolution drops when the frame rate stays low, and returns if that did not help
- Creatures, towers and shots are drawn in shared batches; shaders are prepared before the battle

## Feel and sound
- Hits flash, squash and push; survivors of a blast are thrown up, and creatures killed by one fly and break on landing
- Coins spill, bounce and fly to the purse, about one per gold piece, at most 8 per creature and 70 per boss
- Brief slow motion when one blow fells six or more, at most every five seconds; small shakes fade when they come one after another
- Only armored creatures and bosses show health bars
- All sound is synthesized in one key; quick kills climb the scale
- Vibration on phones that allow it and on gamepads, at least 35 ms per pulse
- Touch: hold to preview, lift to build, second finger cancels; phones held upright are asked to turn
- With reduced motion set: no shake, no slow motion, no flying coins

## Acceptance
1. `npx tsc`, `npm test` and `npm run build` pass
2. Complete at 1366x768 and 1920x1080, without scroll bars
3. The AI holds every island within three minutes; building nothing loses every island
4. A whole battle can be played with mouse or keyboard
5. No console errors

## Not included
Online scores, accounts, upright phones, third-party art or audio.
