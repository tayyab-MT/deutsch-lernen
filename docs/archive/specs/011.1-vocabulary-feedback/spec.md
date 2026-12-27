# M11.1 · Vocabulary feedback (grading alignment) · Specification

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Planned.** Implementation requires an explicit milestone start. See the [current checkpoint](../../PROGRESS.md).

Inputs — M5, M11 · [PRD](../../../PRD.md) P03, P10 · [Goethe grading research]

## Outcome

Adjust vocabulary recall grading to move closer to Goethe exam grading conventions: strict exact-match semantics stay, but close-but-not-exact answers are transparent about why they were marked incorrect, and expected answers are shown on check. Scoring stays binary and unchanged — no new schema, no persisted-state migration.

## Acceptance criteria

- **A1** After checking a recall set, each incorrect item shows the expected exact answer plus a plain-language classification: "exact" match, "close" (one contains the other), or "not matching". Close matches never flip `correct` to true.
- **A2** The classification is derived at render time from `(entry, direction, answer)` by a pure shared helper; `Recall.correct`, `assisted`, review schedule and persisted state are unchanged.
- **A3** All M5 behaviour (counters, assisted rules, due scheduling, persisted shape) remains valid under `validVocabulary` with no migration.
- **A4** Verified by unit tests covering exact, close-superset, close-subset, and wrong cases; existing vocabulary suites still pass.

## Out of scope

Writing-task criteria grading (separate future milestone, tracked in [WRITING-CRITERIA.md](../../../../WRITING-CRITERIA.md)). Synonym dictionaries, fuzzy matching beyond containment, partial-credit scoring, audio changes, changes to `Recall` record shape.
