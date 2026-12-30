---
name: level-design-techniques
description: "Trigger: spatial level diagnosis, route readability, themed layouts, level design techniques. Select and test spatial edits in 2D and 3D."
license: MIT
metadata:
  author: LordRasier
  version: "1.0.0"
---

# Level Design Techniques

## Activation Contract

Diagnose or design spatial decisions in 2D and 3D. Use [ownership](references/ownership.md) for boundaries with mechanics, attacks or camera work.

## Hard Rules

Keep movement, input, camera, collision and attack rules fixed. Flag dependencies. Separate observation, measurement, inference and proposal. A render cannot prove playability. Preserve all 55 IDs, names and study priorities.

Trace each test state from the actual start, including automatic triggers. For unreachable states, specify a separate test setup. Flag unknowns when evidence is missing.

## Decision Gates

- **Diagnose.** Trace the actual goal, abilities, view, scale and states to the first divergence. Test a competing cause. Stop before editing.
- **Propose.** Derive layout from local use, flows and player choices. Themes are examples. For new places compare two organizations in plan and section. Separate proximity, access, visibility and prerequisites. Stop at a proposal.
- **Implement or test.** Use [validation](references/validation.md). Follow project conventions. Edit only as authorized, retaining baseline and rollback. Report failed tests before repairs.

## Execution Steps

Pick the fewest relevant IDs. Read only the matching guides.

- [01–06 Lessons, recovery](references/techniques-01-learning.md) · [07–11 Pace, resources](references/techniques-02-pacing.md)
- [12–21 Jumps, timing, falls](references/techniques-03-traversal.md) · [22–27 Signs, turns](references/techniques-04-guidance.md)
- [28–35 Gates, branches, returns](references/techniques-05-exploration.md) · [36–44 Depth, reveal](references/techniques-06-views.md)
- [45–55 Encounters, cover](references/techniques-07-encounters.md)

Name a rival cause, one spatial change and observable pass/fail. Check the last reversible view, both approaches, state changes, recovery and return.

## Output Contract

Report intent, mode, IDs, owner, constraints, change, reproduction, evidence or prediction and remaining risk.

## References

For complex layouts or genre and projection choices use [method](references/method.md). Optional [archetypes](references/archetypes.md), [example](references/forest-house.md), [worksheet](assets/spatial-design-worksheet.md) and [sources](references/sources.md).
