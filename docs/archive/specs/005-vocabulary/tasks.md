# M5 · Vocabulary and review · Tasks

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented.** Verification and learner-review checkpoint: [PROGRESS](../../PROGRESS.md).

Use [verification](../../../VERIFICATION.md) for each task. Start with a failing behaviour check when implementing. Follow the numbered order and respect any owner-only checks. A labels refer to the local spec.

- [x] **M5-T01** A1 · Validate an invalid sample first, then author and audit 30 Day 1 entries with the allocation and grammar fields.
- [x] **M5-T02** A2 · Implement search and the entry view. Verify a noun, verb and phrase display only their relevant fields.
- [x] **M5-T03** A2 · Connect a grammar word to lookup. Check keyboard focus, unknown-word behaviour and absence of examples in lookup.
- [x] **M5-T04** A3 · Add grouped recognition, flashcard reveal and typed production. Verify counters, prior answers, alternate spellings and assisted retries.
- [x] **M5-T05** A4 · Add review scheduling and the Revision surface. Test introduction through Day 15 with a fake study day, then verify Day 2 manually.
- [x] **M5-T06** A5 · Save midway, restart and restore into a fresh profile. Verify word links, separate counters, due state and missing-audio behaviour.

Evidence: [lexicon checks](../../../../tests/vocabulary.test.ts), [storage/review checks](../../../../tests/vocabulary-storage.test.ts), [browser journeys](../../../../tests/vocabulary.spec.ts). Covers inflections, alternatives, assistance, Day 2, Days 4/8/15 fixtures, recovery and both themes. Final suite results: [PROGRESS](../../PROGRESS.md).

**Exit.** Verify every acceptance criterion, run the relevant suites, review changes and update [progress](../../PROGRESS.md). Report missing evidence. Stop for learner feedback.
