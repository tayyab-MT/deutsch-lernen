# M4 · Contextual tutor · Tasks

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**M4.** Live verification belongs to the account owner. See the [current checkpoint](../../PROGRESS.md).

Use [verification](../../../VERIFICATION.md) for each task. Start with a failing behaviour check when implementing. Follow the numbered order and respect any owner-only checks. A labels refer to the local spec.

- [x] **M4-T01** A1 · Add the disconnected panel and a browser test that types a draft, toggles Tutor and submits locally with zero provider calls.
- [x] **M4-T02** A2 · Isolate sign-in using a dummy OpenRouter API-key response. Cover denial, state replay, account mismatch, expired identity and missing plan scope. Keep the original experiment tests green.
- [x] **M4-T03** A2 · Add owner confirmation, catalog check and disconnect. Assert a wrong or hidden model, missing OpenRouter API key or absent credit block results in zero inference calls.
- [x] **M4-T04** A4 · Extend validated state for pending work and counters. Round-trip a pre-M4 backup. Interrupt a submission, reopen and assert it waits for an explicit retry.
- [x] **M4-T05** A3 · Wire questions and answer review to the prepared context and model adapter. Check two distinct learner actions and a double click. Exercise the mixed interview set with a unique wrong answer, a grouped retry and a tutor review scoped to the original attempt. Reject wrong model, missing completion or empty output.
- [x] **M4-T06** A4 · Simulate quota, timeout and offline failures. Check another local set successfully before retrying. Verify no retry on reload.
- [x] **M4-T07** A5 · Invalidate results on navigation to a different target, restore and disconnect. Inspect synthetic export for forbidden data. Confirm original scores survive.
- [ ] **M4-T08** A6 · Check counters using fake responses. Offer the owner one supervised live review using the guide only after confirmation. Record a sanitised outcome or mark live verification pending.

Offline counters passed. Owner-only live review pending. See [progress](../../PROGRESS.md).

**Exit.** Verify every acceptance criterion, run the relevant suites, review changes and update [progress](../../PROGRESS.md). Report missing evidence. Stop for learner feedback.
