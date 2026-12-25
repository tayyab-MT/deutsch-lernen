# M11.1 · Vocabulary feedback · Tasks

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../docs/ROADMAP.md)

**Planned.** Implementation requires an explicit milestone start.

Use [verification](../../docs/VERIFICATION.md) for each task. Start with a failing behaviour check when implementing. Follow the numbered order and respect any owner-only checks. A labels refer to the local spec.

- [ ] **M11.1-T01** A1–A2 · Add `classifyRecall` to `src/shared/vocabulary-study.ts` (exact / close / wrong) and unit-test exact, close superset, close subset, wrong cases.
- [ ] **M11.1-T02** A1–A2 · Render the reason (expected answer plus explanation) for incorrect items in `src/client/Vocabulary.tsx`; keep `correct` binary.
- [ ] **M11.1-T03** A3 · Show which draft fields are empty on the disabled "Check vocabulary set" button.
- [ ] **M11.1-T04** A4 · Make the lookup button show a visible result or clear next step.
- [ ] **M11.1-T05** A5 · Run existing vocabulary suites (lexicon, storage, browser) to prove no state migration or behaviour break.

**Exit.** Verify every acceptance criterion, run the relevant suites, review changes and update [progress](../../docs/PROGRESS.md). Report missing evidence.
