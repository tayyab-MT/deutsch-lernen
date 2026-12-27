# M8 · Writing · Specification

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented in the M8-M11 batch.** See [PROGRESS](../../PROGRESS.md) for verification and remaining capability limitations.

Inputs — M3–M4, M6 · [PRD](../../../PRD.md) P03, P07, P09, P10 · [Pilot stories](../000-pilot/spec.md) 10, 13, 17

## Outcome

Write an introduction to a recruiter, receive prioritised feedback and revise it without losing any submitted version. Keep writing if the tutor goes offline.

## Acceptance criteria

- **A1** One prompt and one expandable editor support a long task. Persist the draft, display word count and offer a local self-check without requiring a connection.
- **A2** Submitting freezes a revision and records its objective. An explicit feedback request targets that revision alone. No inference during typing.
- **A3** When available, display highlighted issues, concise English explanations, corrected wording, natural alternatives, useful vocabulary and an explicitly unofficial level estimate. Distinguish purpose and language feedback.
- **A4** A revised draft and original stay accessible. An old response never marks up newer text. Missing or malformed spans cannot corrupt the editor.
- **A5** At quota or on disconnect, preserve the draft and revision. Offer manual retry and independent completion. Restoring a backup never resends work or restores raw tutor replies.

## Out of scope

An official level judgment, compulsory AI use, automatic replacement of learner text or permanent chat storage.
