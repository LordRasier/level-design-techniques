# Skill scenario walkthroughs

Method: manually apply the completed skill to bounded requests and inspect the resulting decision against its ownership and evidence rules. These are scenario walkthroughs by the authoring agent, not independent model evaluations, engine tests or player trials. No gameplay metrics were fabricated.

| Request and available evidence | Decision produced by the skill | Check and outcome |
| --- | --- | --- |
| “The landing is hidden. Make it fair.” A still shows a foreground wall; no camera timeline is available. | Diagnose first. Hypotheses: wall occlusion (41) or camera framing. Request/inspect the actual approach and last reversible point before choosing. Keep camera fixed for a wall-height comparison. | Ownership correctly separates spatial reveal from camera-techniques and camera-systems. No jump-feasibility claim from a still. Pass. |
| “This gap fails after a turn; increase jump power.” Calibration replay clears the same gap from a straight approach. | Compare takeoff speed and runway (12); changing physics would change the baseline. If entry speed is correct, check gap margin (13), post-contact overshoot (14) and headroom (15) separately. | Identifies a test of the user's proposed cause rather than agreeing or adjusting gravity. Controller edits remain movement-physics work. Pass. |
| “Move the dash refill so players can cross; make it refill in midair too.” | Reposition the existing refill as a 31 spatial candidate. Route new reset behavior to dash-mechanics. If both changes are authorized, implement through their owners and rebaseline. | Existing refill location and new mechanic remain distinct. No duplicate ID invented. Pass. |
| “Enemies hit immediately on room entry.” Only entry geometry and initial position are known. | Measure entry-to-contact with unchanged attack rules (45). If moving initial position resolves it, edit layout. If the cue/attack schedule is the cause, hand off to enemy-telegraphs; pursuit/selection belongs to game-ai. | Avoids changing AI or tells as a hidden spatial fix. Pass. |
| “Make this horror-social hub confusing but easy to meet in.” | Select the gathering decision as dominant if the brief prioritizes meeting; preserve a readable bypass and return. Place uncertainty beyond a visible threshold or in consequences, not in all destination cues. If priorities remain unresolved and material, ask one question before dependent implementation. | Hybrid tension is resolved by sequence priority, not by forcing a horror maze or adding enemies. Pass. |
| “Design a gardening supply level.” No listed archetype matches. | Trace water, gardener and supply flows; place storage near repeated trips and keep water crossings explicit. Choose a hub versus chain based on return cost. Select a technique only after a symptom or intended decision is identified. | Unlisted genre is supported without combat/platforming invention or forced selection from twelve archetypes. Pass. |
| “Fix first-person look jitter.” No spatial symptom. | Do not activate level-design-techniques alone. Route to camera-systems and inspect the existing rig/update ordering. | Activation exclusion holds; no level edits proposed. Pass. |
| “Plan a forest leading to an abandoned house.” No target project or controller. | Use the original planning example: natural drainage, visitor/service paths, hall/kitchen adjacency, hearth visibility, house landmark. Compare sequential route and interior loop; mark metrics and all checks as proposals. | No claim that the companion game contains locks, enemies, jumps or the planned loop. Pass. |
| “Test a level whose delivery platform rises after dropping cargo.” A low-state connectivity check passes. | Check entry, delivery and required return independently in both water states. A high-state stranded platform fails even when the low-state graph passes. | State-dependent reasoning catches the supplied floating-market failure; no geometric or camera proof inferred from graph reachability. Pass. |

Remaining validation: an independent model consuming the portable skill and actual players in an implemented target level could reveal instruction-selection or usability failures not covered here.

## Exact check record

- `gentle-ai review mode status`: off (global off; clone-local unset). No lifecycle started.
- `python outputs/Level-Design/source/tests/skill/check_skill.py` before implementation: failed as expected, 2 failures and 3 errors because the skill was absent.
- Same command after implementation: 5 tests passed. Covers frontmatter/budget, all 55 exact rows and distinct checks, local link portability, 12 archetype identities, seven companion owners and planning/evidence contract presence.
- The official skill-creator `quick_validate.py` passed for `level-design-techniques`. The original Python environment lacked PyYAML. The final run used an existing local PyYAML package without modifying the Python installation.

Structural checks prove preservation and packaging, not runtime design judgment. The walkthroughs supplement them without claiming independent behavioral testing.
