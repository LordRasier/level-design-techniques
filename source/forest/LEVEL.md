# Mosslight House

Original playable study for **Level Design Techniques**. Mode: implement and test. The forest leads to an abandoned keeper's house; three traces lead to a living seedling in the glass room. The return remains open. English application and source; silent, offline, no external runtime resources.

## Place before geometry

The river separates a walking trail from the keeper's dry terrace. Visitors use the timber bridge. A shallow, gravel crossing follows the longer fern-bank path formerly used to tend the garden. Water remains continuous across both. The front hall joins a sitting room and kitchen; rear doors reach a study and conservatory. Furniture keeps ordinary circulation open.

Two organizations were considered: a sequential hall–kitchen–study–glass-room chain, and a connected four-space arrangement. The latter was selected to support free investigation and a reversible return. The tradeoff is less control over discovery order. The three traces can be examined in any order; only the final interaction depends on all three. No physical doorway locks.

| Relationship | Access | Information |
| --- | --- | --- |
| Trail / river banks | Timber bridge or gravel ford, both directions | Sign and continuous pale path distinguish the direct route. |
| Clearing / house | Open front doorway | Roof, boarded windows and lantern establish the destination. |
| Sitting room / kitchen | Through front hall and inner cross-passage | Different furniture indicates former use. |
| Front / rear rooms | Two interior openings | Paper, boots and chart are marked with small hovering diamonds. |
| Study / glass room | Return through the central cross-passage | The weather chart describes the seedling. |

## Selected spatial techniques

- **22 Route hierarchy:** the 3.1 m direct path remains continuous through the bridge; the 2.6 m fern-bank path diverges and rejoins. Competing explanation for missed direction: camera orientation, rather than path width. A future causal comparison should change path width alone, holding camera and signs fixed.
- **37 Recurring landmark:** the house roof reappears beyond the stream and in the clearing. Vegetation is excluded from the authored approach. The intended outcome is recognition after the bank detour; no uncoached participant recognition result is claimed.
- **41 Controlled reveal.** The roof cutaway at the front threshold exposes the hall and offers a preview of the seedling before the first interior choice. The glass room is accessible immediately. Inspecting all three traces unlocks the final interaction. Visibility here depends on the camera as well as the layout.

**25 Light and contrast** supports the entrance lantern and final seedling. Its grayscale recognition criterion remains a human playtest, not a conclusion from the renderer. This is a combined authored level, not a controlled A/B experiment proving any technique's causal effect.

## Metrics and ownership

One world unit is one meter. Collision radius: 0.38 m. Walk: 4.1 m/s; run: 6 m/s. Fixed simulation: 120 Hz. Input normalization prevents faster diagonals. Horizontal acceleration uses exponential approach (13 s⁻¹); neutral braking uses 18 s⁻¹. A cosmetic optional hop launches at 5.5 m/s against 16 m/s² gravity. The ordinary route needs no jump, sprint, ledge assist or timing challenge. Collision substeps limit displacement to 0.12 m.

The front opening is 2.8 m wide. Interior openings exceed the 0.76 m collision diameter. River edges block walking except at the two explicit crossings. Trunks, structural walls, furniture and world boundary block walking; ornamental grass and small rocks do not. Walls remain solid during hops. This is a walking exploration controller, not a general rigid-body simulator.

The 47° perspective camera uses an exterior distance of 12.5 m with an 8 m rise and an interior distance of 10 m with a 9 m rise. Q/E or drag controls yaw. Movement uses the same yaw. **01 Follow** applies exponential smoothing to the camera position after movement.

**14 Occlusion handling** checks a volume between the final lens and the rendered cube. **16 Obstacle fading** keeps the manual viewpoint while clearing intervening trees. Each trunk, its branches and the lobes of its canopy share a fade value. Overlapping trees are evaluated independently. A spatial ramp begins outside the protected volume. Opacity returns gradually when the sightline clears. Low trunk bases stay solid to mark collision footprints. The roof cutaway remains separate. This solution preserves movement, collision, framing and zoom. It does not apply a physical camera push-in or automatic orbit.

## Reproduction and validation

Open `../../Forest-House.html` directly in a WebGL2 browser. Walk with WASD/arrows; Shift runs; Space hops; Q/E or pointer drag orbits; F examines; R restarts; H displays place notes. Touch buttons support walking and examining. Follow either stream crossing, enter through the center front doorway, inspect the letter, boots and chart, then tend the seedling and return to the trailhead.

`node test.cjs` checks controller bounds, input normalization, wall/tree/boundary collision, the front opening, trace interaction radius and reset. An independent 0.25 m configuration-space flood fill reaches **38,694 samples**, both crossings, all traces, the rear rooms and the start. Return follows the same undirected, unchanged collision graph.

`python source/forest/verify.py` is the workspace acceptance command. RED was observed before implementation: missing controller. A later test caught a divider obstructing the intended entry point; moving its front edge deeper restored the hall while preserving room separation. Browser verification uses local Chromium, offline context and real keyboard events for walking, orbit, a wall approach, doorway passage, examine and reset. Fixture teleports select room test positions; they are not claimed as an uninterrupted keyboard playthrough. The final browser JSON records actual results.

A first-frame timestamp defect was observed in the browser: a negative delta displaced the camera outside the view range. Nonnegative frame time fixed it. Static dressing batches and a cached environment shadow map reduce renderer work; character grounding uses a moving blob shadow. The fixed environment shadow map does not update with camera cutaways.

Remaining uncertainty: uncoached wayfinding, subjective atmosphere and enjoyment, broad device performance, every manual orbit near every tree and accessibility recognition with color removed. Structural reachability is not evidence of those outcomes. No external participant playtest was performed.

## Editable sources and reconstruction

`controller.cjs` owns deterministic map and collision; `game.js` owns rendering, input and camera; `shell.html` owns interface; `build.cjs` bundles the pre-existing local Three.js distribution into the standalone HTML and retains its MIT license. Install the dependencies listed in the adjacent package manifest, then run `node source/forest/build.cjs` from the project root. The distributed HTML needs no build tools.

`map.json` exports the exact paths, wall and furniture rectangles, tree positions/radii/heights, start, traces and goal. Coordinates are Three.js X/Y/Z with Y up. For Blender use `(X, -Z, Y)`; meters are preserved. Wall height is 3 m, wall center Y 1.7 m, floor Y 0.15 m; roof ridge is approximately Y 5.8 m. The sources preserve the authored visual dimensions for a more detailed reconstruction. Decorative scatter uses seed 783; tree layout uses seed 1947. No external assets or music are embedded.
