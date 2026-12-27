# Pixel Hop Twins · Three layouts

[Open the offline game](Pixel-Hop-ABC.html) · [Upstream game by stm1978](https://github.com/stm1978/retro-platformer/tree/9835295888c7cb8afa795ca2a31707a65167c2ea)

## First play

Select a level at the top. Press **1** for A (original), **2** for B (revised terrain), or **3** for C (exploration). Move with the arrows or A and D. Hold Space to jump higher. P pauses, R starts fresh, M toggles sound and Enter starts without moving or advances a completed level.

1. Play B until the first clear or three attempts. Switch to C and aim for the flag first. Reverse that order in the second level.
2. In C, try beating your clear score. Each level has one hidden set of four gems. A gem away from the main line is an invitation to explore. The panel tracks your best set collected in one attempt for each level, even if you subsequently fall. Four in one attempt completes that set.
3. Use **Replay inputs** and choose the destination to test the same movement and jump timings on another layout. After a level transition, select the previous level to recover its recording. A recording ends at the last input or first outcome. A replay never affects your records.

The game runs from a local file. The last attempt per level and records stay in memory until reload. The score in the original HUD can carry across lives or levels. The comparison panel counts only the points earned during a single successful attempt.

**Spoilers below.** The route selector in C offers Direct, High route and Secret. **Watch route** plays a verified demonstration. **Reveal maps & diagnosis** shows the entire level.

## How the routes work

A and B preserve their existing maps. C uses B as the control and adds 12 rows of headroom in both levels. All original coordinates move down by exactly 12 rows. The game code, starting inventory, jump, acceleration, enemy behavior, camera logic, collision, scoring and time limits stay fixed. The original camera follows the new vertical space. The player sees more of the upper route as they climb. New tiles, spikes and 12 new standard gems per level are confined to the upper areas. No new controls or powers are required.

- **Crystal Caverns** uses a switchback. From the approach to the second hopper, jump left to the single gem beside the spikes. Climb right. Cross the upper gap for a more valuable route or turn left again into the recessed crystal pocket. Walk to the open edge to jump out from under the roof. Both upper routes return to the lower path before the last hopper and final gap.
- **Skyward Peaks** uses narrow summits. From the ledge above the prism, climb back toward the lone gem, then take the two high steps. From the saddle between the spikes, a full jump right reveals a higher step. Turn back toward the peak. Return down the right side to rejoin the route before the last patrol.

The design uses **29 Optional challenge**, **30 Secret clue** and **34 Split-level routes** from level-design-techniques. The approach gem enters the camera on the verified direct route. None of the four stash gems enter that view. The higher route changes the encounter sequence and can bypass a local enemy. The tradeoff is an extra climb with direction changes and spike exposure. The original side-contact bug can still cost two lives on all layouts.

## Route checks

All ten demonstrations reached the flag with three lives. The six C demonstrations use no double jump. Each route below starts with a fresh score. Gems give 100 points and enemy stomps give 200, so the score difference can include both.

| Level | C route | Steps at 60 Hz | Gems | Stomps | Points |
| --- | --- | ---: | ---: | ---: | ---: |
| Crystal Caverns | Direct | 502 | 11 | 2 | 1,500 |
| Crystal Caverns | High | 649 | 16 | 1 | 1,800 |
| Crystal Caverns | Secret | 888 | 22 | 2 | 2,600 |
| Skyward Peaks | Direct | 502 | 10 | 0 | 1,000 |
| Skyward Peaks | High | 654 | 18 | 0 | 1,800 |
| Skyward Peaks | Secret | 815 | 22 | 0 | 2,200 |

**Direct comparison.** The two B input recordings clear C without changes. At every step, player positions relative to the original floor and enemy states match within 0.01 pixel, as do lives and score. Shifting one jump at a time by up to eight steps and varying hold length by up to six produced 505 distinct schedules in Crystal Caverns and 541 in Skyward Peaks. B and C agreed on all 1,046 outcomes. Respectively 176 and 229 schedules reached the flag in each layout.

**Risk check.** Single jumps in the upper demonstrations were often more tolerant of timing changes than jumps on the direct route. For example, the Crystal Caverns high route cleared on 397 of 757 single-jump schedules. The direct recording cleared on 176 of 505. This test holds every change of direction fixed. It also recorded 89 and 72 deaths near upper spikes on the two high routes.

A second test independently moved every jump and directional transition by up to 1, 2, 3 or 4 simulation steps, keeping each channel in order. It ran 256 deterministic trials per range and route, with up to 30 trailing steps. The table counts flag arrivals, whether or not every bonus was collected.

| Level | B direct | C direct | C high | C secret |
| --- | ---: | ---: | ---: | ---: |
| Crystal Caverns | 31 / 1,024 | 31 / 1,024 | 18 / 1,024 | 14 / 1,024 |
| Skyward Peaks | 46 / 1,024 | 46 / 1,024 | 33 / 1,024 | 18 / 1,024 |

The detours took longer and tolerated fewer full-sequence errors in aggregate. These are checks of specific input sequences. They cannot establish a player's difficulty or rule out every shortcut, especially with the prism. An uncoached playtest is needed to judge whether the clues invite exploration.

## Reproduce locally

The companion source archive includes the original MIT license, upstream README and source files under `public/`. Source code © 2026 stm1978, original sprites, levels and audio released under CC0 by the author. Upstream commit `9835295888c7cb8afa795ca2a31707a65167c2ea`. The archive uses its own package manifest. Git blob checks cover the 16 original files, and SHA-256 checks cover both B maps.

With Node 24, the specified esbuild and Playwright packages available locally and Chrome installed, run `npm run build` and `npm test` from the extracted folder. The prebuilt HTML needs none of these tools. The optional `npm run routes` regenerates A and B recordings and the upper paths. `npm run measure` regenerates the A/B opening test and C timing results. Run the build again after refreshing recordings or results.

The data for C is in `C/`. `explore.cjs` constructs the two maps and `climb.cjs` records upper routes. `timing.json` preserves per-range results. The browser tests compare the standalone version against the original engine with keyboard events and built-in playback, check replay between B and C, and reject network requests.
