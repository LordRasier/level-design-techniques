# Validation record

## Tree visibility regression

Run `node source/forest/visibility-test.cjs` from the collection root with Chrome and the dependencies in `source/forest/package.json`. An optional output directory receives four WebGL captures and metrics. An optional second argument selects another offline build. The original single-ray check missed off-center surfaces and some branches stayed opaque. At the ford and bridge a canopy could fill the view even when the cube projected inside the frame.

The replay samples nine points across the cube after each camera step. It independently casts double-sided rays against the actual tree triangles, including branches and camera positions inside crowns. A step fails if the combined tree opacity exceeds 2% on any probe. This geometric test runs 1,359 steps across four orbits, running jumps with 30 Hz and 120 Hz steps, and a reset. It draws four selected snapshots. It checks tree visibility separately from UI framing, architecture, grass and ground-level collision markers. The movement suite also tests physical trunk collision.

The original build failed 429 steps. The first repair cleared the sightline but lacked persistent trunk markers. The final version passed the same replay with zero blocked samples and 150 visible collision bases. See `visibility-evidence.json` for the counts. These are deterministic test cases, with no claim of exhaustive coverage of every viewpoint.

## Release checks

The revised game includes a separate riverbed surface, deck and ford heights, accurate cross-passage notes and a threshold cutaway. Test the continuous movement path with `node source/forest/route-test.cjs` from the collection root. It steers the real controller at 90 Hz over the bridge, to each examination point and the seedling, then returns via the ford. No positions are overwritten along this path. The test simulates collecting each nearby trace and setting the completion flag once within reach. The browser test checks the actual F-key interactions separately. This separates route continuity from interaction handling.

The controller run passed in 3,404 updates. The rebuilt offline game passed the browser checks again with zero page errors and zero external requests. Browser screenshots and `browser-evidence.json` capture the offline session. Human navigation and alternative device performance remain unmeasured.

## Development record

- RED before implementation: `python source/forest/verify.py` failed with missing collision/controller implementation.
- RED during layout review: house approach clearance test failed because foreground canopies obscured the roof. Enlarged clearing; preserved controller/camera settings.
- GREEN: `python source/forest/verify.py` passed controller and standalone checks. Independent configuration-space flood fill found 38,694 navigable quarter-meter samples; both crossings, all required rooms, traces and return reachable.
- GREEN: `node source/forest/browser-test.cjs` passed in offline headless Chrome. Real keys: walking, orbit, wall collision, front doorway, three examinations, final interaction and restart. Room positions use fixtures; not an unbroken manual playthrough. Return state observed after a real simulation tick.
- Camera: player NDC [0, -0.182854, 0.986890], 27 occluders faded, roof hidden in interior. First-frame camera remains below 20 m.
- Page errors: 0. External application requests: 0.
- Four final screenshots inspected: trailhead, house approach, doorway, glass-room completion. Source snapshots are alongside this record.
- Remaining limits: no uncoached human wayfinding test, no broad-device frame-rate claim, no full camera-orbit sweep. Local software rasterization was slow while other rendering jobs ran; verification waits for state transitions rather than assuming a hardware frame rate.

Run `python source/forest/verify.py` for structural checks and `node source/forest/browser-test.cjs` to exercise the game in Chrome. An optional directory argument selects where to save the evidence.
