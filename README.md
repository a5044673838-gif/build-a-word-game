# build-a-word-game

[![u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/a5044673838-gif/build-a-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/a5044673838-gif/build-a-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Ladder Rush** — a word-ladder race. Climb from a start word to a target
word by changing exactly one letter per step, every step a real word, against
the clock. Five ladders a game, words growing from 3 to 5 letters.

The twist that makes it a sprint, not a puzzle: one rung of every ladder is
golden and pays double, you get one letter-swap per ladder (tap two
neighbouring tiles to trade places — it must still be a word), hints cost
points, and solving ladders in a row grows a streak multiplier (x1.25, x1.5,
x2). Every guess is checked against the game's own hand-picked wordbook.

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the kit's `buildDossier`.

## Run it

```sh
node serve.ts
# open http://localhost:8080 — type a word + Enter to climb, H for a hint

mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/game, out/screenshots and out/dossier.json
```
