# ![Level Design Techniques by LordRasier. The cube hero approaches a bridge on the trail to a hillside house.](media/banner.png)

**Level Design Techniques** is a Codex skill for planning and testing 2D and 3D levels. Start with a decision players keep missing. Trace what they can see and reach, then test one change to the layout while keeping movement and camera rules fixed.

**[Install](#installation)** · [Prompts](#usage) · [55 techniques](Level-Design-Catalog.md) · [Offline demos](#offline-demos)

## Showcase

<a name="study-a-decision"></a>

### Route hierarchy · Which way looks like progress?

[![Study 22 compares a fork with two similar branches and a fork where the main avenue continues through the junction.](GIFs/22-Route-hierarchy.gif)](Clips/22-Route-hierarchy.mp4)

Pause [study 22](Clips/22-Route-hierarchy.mp4) just before the fork. Both layouts lead to the same destination. In B, the main path continues straight through the junction. Ask a new player which route looks like the way forward, then record the path they actually take.

### Tideworks · Can the player reach a closed gate?

Open [Tideworks](Tideworks.html) from the [offline package](Level-Design-Complete.zip). Select **Start** and **Play**. The northern route crosses the generator and powers Gate B before the cube arrives. The southern bridge lets the cube bypass the generator.

Select **B · Power off**. The northern route needs a separate starting state to show a closed gate. That distinction matters when you write a test someone else needs to reproduce.

## Features

| Design question | What the skill helps you test |
| --- | --- |
| Where should the route go? | Compare two layouts using [everyday activity and traffic](Spatial-Design-Guide.md) to place entrances, paths and landmarks. |
| Why do players miss the exit? | Check the [approach to a fork](skills/level-design-techniques/references/techniques-04-guidance.md) and the [first clear view](skills/level-design-techniques/references/techniques-06-views.md) of the destination. |
| What happens after a missed jump? | Trace [landings and falls](skills/level-design-techniques/references/techniques-03-traversal.md) to a safe retry. |
| Can players get back? | Check [branches and gates](skills/level-design-techniques/references/techniques-05-exploration.md) before and after a state change, including the return trip. |

<a name="install"></a>

## Installation

1. Extract [level-design-techniques.zip](level-design-techniques.zip) into `~/.codex/skills/`.
2. Check that `~/.codex/skills/level-design-techniques/SKILL.md` exists alongside the `references` and `assets` folders.
3. Start a new Codex session. Blender and the offline gallery are optional.

## Usage

### Diagnose a missed exit

```text
$level-design-techniques Players keep missing the upper exit of this
flooded train station. Check the approach from the ticket hall and
the return from the platform. Keep movement and camera settings fixed.
Compare two possible causes before proposing a change. Do not edit yet.
```

**Expected result** · The review identifies where the exit first becomes visible, considers a competing explanation and gives you a test for one proposed change.

### Plan a new route

```text
$level-design-techniques Sketch two layouts for a 2D dockyard with a
locked crane gate and a lower maintenance path. A switch on the upper
walkway powers the gate. Trace how a player gets back after a fall.
```

**Expected result** · Each sketch shows the switch, the gate and the recovery route. The plan distinguishes states reachable from the start from those that need a separate test setup.

## Documentation

[Skill entry · v1.0.0](skills/level-design-techniques/SKILL.md) · [Planning worksheet](Spatial-Design-Worksheet.md) · [12 setting examples](Thematic-Level-Design.md) · [Validation guide](skills/level-design-techniques/references/validation.md) · [Research](Level-Design-References.md)

<a name="start-here"></a>

### Offline demos

Extract the [complete offline package](Level-Design-Complete.zip) before opening the HTML files. Use a desktop browser with WebGL 2 for Tideworks and Mosslight House. The GitHub file viewer shows HTML source.

| Open locally | Try this |
| --- | --- |
| [Tideworks](Tideworks.html) | Compare two ports that differ by one bridge. Follow the cube to Gate B, then isolate a powered-off gate or an unlit beacon. Switch to Dry Dock to test recovery after a drop. |
| [Study gallery](Level-Design.html) | Filter the 55 paired Blender studies by symptom, family or view. Use the frame controls to compare contact, travel and sightlines. |
| [Mosslight House](Forest-House.html) | Explore a 3D forest and an abandoned house. Cross the river by two routes and follow the traces inside. |
| [Pixel Hop Twins A/B/C](Retro-Platformer/Pixel-Hop-ABC.html) | Compare two platforming levels with three layouts each. Replay your own inputs on another layout. |

In Tideworks, **C · Beacon dark** holds back the automatic arrival trigger so you can inspect the bridge before the beacon lights. Use the timeline to return to normal travel. The viewer demonstrates connectivity. Only a playtest can tell you whether players discover the bridge.

### Study gallery

The [catalog](Level-Design-Catalog.html) covers all 55 techniques in seven families. Each includes a 2D application, a 3D application and a check. The recordings use 26 side views and 29 elevated views.

[Animated studies](GIFs) · [Individual clips](Clips) · [Full reel, 3 min 40 s](Level-Design.mp4)

<details>
<summary><strong>Play Pixel Hop Twins and compare the three layouts</strong></summary>

<a name="pixel-hop-twins"></a>

Use **1** for the original, **2** for revised terrain and **3** for exploration. Move with the arrows, hold Space to jump higher and press R for a fresh run. Try C once before revealing the maps. Each level has four gems hidden together. The route demonstrations leave your personal records untouched.

| Layout | Design question |
| --- | --- |
| A · Original | How much time do you have to read the first jump? |
| B · Redesign | Can terrain give you space to plan without moving a single enemy or gem? |
| C · Explore | Is the extra score worth leaving the direct route? |

The verified direct recordings produce the same positions relative to the floor, lives and scores in B and C. All 1,046 direct-route timing variations produced the same flag outcomes across those two layouts. The alternate paths add more turns and spike exposure. The measurements describe recorded inputs. Human difficulty and interest are separate playtest questions.

[Original A/B comparison](Retro-Platformer/Pixel-Hop-AB.html) · [Terrain diagnosis](Retro-Platformer/Diagnosis.md) · [Exploration results with spoilers](Retro-Platformer/Exploration.md) · [A/B sources](Retro-Platformer/Pixel-Hop-AB-Source.zip) · [A/B/C sources](Retro-Platformer/Pixel-Hop-ABC-Source.zip)

</details>

<details>
<summary><strong>Explore Mosslight House and check both river crossings</strong></summary>

<a name="mosslight-house"></a>

[Play Mosslight House](Forest-House.html) in a WebGL 2 desktop browser. The game is self-contained. To return to the gallery, keep the two HTML files together. Take the bridge or the fern-bank crossing, explore the abandoned house, look for three traces and follow them to the glass room. You can return to the trailhead.

| Action | Control |
| --- | --- |
| Move | WASD or arrow keys |
| Run / hop | Shift / Space |
| Orbit | Q and E or drag |
| Examine or tend the seedling | F |
| Field notes / restart | H / R |

</details>

<details>
<summary><strong>Open the editable Blender scenes</strong></summary>

<a name="open-the-blender-files"></a>

[View the forest blockout from above](source/forest/05-blockout.png).

- [Level-Design.blend](Level-Design.blend) contains 55 scenes. Select the numbered scene in Blender's scene list and play frames 1–120 at 30 fps. The panels share a clock. The dark cube moves from its feet, with an independent facial rig. A is the baseline and B is one design variation. Some studies deliberately show two valid choices.
- [Forest-House.blend](Forest-House.blend) is an editable spatial blockout. Its world coordinates come from the game map. The overview shows both crossings. Set the active camera to **Walkthrough** to follow the animated cube. The roof retracts at the threshold. The trajectory comes from the automated controller run and includes the return. The browser version contains the live controls, interaction logic, camera fades and detailed decoration.

The comparisons are scripted demonstrations. They illustrate questions to investigate in a playable level. They cannot establish human preferences, difficulty or readability. The [actual level design notes](source/forest/LEVEL.md) distinguish the playable decisions from the alternative plan in the skill.

</details>

<details>
<summary><strong>Rebuild and verify the studies</strong></summary>

<a name="reproduction"></a>

The included renders were made in background mode with Blender 5.2.3 LTS, Workbench, Windows fonts Arial Bold and Consolas Bold, Python 3.11 or newer and FFmpeg with ffprobe. Text has been converted to meshes. Rebuilding on a system without those fonts uses the Blender fallback. Run the following from this directory with a separate scratch folder for PNGs.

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

</details>

<a name="licenses"></a>

## License

- Original skill, study materials, comparison tools and game additions by LordRasier are under the [MIT license](LICENSE).
- Mosslight House bundles Three.js with its [MIT notice](source/forest/THREE-LICENSE.txt).
- [Pixel Hop Twins by stm1978](https://github.com/stm1978/retro-platformer/tree/9835295888c7cb8afa795ca2a31707a65167c2ea) retains its [MIT code license](source/retro/public/LICENSE). Its author released the original game assets and levels under [CC0](source/retro/public/README.md). Both offline comparisons and both source archives include the upstream copyright notice.
- The cited publications and third-party examples remain the property of their respective authors.
