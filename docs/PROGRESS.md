# Development checkpoint

**Paused by learner. M3 implemented, learner review pending. M4 has not started.** Documentation work covers M0–M12. Do not start implementation until the learner resumes it. A request to review the docs is not a request to code.

## Last verified application

| Milestone | Evidence at delivery | Learner feedback |
| --- | --- | --- |
| M0 | Pilot scope and test boundaries recorded in `089a9a3` | Proceeded to M1 |
| M1 | Windows launch and settings verified through `76ef2cf` | Accepted for now |
| M2 | Save, restart, advancement, backup and recovery through `069ef41` | Proceeded to M3 |
| M3 | Build, 12 Vitest checks and 6 Playwright checks passed at delivery, through `bc48d55` | Awaiting review |

Try [the launcher](../Start-Deutsch.cmd) → Grammar → hint → submit → retry → restart and resume. Review the [M3 criteria](../specs/003-grammar/spec.md). Other sections remain previews. Day 2 shows unfinished work.

The separate [tutor experiment](../poc/README.md) passed nine offline checks. The learner reported one successful sign-in and one three-sentence correction with the approved model. The first two errors were fixed and the third sentence accepted. With the app cap at 90%, usage displayed 0%. That display cannot establish exact consumption, credit spend or capacity for a full day.

## Next handoff

1. Record M3 feedback. If changes are requested, resolve those within M3. If the learner explicitly starts M4, use [M4 spec](../specs/004-tutor/spec.md), [plan](../specs/004-tutor/plan.md) and [M4-T01](../specs/004-tutor/tasks.md). Never start a live request from an automated test.
2. For the next session replace this checkpoint with the active task ID, last verified revision, test evidence, unresolved risk and next safe action. Keep this page short. All milestones are indexed in the [roadmap](ROADMAP.md).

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
