# Development checkpoint

**M5 and M6 in progress on `feature/m5-vocabulary`, based on `a152b1a`.** Learner authorised both milestones and approved the 85% / 12-attempt proficiency rule plus a later fresh 3/3 mastery check. Implementation remains incomplete. Do not treat this branch as milestone acceptance.

Current work includes the 30-entry authored bank, validation, vocabulary and revision screens, transfer of vocabulary state, grammar dictionary lookup and initial mistake projections. Build and 22 Vitest checks pass. The new browser journey verifies vocabulary recovery and lookup, with Escape-focus verification still pending at this checkpoint.

Continue with M5-T02 onward. Finish authored word links, robust active-set recovery, review transitions and independent versus assisted evidence. M6 still needs fresh delayed-check content and delivery, targeted variants, persistent dismissal, broader boundary tests and reviewed integration. Both milestone checklists remain open. No live provider calls were made.

## Last verified application

| Milestone | Evidence at delivery | Learner feedback |
| --- | --- | --- |
| M0 | Pilot scope and test boundaries recorded in `089a9a3` | Proceeded to M1 |
| M1 | Windows launch and settings verified through `76ef2cf` | Accepted for now |
| M2 | Save, restart, advancement, backup and recovery through `069ef41` | Proceeded to M3 |
| M3 | Build, 12 Vitest checks and 6 Playwright checks passed at delivery, through `bc48d55` | Learner authorised M4 without recording M3 review |
| M4 | Through `d6faded`, build, 18 Vitest, 12 Chrome journeys and 9 isolated experiment checks passed. Standards and spec review fixes retested. | Live verification pending |

Try [the launcher](../Start-Deutsch.cmd) → Grammar → hint → submit → retry → restart and resume. Review the [M3 criteria](../specs/003-grammar/spec.md). Other sections remain previews. Day 2 shows unfinished work.

The separate [tutor experiment](../poc/README.md) passed nine offline checks. The learner reported one successful sign-in and one three-sentence correction with the previous model. The tutor and experiment now use the [shared configuration](../src/shared/config.ts). Live model access and feedback remain unverified. The first two errors were fixed and the third sentence accepted. With the app cap at 90%, usage displayed 0%. That display cannot establish exact consumption, credit spend or capacity for a full day.

## Next handoff

1. Follow the [M4 owner check](../specs/004-tutor/plan.md#owner-check-for-m4-t08) for one optional live review. The workspace has a separate registration. Recheck the recommended cap and credit block. Stop if uncertain.
2. Record sanitised feedback and usage evidence. Simulations covered consent, model selection, targeted review after retry, quota, cancellation, stale replies, backup transfer and manual recovery. Never infer live access or advance to [M5](ROADMAP.md) without learner feedback.

## Decisions and evidence still needed

| When | Unknown | Safe work until resolved |
| --- | --- | --- |
| M4 | Live eligibility, exact usage outcome and feasibility of repeated requests | Simulate the provider. Account owner checks spending controls before any live inference. |
| M5–M6 | Response to missed reviews, skipped or revisited study days, evidence window and delayed mastery threshold | Use [review proposals](../specs/006-adaptation/plan.md) in isolated tests. Confirm before applying to real scores. |
| M7 | Audio suitability, reuse rights and transcript availability | Link to official material. Use original fixtures for testing. |
| M9 | Local transcription accuracy, voice quality and device performance | Provide independent prompts. No upload or paid substitute. |
| M10 | Diagnostic branching, partial assessment completion and how to redistribute time | Preview [proposed rules](../specs/010-assessment/plan.md) before committing recommendations. |
| M12 | Usability, real allowance and readiness for more course content | Learner evaluation required. Never infer sign-off. |

## Documentation provenance

The original four documents are recoverable at `5a79eae` using Git. The former product decisions map to [PRD](PRD.md), [design](design/design-system.md), [architecture](ARCHITECTURE.md) and its decisions. The Day 1 spec maps to [M0](../specs/000-pilot/spec.md) and milestone acceptance criteria. The overview and roadmap map to this checkpoint, the README and [delivery sequence](ROADMAP.md). The working agreement stays in [AGENTS.md](../AGENTS.md).
