# From a coherent place to a testable spatial decision

## Select the mode

**Existing level:** inspect the actual goal, movement metrics, input, camera, scale, routes, state transitions and failure/retry behavior. Reproduce the symptom before recommending a pattern. Distinguish the player's intended detour from confusion. A screenshot supports visible geometry, not timing or invisible collision. For footage, identify timestamps, first observable divergence and alternative causes. Do not rewrite the whole level when a doorway position explains the failure.

**New level:** state the intended experience, available verbs and a minimal success condition. Without a project, mark metrics as proposed and provide a plan; do not pretend to implement it. Use the worksheet when the area needs several connected decisions. Ask only for a missing constraint that materially changes the design; otherwise state a bounded assumption.

**Diagnose:** describe evidence and competing explanation, identify owner and a discriminating test; do not edit. **Propose:** give a spatial hypothesis, tradeoff and check; do not claim verification. **Implement:** inspect and use existing engine/editor conventions, change the authorized geometry or level data and retain rollback. **Test:** establish a baseline and execute the selected checks; report conditions, failures and limits without silently repairing them.

## Construct relationships before rooms

1. Describe a working place: purpose or natural process, era, users and current change. Connect cause to consequence: a stream divides a slope, so crossings occur at a bridge and a shallow reach. In abstract games, state the observable rule instead of inventing architecture.
2. Trace two flows: visitors and deliveries, water and a trail, or people and goods. A minimal abstract game can use one. Record meetings, conflicts and reasons for separation.
3. Separate **proximity** (near/far), **access** (edge, direction, role, condition), **visibility** (what is seen from where) and **state** (what changes). Adjacent rooms need not connect. A view through glass is not an edge. Graph depth counts transitions, not travel time.
4. Draw two organizations for the same relationships: hub, chain, branches, cluster, grid or another suitable structure. Inspect plan and section. Choose by return frequency, disclosure and route cost; do not automatically favor a hub or linear path.
5. Sketch action dependencies separately from the floor plan, then bind actions to plausible locations. Identify objective, decision, ability, failure cost, retry and return. Show gate prerequisites before their use.
6. Mark the **last reversible position** and the information needed there. Separate useful uncertainty from missing instructions. Give each essential cue a consistent spatial or visual meaning. Story traces should inform an inference, not cover arbitrary locks.
7. Calibrate geometry to measured controller/camera/collision constraints. Select two or three relevant IDs as a starting point, fewer when sufficient. Introduce only mechanics the brief supports; record any proposed dependency separately.
8. Attempt to disprove the draft with the weakest intended abilities, both directions, every relevant state and an uncoached first attempt. Keep observations separate from interpretations. Use a competing explanation to choose the next test.

## Dimension and projection

Choose by the actual view and action, not asset dimensionality. A 3D game may use orthographic side view.

| View | Preserve the decision while checking |
| --- | --- |
| 2D side view | Approach length, jump arc, headroom, visible next landing, foreground masking, catch surfaces and vertical return. |
| 2D top-down | Apparent intersections, turn radius, route widths, overlap, exposure and whether crossings really connect. |
| 3D perspective | Depth, occlusion, eye/cube height, slope readability, camera clearance and receiving surface from several approach angles. |
| Isometric / 2.5D | Apparent adjacency versus collision layers, hidden back edges and input-to-world direction. |

The catalog's Paired / 2D first / 3D first labels specify study presentation priority only. Adapt any suitable technique to the actual projection. Keep the same intended decision; do not force a literal jump into a management game.

## Genre translation is open

Derive desired experience → observable player decision → available verb → spatial constraint → failure cost → evidence. For a hybrid, choose the dominant decision for this sequence and preserve the secondary genre as a constraint. Horror can conceal consequences while keeping destination and retreat legible. An action route may need two contestable approaches. A platforming route needs measurable takeoff and landing margins.

| Decision context | Spatial hypothesis | Check |
| --- | --- | --- |
| Puzzle | Put cause and consequence in comparable views or a short return loop. | Count resets caused by missing information. |
| Stealth | Put a protected observation point before exposure. | Predict the crossing before leaving shelter with AI unchanged. |
| Exploration | Give branches different visible questions. | Compare expected discovery with voluntary route choice. |
| Racing | Reveal a turn before the braking decision at intended speed. | First-lap late braking, corrections and bypass abuse. |
| Management | Trace workers and goods through shared capacity. | Queue, idle time and throughput at fixed demand. |
| Competitive | Give both sides contest and retreat routes. | Swap starts; compare arrival, exposure and exits. |
| Social / relaxed | Give a gathering area a bypass and visible returns. | Voluntary pauses and interruptions to ordinary travel. |
| Abstract / nonphysical | Model states as places and actions as links. | Predict legal transitions and check unwinnable states. |

**Unlisted genres:** use the same decision chain; invent the needed spatial organization rather than selecting a forced genre label. In a delivery game with a tide, test reachable delivery and return in each water state; a low-water route alone is insufficient. In a gardening game, shade, water and hauling may determine adjacency without any combat or platforming. Keep such rules explicit proposals until confirmed.
