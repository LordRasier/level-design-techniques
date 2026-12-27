# Pixel Hop Twins · Layout study 01

[Play the offline comparison](Pixel-Hop-AB.html) · [Original game by stm1978](https://github.com/stm1978/retro-platformer/tree/9835295888c7cb8afa795ca2a31707a65167c2ea)

**Design question.** Can the first enemy still matter if the player has time to read the gap? Can the level reward a higher route and forgive a short landing using only existing tiles?

## Try it before reading the results

1. Choose **02 Skyward Peaks**. Press **1** for A, then **Enter** without moving. Use **Replay my inputs on B** to see the other map respond to that exact interval. The replay stops when the original recording ends. Press **2** and **Enter** to watch B for longer.
2. Try reaching the flag three times on each layout. Use **← →** or **A D** to move and hold **Space** for height. **R** restarts with three lives. **P** pauses. Switch layouts with **1** and **2**. The best-distance bars and latest attempt per level stay in this tab until reload.
3. On **01 Crystal Caverns**, reverse the order and play B first. Check where you land on the last gap. **Watch a clean run** demonstrates one verified path through the active map. **See the level diagnosis** reveals both maps after a first impression.

**What to compare.** Did you have time to plan the first jump? Did the safer approach make the hopper too easy to bypass? Could you deliberately take the high route for gems? A longer run alone does not answer those questions.

## What the skill diagnosed

The changes apply four techniques from *level-design-techniques*. Grid coordinates below start at the top left, counting from zero. Both levels remain 60 × 12 tiles.

| Technique | Original layout | Terrain edit in B |
| --- | --- | --- |
| 45 · First contact distance | A ground patrol can reach a stationary player before the first jump. | Lower a three-tile strip by one row. The existing patrol now turns below the start. Its spawn, speed and logic stay fixed. |
| 13 · Jump margin | The first high landing also carries a hopping enemy. Several later jumps repeat that demand. | Add a four-tile intermediate step and extend later one-way platforms toward the approach. The player can land before committing to the upper lane. |
| 21 · Recovery ledge | The last gap in Crystal Caverns has no intermediate foothold. | Add two one-way tiles at columns 49–50 on row 9. The verified B route uses them. Removing only those tiles makes that same run fall on step 446. |
| 29 · Optional challenge | Four Skyward Peaks gems share solid cells on row 5 at columns 14, 16, 42 and 44. | Lower their two solid platforms to row 6. The high route now passes through the unchanged gem positions. The B route collects all four. |

**Control.** A uses the two original JSON files. B changes 16 terrain cells in Crystal Caverns and 32 in Skyward Peaks. All other level fields, enemy and item placements, spikes and flags are identical. Both layouts use the original player, collision, camera, enemies, scoring, fixed 60 Hz simulation, sound effects and drawing code. A shared local interface replaces the web loader, waits for input at each start, and adds level selection, restart, recording and playback. Active play begins with movement, a jump or Enter.

**Retained issue.** In the original game a lethal side contact can cost two lives in one update. In `public/src/game.js`, `_checkEnemyCollisions()` calls `_loseLife()`, then `_updatePlaying()` sees the dead player and calls it again. This remains in both versions. Geometry reduces exposure at the start but the same hit elsewhere can still cost two lives.

## Measurements

| Level | A · idle first hit | B · idle after 5 s | A · first crossing | B · first crossing |
| --- | ---: | ---: | ---: | ---: |
| Crystal Caverns | 43 steps · 0.72 s · 1 life left | 3 lives | 491 / 4,536 | 762 / 4,536 |
| Skyward Peaks | 13 steps · 0.22 s · 1 life left | 3 lives | 3 / 4,536 | 530 / 4,536 |

**First crossing.** Each test holds right for up to 183 simulation steps, stopping at death. A pass requires being alive and grounded with a solid tile under the player's center at or beyond column 14 in level 1 or 12 in level 2. Standing on a one-way ledge alone does not count. A later death does not erase a crossing. Idle tests run separately, for up to 300 steps from active play.

The same grid schedules three jumps. First press at step 0–40 in steps of 2, held for 4, 12 or 24 steps. Second press 30–72 steps later in increments of 6, held for 8, 16 or 24 steps. Third press 34, 44 or 54 steps after the second, held for 20 steps. That gives 4,536 timing combinations per condition. These counts measure tolerance to that input set. They cannot predict a human completion rate or enjoyment.

| First crossings out of 4,536 | A | Lower patrol floor only | Landing changes only | Both | B including reward edit |
| --- | ---: | ---: | ---: | ---: | ---: |
| Crystal Caverns | 491 | 670 | 492 | 762 | 762 |
| Skyward Peaks | 3 | 0 | 272 | 530 | 530 |

**Why the combination matters.** In Skyward Peaks, the lower patrol lane alone protects the spawn but loses the three successful timings from A in this grid. It changes the run-up. Combining it with the low step produces 530 successful timings. The reward edit targets the upper route and leaves the first-crossing count unchanged. The tradeoff is a gentler opening that may reduce pressure for experienced players.

**Full routes.** Separate search found one deathless route per layout and level. They reach the flag in 547 and 502 steps for Crystal Caverns A and B, and 507 and 502 for Skyward Peaks A and B. All four retain three lives without using a double jump. The browser tests compare position to two decimal places, score, state and lives on each step against the unbundled engine using both keyboard events and the built-in replay. These routes demonstrate feasibility, with no claim of optimality.

## Source and reproducibility

The HTML runs directly from disk with no installation. The companion source archive contains the upstream game files under `public/`, including `LICENSE` and `README.md`. The original code is MIT © 2026 stm1978. The author releases the original sprites, audio and levels under CC0. Upstream commit `9835295888c7cb8afa795ca2a31707a65167c2ea`. The original package manifest is omitted. The archive has its own development manifest and the upstream Git tree for verifying the 16 downloaded files.

To reproduce with Node 24, run the following from the extracted directory. The final two commands use the versions of esbuild and Playwright in `package.json` and a local Chrome installation. The route files and results are already included.

```sh
node redesign.cjs
node solve.cjs A
node solve.cjs B
node check.cjs
node experiment.cjs
node build.cjs
node browser.cjs
```

`results.json` contains the measurements. `path-*.json` stores step-by-step inputs. `B/level1.json` and `B/level2.json` are the only redesigned game data.
