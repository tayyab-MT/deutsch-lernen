# M6 · Mistakes and adaptation · Tasks

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented.** Verification and learner-review checkpoint: [PROGRESS](../../PROGRESS.md).

Use [verification](../../../VERIFICATION.md) for each task. Start with a failing behaviour check when implementing. Follow the numbered order and respect any owner-only checks. A labels refer to the local spec.

- [x] **M6-T01** A1 · Establish stable attempt identity and add boundary tests for zero, 11 attempts, single-set evidence, 10/12, 11/12, 17/20 and assisted attempts.
- [x] **M6-T02** A2 · Tag the known article example. Check identical text in article and word-order tasks. Verify no double-counting after reload or backup restore.
- [x] **M6-T03** A3 · Build the mistake list, explanations and targeted retries. Add a prerequisite example and easier and harder variants for a pilot objective.
- [x] **M6-T04** A4 · Reuse the M5 selector. Test a long calendar gap, revisit, manual jump and same-day replay with synthetic study progression.
- [x] **M6-T05** A1 · Record the learner’s delayed-check policy before enabling it. Test hints, failure, success and mixed evidence on later study days.
- [x] **M6-T06** A5 · Produce a dismissible recommendation with visible evidence and unchanged plan until approval. Keep unconfirmed policy outputs in fixtures.

Evidence: [rule boundaries](../../../../tests/review.test.ts), [transfer and mastery](../../../../tests/vocabulary-storage.test.ts), [browser journeys](../../../../tests/adaptation.spec.ts). Includes score boundaries, article versus word order, hints, fresh checks, cross-surface assistance, backtracking and durable dismissal. Final suite results: [PROGRESS](../../PROGRESS.md).

**Exit.** Verify every acceptance criterion, run the relevant suites, review changes and update [progress](../../PROGRESS.md). Report missing evidence. Stop for learner feedback.
