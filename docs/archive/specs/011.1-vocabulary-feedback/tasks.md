# M11.1 · Vocabulary feedback (grading alignment) · Tasks

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Planned.** Implementation requires an explicit milestone start.

Use [verification](../../../VERIFICATION.md) for each task. Start with a failing behaviour check when implementing. Follow the numbered order and respect any owner-only checks. A labels refer to the local spec.

- [ ] **M11.1-T01** A1–A2 · Add `classifyRecall` to `src/shared/vocabulary-study.ts` (exact / close / wrong) and unit-test exact, close superset, close subset, wrong cases.
- [ ] **M11.1-T02** A1–A2 · Render reason (expected answer + explanation) for incorrect items in `src/client/Vocabulary.tsx`; keep `correct` binary.
- [ ] **M11.1-T03** A3–A5 · Run existing vocabulary suites (lexicon, storage, browser) to prove no state migration or behaviour break.

**Exit.** Verify every acceptance criterion, run the relevant suites, review changes and update [progress](../../PROGRESS.md). Report missing evidence.
