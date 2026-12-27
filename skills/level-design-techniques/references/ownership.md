# Ownership and discriminating diagnosis

Keep one owner per changed behavior. The seven closest companion contracts are `level-design`, `movement-physics`, `dash-mechanics`, `speed-in-motion`, `camera-techniques`, `camera-systems` and `enemy-telegraphs`. They need not be installed to use this skill for planning. When available, read the actual companion before performing its specialized implementation; otherwise provide a bounded handoff, not an invented API.

This skill owns the spatial intervention: geometry, adjacency, route and initial placement, encounter layout, information made available by the place and authored world timing. `level-design` remains the owner of the overall metrics → blockout → playtest → dress process. Compose with it instead of issuing a second competing process.

For a hidden landing, first compare world position, camera state and the last reversible point. Move an obstructing wall here; change framing in the camera owner. For a missed jump, replay in an empty calibration room: wrong acceleration is movement; insufficient runway or a too-wide gap is layout. For a dash refill, place the existing refill here; creating a new reset rule is dash mechanics. For an unfair first attack, increase entry separation here; lengthen a tell or reschedule aggression in enemy-telegraphs. For slow-feeling travel, measure path time before deciding whether spacing or purely visual speed marks should change.

If two systems contribute, name each hypothesis and test one independently with the other held fixed. Do not silently tune physics or camera to make a spatial comparison pass. If the task explicitly authorizes both, coordinate the changes and rebaseline the combined route afterward.

## Boundary map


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
