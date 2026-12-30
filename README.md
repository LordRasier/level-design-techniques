# ![Level Design Techniques · LordRasier](media/banner.png)

**Design a level around what the player can see, reach and choose.** This portable Codex skill covers 55 techniques for 2D and 3D games. Use it to plan a place from its theme, diagnose an existing route or test one change while keeping the controls and mechanics fixed.

**v1.0.0** · [Skill only](level-design-techniques.zip) · [Complete offline package](Level-Design-Complete.zip) · [55 techniques](Level-Design-Catalog.md) · [Spatial guide](Spatial-Design-Guide.md) · [Research](Level-Design-References.md) · [Licenses](#licenses)

## Start here

Download and extract the complete package before opening the HTML files. The gallery, both games and the scripted Tideworks viewer run locally. Tideworks needs WebGL 2. GitHub's file viewer shows the source of HTML files.

| Open locally | Try this |
| --- | --- |
| [Tideworks](Tideworks.html) | Compare two ports that differ by one bridge. Follow the cube to Gate B, then isolate a powered-off gate or an unlit beacon. Switch to Dry Dock to test recovery after a drop. |
| [Study gallery](Level-Design.html) | Filter the 55 paired Blender studies by symptom, family or view. Use the frame controls to compare contact, travel and sightlines. |
| [Mosslight House](Forest-House.html) | Explore a 3D forest and an abandoned house. Cross the river by two routes and follow the traces inside. |
| [Pixel Hop Twins A/B/C](Retro-Platformer/Pixel-Hop-ABC.html) | Compare two platforming levels with three layouts each. Replay your own inputs on another layout. |

## Install

Extract [the skill ZIP](level-design-techniques.zip) and place its `level-design-techniques` folder inside `~/.codex/skills/`. The [same folder](skills/level-design-techniques/SKILL.md) in the repository includes the seven technique families, a spatial design method, twelve example archetypes, a worksheet and a worked plan. The gallery and Blender are optional.

Try this prompt in a new session.

> Use $level-design-techniques to diagnose why players keep missing the upper exit of a flooded train station. Keep the current movement and camera. Sketch two layouts, explain the station’s normal flow, then pick one spatial change and define a test for the return journey.

### Check whether a test can happen in play

In [Tideworks](Tideworks.html), select **Start** and **Play**. The northern route crosses the generator, so the gate is already open by the time the cube arrives. The southern bridge bypasses the generator. Select **B · Power off** to compare the same condition on both sides. The northern case requires a separate starting state.

**C · Beacon dark** isolates the bridge before ignition. Entering C normally lights the beacon immediately. This check holds the arrival trigger back. Use the timeline to return to ordinary travel. The viewer illustrates connectivity and does not measure player discovery.

## Study a decision

![Study 22 · Two approaches to the same fork](GIFs/22-Route-hierarchy.gif)

In **22 · Route hierarchy**, which way would you go before reaching the fork? Both layouts lead to the same destination. Look for the difference in the approach.

Browse the [animated studies](GIFs), [individual clips](Clips) or [3 minute 40 second reel](Level-Design.mp4). The [catalog](Level-Design-Catalog.html) gives 2D and 3D applications for each technique. The recordings include 26 side views and 29 elevated views. For a new setting, start with the [worksheet](Spatial-Design-Worksheet.md) and [theme examples](Thematic-Level-Design.md).

## Pixel Hop Twins

Use **1** for the original, **2** for revised terrain and **3** for exploration. Move with the arrows, hold Space to jump higher and press R for a fresh run. Try C once before revealing the maps. Each level has four gems hidden together. The route demonstrations leave your personal records untouched.

| Layout | Design question |
| --- | --- |
| A · Original | How much time do you have to read the first jump? |
| B · Redesign | Can terrain give you space to plan without moving a single enemy or gem? |
| C · Explore | Is the extra score worth leaving the direct route? |

The verified direct recordings produce the same positions relative to the floor, lives and scores in B and C. All 1,046 direct-route timing variations produced the same flag outcomes across those two layouts. The alternate paths add more turns and spike exposure. The measurements describe recorded inputs. Human difficulty and interest are separate playtest questions.

[Original A/B comparison](Retro-Platformer/Pixel-Hop-AB.html) · [Terrain diagnosis](Retro-Platformer/Diagnosis.md) · [Exploration results with spoilers](Retro-Platformer/Exploration.md) · [A/B sources](Retro-Platformer/Pixel-Hop-AB-Source.zip) · [A/B/C sources](Retro-Platformer/Pixel-Hop-ABC-Source.zip)

## Mosslight House

[Play Mosslight House](Forest-House.html) in a WebGL 2 desktop browser. The game is self-contained. To return to the gallery, keep the two HTML files together. Take the bridge or the fern-bank crossing, explore the abandoned house, look for three traces and follow them to the glass room. You can return to the trailhead.

| Action | Control |
| --- | --- |
| Move | WASD or arrow keys |
| Run / hop | Shift / Space |
| Orbit | Q and E or drag |
| Examine or tend the seedling | F |
| Field notes / restart | H / R |

## Open the Blender files

[View the forest blockout from above](source/forest/05-blockout.png).

- [Level-Design.blend](Level-Design.blend) contains 55 scenes. Select the numbered scene in Blender's scene list and play frames 1–120 at 30 fps. The panels share a clock. The dark cube moves from its feet, with an independent facial rig. A is the baseline and B is one design variation. Some studies deliberately show two valid choices.
- [Forest-House.blend](Forest-House.blend) is an editable spatial blockout. Its world coordinates come from the game map. The overview shows both crossings. Set the active camera to **Walkthrough** to follow the animated cube. The roof retracts at the threshold. The trajectory comes from the automated controller run and includes the return. The browser version contains the live controls, interaction logic, camera fades and detailed decoration.

The comparisons are scripted demonstrations. They illustrate questions to investigate in a playable level. They cannot establish human preferences, difficulty or readability. The [actual level design notes](source/forest/LEVEL.md) distinguish the playable decisions from the alternative plan in the skill.

## Reproduction

The included renders were made in background mode with Blender 5.2.3 LTS, Workbench, Windows fonts Arial Bold and Consolas Bold, Python 3 and FFmpeg. Text has been converted to meshes. Rebuilding on a system without those fonts uses the Blender fallback. Run the following from this directory with a separate scratch folder for PNGs.

```text
blender -b --factory-startup --python-exit-code 1 -P source/studies/build.py -- Level-Design.blend
blender -b Level-Design.blend --python-exit-code 1 -P source/studies/check_blend.py
blender -b Level-Design.blend --python-exit-code 1 -P source/studies/render.py -- ../scratch/frames 0 1
python source/studies/encode.py ../scratch/frames
python source/studies/check.py --all
python source/tests/skill/check_skill.py
python source/forest/verify.py
node source/forest/route-test.cjs --export
blender -b --factory-startup --python-exit-code 1 -P source/studies/forest.py
blender -b Forest-House.blend --python-exit-code 1 -P source/studies/check_forest.py
```

Use an empty frame directory for revised renders. The renderer skips existing frames. The last two renderer arguments select the starting scene index and stride. Running the build scripts replaces their respective generated assets. The standalone game uses the browser's local WebGL implementation. To rebuild, use the pinned dependencies from [package.json](source/forest/package.json) and run `node source/forest/build.cjs`. The structural tests and route test use only Python and Node standard libraries.

For browser tests, use a local Chrome installation and the dependencies in [source/forest](source/forest/package.json). Run `node source/studies/check-gallery.cjs`, `node source/forest/browser-test.cjs` and `node source/forest/visibility-test.cjs` from the repository root.

The [platformer tests](source/retro) use Node 24 and the dependencies in [their own manifest](source/retro/package.json). Run `npm run build` and `npm test` in that directory. The supplied game files are ready to play without installing packages.

## Licenses

- Original skill, study materials, comparison tools and game additions by LordRasier are under the [MIT license](LICENSE).
- Mosslight House bundles Three.js with its [MIT notice](source/forest/THREE-LICENSE.txt).
- [Pixel Hop Twins by stm1978](https://github.com/stm1978/retro-platformer/tree/9835295888c7cb8afa795ca2a31707a65167c2ea) retains its [MIT code license](source/retro/public/LICENSE). Its author released the original game assets and levels under [CC0](source/retro/public/README.md). Both offline comparisons and both source archives include the upstream copyright notice.
- The cited publications and third-party examples remain the property of their respective authors.
