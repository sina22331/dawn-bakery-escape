# THE DAWN BAKERY — 3 Rooms, 48 Hotspots, 24 Clues, 12 Tools, 4 Locks, 16 Recipes

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![make.fun rank](https://make.fun/badge/best-escape-room-game-20261221-1600/sina22331/dawn-bakery-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![make.fun reward](https://make.fun/badge/best-escape-room-game-20261221-1600/sina22331/dawn-bakery-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

Locked in Grandma's bakery at sunrise, with the market fair opening outside
the arched window and Marmalade the cat watching like she locked the door
herself. The fair door wears **four locks** — a festival ribbon, a
token-fed keypad, a three-wheel glyph dial, and a golden lock — and every
answer is hidden in plain sight: on the chalkboard menu, in the bunting,
in the oven mural, and at the bottom of the honey pot.

## The bakery, quantified

- **3 rooms** — the Bakery, the Pantry, the Oven Nook
- **48 examinable hotspots** (16 per room), each with its own inspection card
- **24 clues** recorded in Grandma's journal as you find them
- **12 inventory tools** — ribbon scissors, rolling pin, long spoon, brass
  token, flour scoop, yeast jar, apricot jam, baker's twine, butter knife,
  oven mitt, magnifier, baker's peel — plus one golden key
- **4 locks** in a fair chain: snip the ribbon → wake the keypad with a
  token and the Pi Day code → turn the dial to the morning (sun, wheat,
  egg) → fish the golden key from the honey
- **16 recipe cards** to collect into the recipe book, 8 badges to earn
- Baker and cat in frame, sunrise fair through the window, drifting flour
  motes, procedural plucked-string ambience (optional, starts on click)

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). No network, no build step, no assets — every pixel and
sound is procedural.

- **Mouse / touch:** click anything to examine it; take tools, select one
  in the inventory bar, then click where to use it.
- **Keyboard:** `1/2/3` rooms, Tab / arrow keys cycle the 48 hotspots,
  Enter examines, Esc closes panels, digits type on the keypad, `H` hint,
  `J` journal, `P` help.
- **Hints:** Grandma offers three tiers per lock, only as strong as you
  ask for. Wrong codes earn a raised eyebrow, never a punishment. There is
  no timer — escape, then linger in free-morning mode to finish the book.

## Structure

- `game/src/data.js` — rooms, 48 hotspots, 24 clues, 12 tools, 16 recipes
- `game/src/art.js` — all procedural canvas painting (rooms, baker, locks)
- `game/src/puzzles.js` — the four-lock chain and tool combinations
- `game/src/audio.js` — procedural WebAudio music and effects
- `game/src/main.js` — input, HUD, inventory, panels, game loop
- `main.ts` — copies `game/` + `screenshots/` out and writes `dossier.json`

MIT licensed. Baked fresh for make.fun.
