# Level Design · Research notes

**How much can a level change the way a game feels when the controller stays exactly the same?** Start with the three visual references below. The last section proposes a playable comparison with the dark cube and lime accents from Alpine Relay.

## Three visual references worth opening first

| Original article | Find this section | What to look for |
| --- | --- | --- |
| [Yacht Club Games · Secret Techniques](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) | **Perfect Synchronization** near the end | A side-by-side GIF compares evenly spaced platforms with a sequence where each successive platform is one tile off. Watch where the player would have to wait. |
| [Alejandro Hitti · Designing fun platforming levels](https://developer.amazon.com/apps-and-games/blogs/2017/12/platforming-level-design-tips) | **Do find multiple ways to use the same mechanic** | Four consecutive GIFs show a switch clearing a path, creating a surface, controlling portals and becoming something to avoid because it removes the floor. |
| [Yacht Club Games · Polishing Placements](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) | **Gems**, then **Shortcuts** | A mix of stills and GIFs shows how placement changes what the player infers. Gems can mark a path, offer optional risk, hint at a secret or signal a safe drop. |

The articles link to GIF files. Playback could not be verified in the research viewer. The section names above are searchable on the original pages.

### Two designers disagree about symmetry

In [Symmetry](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/), Yacht Club uses a mirrored layout to help players scan a room and notice the one thing that differs. In [Don't make symmetrical levels](https://developer.amazon.com/apps-and-games/blogs/2017/12/platforming-level-design-tips), Hitti describes the frustration of completing a sequence and then failing on a mirrored repeat.

**Design hypothesis.** A room can look symmetrical at first glance and still ask for a different decision on each side. Evaluate how quickly people find the route separately from how repetitive it feels to play.

## Difficulty and evidence

| Source | Useful idea | What to check in a prototype |
| --- | --- | --- |
| [DaveTech · Making difficulty curves in games](https://www.davetech.co.uk/difficultycurves) | The wall-jump example moves from safe practice to danger, combinations, pressure and optional mastery. | Can someone try the new move safely before a mistake costs progress? |
| [DaveTech · How to Build Levels at the Perfect Difficulty](https://davetech.co.uk/gamedevleveldifficulty) | Compare attempts, deaths and completion times. A small ground detail can cue a takeoff point. | Watch the approach to a repeated failure. Did the player misread the edge or miss a jump they understood? |
| [Khalifa, de Mesentier Silva & Togelius · Level Design Patterns in 2D Games (PDF)](https://akhalifa.com/documents/level-design-patterns.pdf#page=1) · [illustrated article](https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games) | An exploratory analysis of over 30 games identifies guidance, foreshadowing, safe zones, layering, branching and pace breaking. | Tag scenes with these patterns. One room can serve several purposes. |
| [Smith et al. · Launchpad (PDF)](https://mtreanor.com/publications/Smith-Launchpad-TCIAIG-2011.pdf#page=1) | A platformer generator models groups of actions through rhythm. | Mark jumps, pauses and landings along a run. Check where the geometry breaks the intended rhythm. |
| [Double Fine · Designing Raz’s Jump](https://www.doublefine.com/news/devin-article-raz-jump) | The team gives designers a way to preview reach using the character’s jump simulation. | Check a gap at several approach speeds with the actual controller. A possible jump can still leave too little room for error. |
| [Nintendo · Iwata Asks, World 1-1](https://iwataasks.nintendo.com/interviews/wii/nsmb/1/4/) | A pipe sends a moving power-up back toward the player. | If someone misses a first interaction, can the layout give them another chance? |

In [Comfortable Jumps](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/), Yacht Club describes a five-tile maximum and common gaps of three or four tiles. Those distances belong to that character. For Alpine Relay, measure the cube’s own range and preserve space for other tasks such as dodging or choosing a landing.

## From one obstacle to a whole level

- **Plan the sequence.** In [Game-wide Planning](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-1-5/), Yacht Club sets goals for familiar and new material. [Plotting Rooms & Encounters](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) shows how position and spacing can teach an enemy’s behavior. The [Speedrunner Pass](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/) checks whether a practiced player can keep moving through a room.
- **Build a route in 3D.** [Peter Lantz’s illustrated LinkedIn post](https://www.linkedin.com/pulse/3d-platformer-level-design-process-peter-lantz-ztjsc) starts with independent obstacles, orders them and bends the route through the environment. [Tommy Norberg’s Leveldesign Basics](https://www.tommynorberg.com/leveldesignbasics) covers the difference between giving the player a view of the destination and prompting an immediate reaction.
- **Give players time to plan.** In [a Payday 2 stealth level breakdown](https://80.lv/articles/designing-highly-replayable-stealth-levels-for-payday-2), a starting overpass lets players study patrols before entering the train yard. Try the same principle with a safe ledge overlooking moving hazards.
- **Study scale and choice.** The GDC session descriptions point to [Designing Celeste](https://www.gdcvault.com/play/1024307/Level-Design-Workshop-Designing-Celeste) for organizing rooms into areas and [Empowering the Player in N++](https://www.gdcvault.com/play/1023282/Empowering-the-Player-Level-Design) for supporting different skill levels and routes within a linear level. These are viewing recommendations.

### Keep these chapters open while testing

| The Level Design Book | Practical use |
| --- | --- |
| [Metrics](https://book.leveldesignbook.com/process/blockout/metrics) | Build a small test room for gaps, headroom, slopes and landing widths. |
| [Wayfinding](https://book.leveldesignbook.com/process/blockout/wayfinding) | Check which landmark is visible when the player needs to make a choice. |
| [Pacing](https://book.leveldesignbook.com/process/preproduction/pacing) | Draw the intended sequence of pressure and relief, then compare it with actual runs. |
| [Playtesting](https://book.leveldesignbook.com/process/blockout/playtesting) | Observe first attempts without coaching. Note hesitations and detours before asking what the player expected. |

## Designing for 3D space

A useful starting point for a 3D study is the view the player has **just before committing** to a jump, a turn or a drop. Pair that view with an overhead diagram or a side section to show which part of the geometry explains the decision.

### Three visual breakdowns with GIFs

| Original page | Where to look | What to study |
| --- | --- | --- |
| [Time Breacher](https://www.simon-ia.com/timebreacher) | **Vistas** and **Guiding the player** | A tower reappears as the route winds around it. During playtests, moving enemies drew the eye, so the designer used their positions to draw attention to the path ahead. |
| [The Lost Temple of AKU](https://www.danielmck.com/the-lost-temple-of-aku) | **Blockout Process**, second GIF | Compare iterations of the fire puzzle. Look at which problem the designer identified in the original room and how the revised layout addresses it. |
| [Sean Gorman’s level design gallery](https://www.gormandev.com/cgma-ld-gallery) | **Museum Mission** and **Stealth/Shooter Encounter** | Trace the links between exhibits in a patrol space. Then compare the sightlines, cover and movement options in a combat arena. |

GIFs are identified by file links or captions on the original pages. Playback was not verified.

### What the experiments tell us

**A staircase can guide the player before they step on it.** In [Winters and Zhu’s study of 3D navigation (PDF)](https://www.fdg2014.org/papers/fdg2014_paper_35.pdf#page=1), 40 people were randomly assigned to one of two versions of a level. In zone 3, 90% took the intended turn when stairs were visible at the fork. Only 25% did so when the fork looked flat and the uphill ramp appeared after turning. See figure 5 and section 5.1. Both routes ultimately climbed. The timing of the reveal is worth testing.

The same paper reports that a row of structures made a detour more attractive in zone 5. Three other patterns did not produce statistically significant differences in this experiment. Treat the observed percentages as specific to these scenes.

**Exploration needs its own test.** [Gómez-Maureira et al. (PDF)](https://ris.utwente.nl/ws/portalfiles/portal/274691644/3474698.pdf#page=1) studied 254 participants in a 3D open world. The effect of spatial patterns on exploration varied with the task and compensation conditions. Separate a free-roaming session from a timed objective when evaluating a hidden route.

### What to inspect in a 3D level

| Design question | Relevant reference | Diagnostic pass |
| --- | --- | --- |
| Where will the player land? | [Nintendo · Super Mario 3D Land](https://iwataasks.nintendo.com/interviews/3ds/super-mario-3d-land/0/3/) | Inspect the landing from the takeoff point. Nintendo describes shadows directly below airborne objects as a depth cue. Check whether the platform edge and the projection are both visible. |
| Can players reorient after turning? | [The Level Design Book · Composition](https://book.leveldesignbook.com/process/blockout/massing/composition) and [GDC · Invisible Intuition](https://gdcvault.com/play/1025529/Level-Design-Workshop-Invisible-Intuition) | Approach from several directions. Look for an opening, a silhouette or a visible destination that restores orientation without a forced camera turn. |
| How do the floors connect? | [The Level Design Book · Verticality](https://book.leveldesignbook.com/process/layout/flow/verticality) | Sketch a section through the room. Mark climbs, drops, return routes and points where a player can see a destination on another floor. |
| Can the player choose a different angle? | [Hullett and Whitehead · Design Patterns in FPS Levels (PDF)](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) | Follow the flanking route. Check where it leaves cover and whether it reaches a distinct angle on the encounter. |
| What changes when we move just one wall? | [Cube to Temple](https://www.gamedeveloper.com/design/-level-design-process-01-cube-to-temple) | In step 5, a lower wall reveals more of a statue. Compare where the destination first becomes visible along the approach. |
| Does the route still work in the full environment? | [Peter Lantz · 3D Platformer Level Design Process](https://www.linkedin.com/pulse/3d-platformer-level-design-process-peter-lantz-ztjsc) | After bending a sequence of obstacles around architecture, replay it from player height. Check hidden landings, accidental shortcuts and rest spots. |

### Proposed 3D cube study · When does the climb appear?

Build a fork in a mountain relay station. In **A**, both entrances look flat and the ascent begins around the corner. In **B**, the same ascent starts in sight of the fork. Give both routes the same final elevation in the two versions. Keep the cube’s movement, camera behavior, lighting, rewards, textures and approach speed fixed. Use the same ramp profile in both versions to isolate visibility more closely than a stair-versus-ramp comparison.

1. Show the approach from the cube’s third-person view. Freeze both versions at the same decision point.
2. Show a cutaway of each layout so the viewer can see where the incline starts.
3. For a first-choice test, show each new player one version and balance which side contains the climb. Record their first turn, time to commit and reversals. Ask what caught their eye afterward.

A route preference measures attraction. To test whether the player actually understood the route, ask them to identify where it leads before revealing the destination. No playtest has been run.

## Proposed Alpine Relay study · One room, two decisions

**Question.** Can the second half of a mirrored room feel fresh while the exit remains easy to find?

Keep the tuned controller, camera, spawn, exit, platforms, checkpoint, hazards and reward value identical. Use two mirrored pairs of ledges. Put a crystal on the upper route of the first pair.

- **A** puts the second crystal on the corresponding upper route, repeating the first choice.
- **B** moves only that crystal to a reachable lower ledge. The player can keep the high line toward the exit or drop to collect it and climb back.

Show the two layouts from the same side view. Mark the first moment the second crystal becomes visible. For the playable test, alternate which version people see first. Record the first route chosen, the time spent deciding, whether they collect the crystal and where they fall. Ask how they identified the exit and which part felt repetitive.

A longer run may reflect a deliberate detour. Compare players who pursued the crystal separately from those who went straight to the exit. If the baseline room already feels varied, record that finding. This is a proposed test, with no results claimed.
