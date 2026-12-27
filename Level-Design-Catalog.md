# Level Design Techniques

**55 techniques  /  7 families  /  33 references**

Catalog for a companion to `level-design`. Study priority is paired for 20 techniques, 2D first for 17 and 3D first for 18. All 55 have both examples.

**One decision per ID**  
Each entry describes a symptom, one change to the level and a way to check it. The 2D and 3D examples are adaptations of the same idea. The study label marks which version to show first. “Paired” means the comparison benefits from both. A 2D example can use a side view or a top-down plan.

**Keep the comparison fair**  
Use the same cube, controller, camera behavior, abilities, attack rules and objective unless the named variable is the objective location. A is the original room. B changes one condition. Compare reach and timing with repeatable inputs. For navigation, balance left and right, rotate first exposure across players and ask what they understood.

**Evidence and scope**  
These 55 entries are an editorial synthesis of 33 links, including related articles and session descriptions. The examples and checks are proposed studies. References identify the underlying idea. The source authors did not test these cube layouts. In particular, 21, 33, 42 and 54 extend a related principle into a new layout exercise.

**Using the existing workflow**  
Metrics, blockout, area maps, testing for unreachable states, playtesting and the final art pass support the whole catalog. Treat them as review steps. See the area-scale topic in the Celeste session [17](https://www.gdcvault.com/play/1024307/Level-Design-Workshop-Designing-Celeste) and the observation guidance in Playtesting [22](https://book.leveldesignbook.com/process/blockout/playtesting).

| Family | IDs | Count | Main question |
| --- | --- | ---: | --- |
| Learning & progression | 01–06 | 6 | What can the player learn by acting in this room? |
| Pacing & recovery | 07–11 | 5 | How do pressure, rest and the cost of a retry change along the route? |
| Traversal & platforms | 12–21 | 10 | Where does the player need room, time or information? |
| Route guidance | 22–27 | 6 | Which route does the player notice and why? |
| Choice & exploration | 28–35 | 8 | What changes when the player leaves the main path? |
| Views & elevation | 36–44 | 9 | What can the player infer from the space before committing? |
| Encounter layout | 45–55 | 11 | Which positions can the player reach, contest or defend? |

## Three useful comparisons

**20 · Cycle synchronization**  
Keep both platform paths and speeds fixed. Shift the second platform’s starting phase. Does the player still have to stop after a clean transfer? Check late arrivals too. [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) · [13](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/)

**40 · Visible ascent**  
In zone 3 of a 40-person study, 25% chose the intended turn when the uphill ramp was hidden around the corner. With visible stairs, 90% took it. The forms also differed. Test visibility with the same ramp in both versions. [26](https://www.fdg2014.org/papers/fdg2014_paper_35.pdf#page=1)

**42 · Landing depth cues**  
Nintendo used shadows directly below airborne objects. To isolate layout, keep the shadow system fixed and move a floor reference beneath the target. Check short and long misses separately. [28](https://iwataasks.nintendo.com/interviews/3ds/super-mario-3d-land/0/3/)

## 01–06 · Learning & progression

What can the player learn by acting in this room?

| ID and technique | Symptom | 2D change | 3D change | Check | Sources |
| --- | --- | --- | --- | --- | --- |
| **01 · Safe introduction** (Paired) | The first mistake costs a life. | Put solid ground under the first wall jump. | Give the first swing a walkable floor. | Count practice attempts before the first forced restart. | [04](https://www.davetech.co.uk/difficultycurves) · [06](https://akhalifa.com/documents/level-design-patterns.pdf#page=1) · [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) |
| **02 · Hazard preview** (Paired) | The first encounter is also the first warning. | Show the crusher cycling beyond a grate. | Open a window onto the next conveyor chamber. | Ask players to predict the danger before they enter. | [06](https://akhalifa.com/documents/level-design-patterns.pdf#page=1) · [07](https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games) · [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) |
| **03 · Gradual escalation** (Paired) | A familiar task suddenly needs expert precision. | Increase gap width in steps, holding height fixed. | Narrow the next three bridges progressively. | Compare the failure rate at each step with the earlier spike. | [04](https://www.davetech.co.uk/difficultycurves) · [11](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-1-5/) · [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) |
| **04 · Layered challenges** (Paired) | Players face two unfamiliar demands together. | Place a belt and a saw separately before combining them. | Rehearse a lift and a timed door in separate bays first. | Compare errors in the combined room after each individual lesson. | [06](https://akhalifa.com/documents/level-design-patterns.pdf#page=1) · [07](https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games) · [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) |
| **05 · Mechanic reversal** (2D first) | Players press every switch without considering its effect. | Move the floor blocks controlled by the switch beneath the exit. | Relocate the same retractable bridge to the required crossing. | Check whether players can explain why they bypassed the switch. | [02](https://developer.amazon.com/apps-and-games/blogs/2017/12/platforming-level-design-tips) · [11](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-1-5/) |
| **06 · Second chance** (2D first) | The player gets only one chance to catch a moving pickup. | Add a backstop that returns a rolling pickup. | Curve a chute back across the player’s route. | Measure recovery after an intentional first miss. | [10](https://iwataasks.nintendo.com/interviews/wii/nsmb/1/4/) |

## 07–11 · Pacing & recovery

How do pressure, rest and the cost of a retry change along the route?

| ID and technique | Symptom | 2D change | 3D change | Check | Sources |
| --- | --- | --- | --- | --- | --- |
| **07 · Action rhythm** (2D first) | Equal demands blur into a tiring sequence. | Group jumps into pairs with a longer stride between pairs. | Space vaults in short runs separated by flat strides. | Plot the time between actions and count unscheduled stops. | [08](https://mtreanor.com/publications/Smith-Launchpad-TCIAIG-2011.pdf#page=1) · [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) |
| **08 · Breathing room** (Paired) | There is nowhere to pause between encounters. | Insert a safe ledge after a chase. | Add a quiet landing before the next arena. | Verify that the player can stop and survey without taking damage. | [21](https://book.leveldesignbook.com/process/preproduction/pacing) · [07](https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games) · [14](https://www.linkedin.com/pulse/3d-platformer-level-design-process-peter-lantz-ztjsc) |
| **09 · Room density** (Paired) | Too many objects compete for a single maneuver. | Clear the extra tiles around the ladder exit. | Spread props away from the junction where patrols cross. | Count unintended collisions and missed exits with the same threats. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) · [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) |
| **10 · Checkpoint placement** (Paired) | Retrying a hard move repeats a solved section. | Move the checkpoint beyond the introductory climb. | Place a restart alcove after the elevator ride. | Time failure to next meaningful attempt, including travel. | [05](https://davetech.co.uk/gamedevleveldifficulty) · [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) |
| **11 · Supply placement** (Paired) | A depleted player reaches supplies only after the next fight. | Move the same health pickup before the spike run. | Move the same supply box to the arena entrance. | Compare resources on entry and waste at full capacity. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) |

## 12–21 · Traversal & platforms

Where does the player need room, time or information?

| ID and technique | Symptom | 2D change | 3D change | Check | Sources |
| --- | --- | --- | --- | --- | --- |
| **12 · Run-up length** (2D first) | A jump works in isolation but fails after a turn. | Extend the approach before the gap. | Move the last bend farther from the launch lip. | Compare speed at takeoff with the required entry speed. | [09](https://www.doublefine.com/news/devin-article-raz-jump) · [19](https://book.leveldesignbook.com/process/blockout/metrics) |
| **13 · Jump margin** (Paired) | A mandatory crossing needs a perfect takeoff. | Bring the far edge closer without widening the ledge. | Shift the landing island toward the launch pad. | Sweep launch positions at several speeds and report the successful interval. | [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) · [02](https://developer.amazon.com/apps-and-games/blogs/2017/12/platforming-level-design-tips) · [09](https://www.doublefine.com/news/devin-article-raz-jump) |
| **14 · Landing space** (Paired) | Players clear the gap and overshoot the far edge. | Extend the far end of the landing, keeping the near edge fixed. | Deepen the landing beyond the same front rim. | Count falls after a successful first contact. | [19](https://book.leveldesignbook.com/process/blockout/metrics) · [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) |
| **15 · Headroom** (2D first) | Correct jumps hit the ceiling. | Raise the lintel above the normal jump arc. | Cut a recess above the ascent under a bridge. | Replay the same inputs and count unwanted overhead contacts. | [02](https://developer.amazon.com/apps-and-games/blogs/2017/12/platforming-level-design-tips) · [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) |
| **16 · Platform silhouette** (2D first) | Walkable surfaces look like scenery. | Deepen the visible face under solid platforms. | Give walkable ledges a continuous rim against the cliff. | Ask which surfaces are solid before the first jump. | [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) · [13](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/) |
| **17 · Takeoff marker** (2D first) | Players start a feasible jump at the wrong spot. | Place a floor seam at the useful takeoff point. | Align a paving change with the launch edge. | Compare takeoff positions with the measured launch interval. | [05](https://davetech.co.uk/gamedevleveldifficulty) |
| **18 · Safe drop cue** (2D first) | A safe descent looks like a lethal pit. | Place a gem below the lip of the safe shaft. | Expose an existing landing marker through the opening. | Track correct safe-drop choices and false positives at dangerous pits. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) |
| **19 · Platform path cue** (2D first) | The moving platform’s destination is unclear. | Add a background rail joining its endpoints. | Show a fixed guide cable from the lift to its dock. | Ask players to point to the destination before the first cycle. | [13](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/) |
| **20 · Cycle synchronization** (2D first) | A clean run still misses every transfer. | Offset the second platform’s starting phase. | Align the next shuttle’s arrival with the lift exit. | Compare forced waiting for fast, slow and late arrivals. | [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) · [13](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/) |
| **21 · Recovery ledge** (2D first) | A small miss resets the whole route. | Add a lower shelf with a climb back to the approach. | Place a return terrace beneath the traversal line. | Test short misses and deliberate drops for recovery and unintended skips. | [06](https://akhalifa.com/documents/level-design-patterns.pdf#page=1) · [09](https://www.doublefine.com/news/devin-article-raz-jump) · [19](https://book.leveldesignbook.com/process/blockout/metrics) |

## 22–27 · Route guidance

Which route does the player notice and why?

| ID and technique | Symptom | 2D change | 3D change | Check | Sources |
| --- | --- | --- | --- | --- | --- |
| **22 · Route hierarchy** (Paired) | A side room looks like the only way forward. | Continue the main path in the established direction. | Keep the main avenue continuous across a fork. | Ask which path advances the level before recording the actual choice. | [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) · [20](https://book.leveldesignbook.com/process/blockout/wayfinding) |
| **23 · Breadcrumb trail** (2D first) | Players lose a route between successive decisions. | Space a few gems along the intended jump sequence. | Continue scattered footprints beyond each bend. | Count wrong turns after the last marker and test a sparser trail. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) · [06](https://akhalifa.com/documents/level-design-patterns.pdf#page=1) |
| **24 · Consistent signs** (Paired) | Equivalent destinations have unrelated markings. | Reuse one exit motif above every working door. | Repeat the same symbol at stair entrances across floors. | Check whether a player recognizes a new instance with color removed. | [20](https://book.leveldesignbook.com/process/blockout/wayfinding) |
| **25 · Light and contrast** (Paired) | Important geometry blends into the background. | Place the landing rim against a quieter backdrop. | Put a pool of light on the actionable doorway. | Test recognition from the actual approach in grayscale as well as color. | [13](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/) · [30](https://gdcvault.com/play/1025529/Level-Design-Workshop-Invisible-Intuition) |
| **26 · Broken symmetry** (2D first) | Repeated bays hide a functional difference. | Break one arch in a regular row to mark the working exit. | Vary the silhouette of the accessible tower in a paired courtyard. | Time recognition of the exception and check for false choices. | [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) · [02](https://developer.amazon.com/apps-and-games/blogs/2017/12/platforming-level-design-tips) · [26](https://www.fdg2014.org/papers/fdg2014_paper_35.pdf#page=1) |
| **27 · Motion cue** (3D first) | The next route is present but rarely noticed. | Route an existing background cart toward the exit. | Place an existing moving crane beside the next gate. | Compare first looks or approaches with the moving cue relocated. | [23](https://www.simon-ia.com/timebreacher) · [20](https://book.leveldesignbook.com/process/blockout/wayfinding) |

## 28–35 · Choice & exploration

What changes when the player leaves the main path?

| ID and technique | Symptom | 2D change | 3D change | Check | Sources |
| --- | --- | --- | --- | --- | --- |
| **28 · Skill shortcut** (2D first) | Practiced players must repeat an easy stretch. | Line up a precision jump that skips a ladder. | Expose a narrow rooftop crossing above the longer street. | Measure time saved on success and verify the normal route remains viable. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) · [13](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/) · [18](https://www.gdcvault.com/play/1023282/Empowering-the-Player-Level-Design) |
| **29 · Optional challenge** (Paired) | A high-risk maneuver blocks ordinary progress. | Move a crystal off the safe line, above a hazard. | Put the same reward on a risky side balcony. | Check that a direct clear is possible and log voluntary attempts. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) · [04](https://www.davetech.co.uk/difficultycurves) |
| **30 · Secret clue** (2D first) | The secret is found only by testing every wall. | Let one gem peek beyond a breakable seam. | Reveal the back of a hidden room through a narrow crack. | Count discoveries and fruitless inspections away from the clue. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) · [27](https://ris.utwente.nl/ws/portalfiles/portal/274691644/3474698.pdf#page=1) |
| **31 · Progression gate** (Paired) | The required item or ability is trapped behind its own gate. | Place an existing dash refill on the near side of the crossing. | Position the key on a route accessible before the locked bridge. | Trace reachable rooms with each inventory state, including return trips. | [07](https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games) · [24](https://www.danielmck.com/the-lost-temple-of-aku) |
| **32 · One-way commitment** (Paired) | Players abandon an unfinished area by accident. | Show the irreversible drop before the last side exit. | Expose the height difference before stepping off a balcony. | Ask whether retreat is possible and verify a way forward after the drop. | [31](https://book.leveldesignbook.com/process/layout/flow/verticality) · [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) |
| **33 · Return loop** (Paired) | A completed branch forces a long walk back. | Open a ladder back to the original fork from the far side. | Connect the district exit to the hub through a gate opened from within. | Time the return and try entering the loop early from the hub. | [27](https://ris.utwente.nl/ws/portalfiles/portal/274691644/3474698.pdf#page=1) · [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) |
| **34 · Split-level routes** (3D first) | Two paths offer the same view and exposure. | Stack a fast upper catwalk over a sheltered tunnel. | Run a balcony along a courtyard with visible transfer points. | Compare what each route exposes and where players switch between them. | [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) · [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) |
| **35 · Alternate objective locations** (3D first) | Every replay follows the same search route. | Author two reachable sockets for the same key in different branches. | Give the target alternate sites with distinct approaches in the depot. | Play each fixed placement and compare route changes and reachability. | [16](https://80.lv/articles/designing-highly-replayable-stealth-levels-for-payday-2) |

## 36–44 · Views & elevation

What can the player infer from the space before committing?

| ID and technique | Symptom | 2D change | 3D change | Check | Sources |
| --- | --- | --- | --- | --- | --- |
| **36 · Opening vista** (Paired) | Players start moving without a sense of destination. | Expose the summit beacon across the first valley. | Start on a terrace overlooking the destination and its approach. | Ask players to identify the long-term goal from spawn. | [01](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/) · [15](https://www.tommynorberg.com/leveldesignbasics) |
| **37 · Recurring landmark** (3D first) | A turn erases the player’s sense of direction. | Expose the same distant tower between cave exits. | Reopen views of the beacon at successive junctions. | Ask players to point back toward the landmark after each turn. | [23](https://www.simon-ia.com/timebreacher) · [20](https://book.leveldesignbook.com/process/blockout/wayfinding) |
| **38 · Framed opening** (3D first) | An exit competes with many equally visible objects. | Frame the passage between two foreground pillars. | Align an arch with the next gate from the approach. | Measure exit recognition from several approach angles. | [15](https://www.tommynorberg.com/leveldesignbasics) · [26](https://www.fdg2014.org/papers/fdg2014_paper_35.pdf#page=1) · [29](https://book.leveldesignbook.com/process/blockout/massing/composition) |
| **39 · Directional lines** (3D first) | A turn is easy to overlook on the way to a distant goal. | In plan view, angle a row of paving stones toward a side opening. | Turn a colonnade toward the detour at the fork. | Compare first turns with the row aligned and neutral. | [26](https://www.fdg2014.org/papers/fdg2014_paper_35.pdf#page=1) · [29](https://book.leveldesignbook.com/process/blockout/massing/composition) |
| **40 · Visible ascent** (3D first) | The start of an uphill route hides around a corner. | Expose the lower steps before the fork. | Bring the foot of a ramp into view before the choice. | Balance left and right placements and compare first turns. | [26](https://www.fdg2014.org/papers/fdg2014_paper_35.pdf#page=1) · [31](https://book.leveldesignbook.com/process/layout/flow/verticality) |
| **41 · Controlled reveal** (3D first) | A destination appears only after the player has committed. | Lower the wall hiding the next landing before a drop. | Cut down a parapet so the statue appears before the junction. | Record the first visible point relative to the last reversible step. | [33](https://www.gamedeveloper.com/design/-level-design-process-01-cube-to-temple) · [23](https://www.simon-ia.com/timebreacher) · [29](https://book.leveldesignbook.com/process/blockout/massing/composition) |
| **42 · Landing depth cues** (3D first) | The target is visible but its distance is hard to judge. | In plan view, mark the floor beneath a suspended pickup. | Place a grid seam or visible base directly below a floating target. | Compare short and long misses with the same jump and view. | [28](https://iwataasks.nintendo.com/interviews/3ds/super-mario-3d-land/0/3/) · [19](https://book.leveldesignbook.com/process/blockout/metrics) |
| **43 · Distinct floor levels** (3D first) | Small height changes obscure which floor connects where. | Group staggered walkways into recognizable tiers. | Consolidate minor steps into distinct connected floors. | Ask players which exits share their floor and trace their route. | [31](https://book.leveldesignbook.com/process/layout/flow/verticality) |
| **44 · Folded route** (3D first) | A long sequence hides how far the player has progressed. | Fold a climb back above the starting bridge. | Wrap the obstacle sequence around a central ravine. | Check recognition of earlier areas and test unintended crossings. | [14](https://www.linkedin.com/pulse/3d-platformer-level-design-process-peter-lantz-ztjsc) · [27](https://ris.utwente.nl/ws/portalfiles/portal/274691644/3474698.pdf#page=1) |

## 45–55 · Encounter layout

Which positions can the player reach, contest or defend?

| ID and technique | Symptom | 2D change | 3D change | Check | Sources |
| --- | --- | --- | --- | --- | --- |
| **45 · First contact distance** (2D first) | An enemy is already on top of the entry point. | Move its starting tile farther from the room transition. | Set the initial enemy position back from the doorway. | Time the interval from entry to first possible contact with the same attack. | [12](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/) · [19](https://book.leveldesignbook.com/process/blockout/metrics) |
| **46 · Observation point** (3D first) | The first safe look at a patrol comes too late. | Add a sheltered ledge above the patrolled passage. | Place a safe overlook before the outer fence. | Ask players to identify a safe crossing before entering patrol range. | [16](https://80.lv/articles/designing-highly-replayable-stealth-levels-for-payday-2) · [15](https://www.tommynorberg.com/leveldesignbasics) |
| **47 · Layered perimeter** (3D first) | Players cannot tell how deeply they have entered danger. | Separate the safe platform, watched passage and guarded vault. | Place readable boundaries between the street, yard and inner room. | Ask players to mark the last safe retreat point at each layer. | [16](https://80.lv/articles/designing-highly-replayable-stealth-levels-for-payday-2) |
| **48 · Choke point** (Paired) | An entrance exposes the player to too many approaches. | Funnel two lanes through a short bridge. | Narrow one approach through a gate between plazas. | Count simultaneous approach lanes and check for traffic jams. | [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) · [15](https://www.tommynorberg.com/leveldesignbasics) |
| **49 · Arena circulation** (Paired) | An encounter traps moving players in dead corners. | Connect the ends of a two-tier arena with ramps. | Open a path around a central pillar in a dead-end arena. | Trace a continuous escape circuit and count forced reversals. | [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) · [25](https://www.gormandev.com/cgma-ld-gallery) |
| **50 · Cover spacing** (3D first) | Advancing from cover requires a single long exposure. | In plan view, move one crate midway across an exposed corridor. | Redistribute barriers along the advance to the objective. | Measure the longest uninterrupted exposure during a crossing. | [25](https://www.gormandev.com/cgma-ld-gallery) · [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) |
| **51 · Sightline break** (3D first) | One position controls several approaches at once. | Interrupt a long horizontal firing line with a wall. | Offset a divider to block a distant firing lane. | Map which objectives remain visible from the dominant position. | [29](https://book.leveldesignbook.com/process/blockout/massing/composition) · [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) |
| **52 · Destructible terrain** (2D first) | Players cannot choose when to expose themselves to a threat. | Place a breakable block separating an enemy from a pickup. | Place a destructible barrier between two existing lanes. | Compare the accessible routes before and after destruction. | [03](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/) |
| **53 · Flanking route** (3D first) | An alternate path returns to the same frontal attack. | Run a tunnel behind the guarded platform. | Connect a side alley to the rear of the defended area. | Compare arrival angles and the cost of the detour. | [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) · [25](https://www.gormandev.com/cgma-ld-gallery) |
| **54 · Contested high ground** (3D first) | An elevated firing position dominates with no way to challenge it. | Add a second climb to the upper ledge from the far side. | Provide a second approach to a rooftop firing position. | Check whether the defender can cover every access point at once. | [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) · [31](https://book.leveldesignbook.com/process/layout/flow/verticality) |
| **55 · Defensible position** (3D first) | A hold objective is exposed on every side. | Give the control pad a back wall and two entrances. | Recess the objective inside a shelter with limited entries. | Count avenues to defend and verify opponents can still enter. | [32](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1) |

## Overlap with installed skills

IDs in the second column refer to this catalog. Numbers in the last column refer to the named skill unless stated otherwise.

| Skill | Related IDs | Where the change belongs |
| --- | --- | --- |
| level-design | 01–55 | Use the existing skill for metrics, blockout, critical path, gating, encounter planning and iteration. Use this catalog to diagnose a specific spatial decision and test the edit. The closest overlaps are catalog entries 01–04, 08, 22, 31–33 and 36–37. |
| movement-physics | 12–15, 19–21, 40, 42 | Change runway, gaps, ceilings, lift schedule or incline placement here. Route jump behavior and assistance to 06–11 and 26–33, slope response to 19–25, and carrying or inherited velocity to 38–40 in movement-physics. |
| dash-mechanics | 13, 28, 31 | Place a dash crossing or refill here. Travel, steering and exit speed belong to 01, 02, 05 and 06. Air dash, jump order and resets belong to 10–12. |
| speed-in-motion | 07, 09, 23, 39, 41 | Adjust playable cadence, available space or a route cue here. Use 06, 12 and 17 for foreground motion, denser speed marks and visual compression that change perceived speed. |
| camera-techniques | 18, 27, 36–42, 45 | Move a wall, landing or beacon here. Point-of-interest tracking 08, occlusion responses 13–16, landing and peek controls 24–25, and navigation assistance 35 alter the view. |
| camera-systems | 36–42 | Test from the current rig. Follow, orbit, collision, bounds and first-person look stay with the camera system. |
| enemy-telegraphs | 02, 27, 45–48, 51 | Place threats or observation windows here. Warnings, attack scheduling, aggression tokens and runtime positioning belong to 08, 09, 23 and 24 in enemy-telegraphs. |
| game-ai | 45–55 | Choose initial encounter positions, lanes and cover here. Patrol decisions, pathfinding, pursuit and tactical selection belong to game-ai. |
| platformer / input-systems | 12–21 | Use the established controller and tiled collision rules. Keep input buffering, contact resolution and movement implementation in their existing systems. |
| game-feel | 06, 16–19, 25, 42 | Use stable spatial information here. Pickup effects, squash, shake, impact feedback and dynamic presentation stay in the feedback layer. |
| procedural-gen / save-systems | 10, 31, 33, 35 | Select valid checkpoint, gate and objective locations here. Seed selection, generation algorithms and saved state belong to their respective systems. |

## What counts once

**01 · 02 · 46 · Practice, preview and reconnaissance**  
01 lets the player attempt a move safely. 02 shows a hazard before contact. 46 gives time to plan a path through several threats.

**07 · 20 · Action rhythm and platform timing**  
07 changes how player actions are grouped. 20 changes when world objects meet. A speedrunner pass is a test of both.

**12 · 13 · 14 · 15 · Four causes of a missed jump**  
Check entry speed, clearance to the near edge, room beyond touchdown and overhead contacts separately. Coyote time and corner correction stay in the controller.

**17 · 18 · 23 · 29 · 30 · One collectible, five jobs**  
A marker can tell the player when to jump, whether a fall is safe, where to go, what risk to accept or where to investigate. Replacing it with another collectible adds no ID.

**22 · 24 · 25 · 26 · Path hierarchy and visual cues**  
22 uses route continuity. 24 teaches a repeated symbol. 25 makes something stand out from its background. 26 breaks a repeated arrangement. Mirrored chores are a failure case, even when the room reads quickly.

**28 · 31 · 32 · 33 · Shortcuts, gates and loops**  
28 rewards execution. 31 controls prerequisites, including a key or ability. 32 prevents retreat. 33 shortens a return trip after progress.

**36 · 37 · 38 · 41 · Different moments of visibility**  
36 establishes the goal, 37 restores orientation, 38 isolates the target through an opening, and 41 changes when it appears. A forced camera pan changes a different system.

**34 · 44 · 49 · 53 · Four ways to connect space**  
34 offers stacked alternatives, 44 bends one route back over itself, 49 allows continuous movement during a fight and 53 changes the angle of attack.

**48 · 50 · 51 · 55 · Movement, exposure and defense**  
48 concentrates traffic, 50 limits time crossing open ground, 51 blocks a particular line of fire and 55 creates an area that can be held.

## Source index

- [01 · Yacht Club Games — Secret Techniques](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5/)
- [02 · Alejandro Hitti — Designing fun platforming levels](https://developer.amazon.com/apps-and-games/blogs/2017/12/platforming-level-design-tips)
- [03 · Yacht Club Games — Polishing Placements](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-3-5/)
- [04 · DaveTech — Making difficulty curves in games](https://www.davetech.co.uk/difficultycurves)
- [05 · DaveTech — How to Build Levels at the Perfect Difficulty](https://davetech.co.uk/gamedevleveldifficulty)
- [06 · Khalifa, de Mesentier Silva & Togelius — Level Design Patterns in 2D Games](https://akhalifa.com/documents/level-design-patterns.pdf#page=1)
- [07 · Level Design Patterns in 2D Games — Illustrated article](https://www.gamedeveloper.com/design/level-design-patterns-in-2d-games)
- [08 · Smith et al. — Launchpad and rhythm groups](https://mtreanor.com/publications/Smith-Launchpad-TCIAIG-2011.pdf#page=1)
- [09 · Double Fine — Designing Raz’s Jump](https://www.doublefine.com/news/devin-article-raz-jump)
- [10 · Nintendo — World 1-1 and the returning power-up](https://iwataasks.nintendo.com/interviews/wii/nsmb/1/4/)
- [11 · Yacht Club Games — Game-wide Planning](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-1-5/)
- [12 · Yacht Club Games — Plotting Rooms & Encounters](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-2-5/)
- [13 · Yacht Club Games — Masses of Passes](https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-4-5/)
- [14 · Peter Lantz — 3D Platformer Level Design Process](https://www.linkedin.com/pulse/3d-platformer-level-design-process-peter-lantz-ztjsc)
- [15 · Tommy Norberg — Leveldesign Basics](https://www.tommynorberg.com/leveldesignbasics)
- [16 · 80 Level — Replayable stealth levels in Payday 2](https://80.lv/articles/designing-highly-replayable-stealth-levels-for-payday-2)
- [17 · GDC — Designing Celeste · Session overview](https://www.gdcvault.com/play/1024307/Level-Design-Workshop-Designing-Celeste)
- [18 · GDC — Empowering the Player in N++ · Session overview](https://www.gdcvault.com/play/1023282/Empowering-the-Player-Level-Design)
- [19 · The Level Design Book — Metrics](https://book.leveldesignbook.com/process/blockout/metrics)
- [20 · The Level Design Book — Wayfinding](https://book.leveldesignbook.com/process/blockout/wayfinding)
- [21 · The Level Design Book — Pacing](https://book.leveldesignbook.com/process/preproduction/pacing)
- [22 · The Level Design Book — Playtesting](https://book.leveldesignbook.com/process/blockout/playtesting)
- [23 · Time Breacher — Vistas and guidance](https://www.simon-ia.com/timebreacher)
- [24 · The Lost Temple of AKU — Puzzle blockouts](https://www.danielmck.com/the-lost-temple-of-aku)
- [25 · Sean Gorman — Museum and combat layouts](https://www.gormandev.com/cgma-ld-gallery)
- [26 · Winters & Zhu — Guiding Players through Structural Composition Patterns in 3D Adventure Games](https://www.fdg2014.org/papers/fdg2014_paper_35.pdf#page=1)
- [27 · Gómez-Maureira et al. — Curiosity-driven exploration](https://ris.utwente.nl/ws/portalfiles/portal/274691644/3474698.pdf#page=1)
- [28 · Nintendo — Super Mario 3D Land and depth perception](https://iwataasks.nintendo.com/interviews/3ds/super-mario-3d-land/0/3/)
- [29 · The Level Design Book — Composition](https://book.leveldesignbook.com/process/blockout/massing/composition)
- [30 · GDC — Invisible Intuition · Session overview](https://gdcvault.com/play/1025529/Level-Design-Workshop-Invisible-Intuition)
- [31 · The Level Design Book — Verticality](https://book.leveldesignbook.com/process/layout/flow/verticality)
- [32 · Hullett & Whitehead — Design Patterns in FPS Levels](https://citeseerx.ist.psu.edu/document?doi=86fa4df3c9848c8b9df9db9eb35f8c474f2a2b19&repid=rep1&type=pdf#page=1)
- [33 · Cube to Temple — Staged layout changes](https://www.gamedeveloper.com/design/-level-design-process-01-cube-to-temple)
