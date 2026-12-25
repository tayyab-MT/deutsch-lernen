# M11.1 · Vocabulary feedback · Specification

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../docs/ROADMAP.md)

**Planned.** Implementation requires an explicit milestone start. See the [current checkpoint](../../docs/PROGRESS.md).

Inputs — M5, M11 · [PRD](../../docs/PRD.md) P03, P10 · Testing log L5, L12 · [Goethe grading research](../../docs/TESTING-LOG.md)

## Outcome

After checking a vocabulary recall set, the learner sees why each answer was marked correct or incorrect: the expected answer, how close their attempt was, and a clear next step. Close-but-not-exact answers (e.g. "job application" for "application") remain binary-graded but receive an explanatory "close" note. Scoring itself stays binary and unchanged.

## Acceptance criteria

- **A1** After checking a recall set, each answered item shows the expected exact answer, the learner's answer, and a plain-language classification: "exact", "close" (one contains the other), or "not matching".
- **A2** A "close" classification never changes the `correct` boolean, the assisted flag, the review schedule or any persisted state. It is derived at render time from `(entry, direction, answer)` by a shared pure helper.
- **A3** The "Check vocabulary set" button, while disabled, indicates which draft fields are still empty (per L12).
- **A4** The "Look up German word" button produces a visible result or clear next step after clicking (per L5). It never silently does nothing.
- **A5** All M5 behaviour (counters, assisted rules, due scheduling, persisted shape) is unchanged. `validVocabulary` accepts existing learner data without migration.

## Out of scope

Writing-task criteria-based grading (tracked separately in [WRITING-GOETHE-ALIGNMENT.md](../../WRITING-GOETHE-ALIGNMENT.md)). Synonym dictionaries, fuzzy matching beyond containment, partial-credit scoring, audio changes and any change to the `Recall` record shape.
