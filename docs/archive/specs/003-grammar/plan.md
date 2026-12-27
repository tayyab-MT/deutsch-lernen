# M3 · Grammar and exercise engine · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Retrospective.** Reconstructed from accepted decisions and the implementation. These records describe delivered work, not a contemporaneous plan.

## Reconstructed design

[Markdown](../../../../content/grammar/introductions.md) and [exercise data](../../../../content/exercises/introductions.json) share set IDs. [Grammar](../../../../src/client/Grammar.tsx) renders the current set. [Grading](../../../../src/shared/grading.ts) compares prepared keys, normalised forms and enumerated incidental errors. It cannot judge arbitrary German. [Exercises](../../../../src/shared/exercise.ts) keep immutable attempts separate from new drafts and retain feedback across retries. A retry in progress reopens a set.

## Checks and boundaries

[Rule tests](../../../../tests/grammar.test.ts) exercise objectives, spelling, help provenance, repeated checks and grouped retries. [Chrome](../../../../tests/grammar.spec.ts) completes all sets and exercises individual retry in the first set. The combined mixed-set retry path has rule coverage. Add a dedicated browser case when next modifying that flow. The M2 grammar draft remains readable. Retest answer variants explicitly when changing keys.

## Demonstration

In the word-order set enter “Ich habe eine Termin.” for the first prompt. Complete the other answers, deliberately misplace one verb, submit and retry. Compare attempts. Check assistance status after the reveal.

## Evidence

`9eaac7d` content and rules, `99b48a6` UI and `bc48d55` review fixes. At delivery 12 Vitest and 6 Playwright checks passed. Learner evaluation is tracked separately.
