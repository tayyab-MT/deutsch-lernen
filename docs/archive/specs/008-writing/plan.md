# M8 · Writing · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented in the M8-M11 batch.** See [PROGRESS](../../PROGRESS.md) for verification and remaining capability limitations.

## Activity and flow

Use [the recruiter task](../../../content/day-1.md). Replace the writing preview with an editor and feedback panel. Preserve existing M2 writing text as an unsubmitted draft. Keep one task at a time. Show the effective length limit and preserve pasted text without silent truncation. No hard score from length alone.

Keep prompt ID, content revision, draft, immutable submissions with revision IDs, assistance and pending status. Save before requesting feedback. A new edit creates a working copy. Retrying a failed request targets the original revision without duplicating submissions. Never autosend on restore.

## Feedback contract

Extend [M4](../004-tutor/plan.md) with a writing intent. Send only the prompt, selected text, learning objective and relevant level. Request a summary, ordered issues (quoted substring, occurrence, target or incidental kind, explanation and suggested replacement), alternative phrasing, vocabulary suggestions and optional estimated level with uncertainty. Treat output as untrusted text. Resolve quotes against the frozen revision. On ambiguous or overlapping spans show an unanchored list. Reject unusable responses and keep the original.

Keep generated commentary in memory. Persist learner text and locally derived submission state, not model prose. A user who wants a suggestion edits the draft explicitly. Do not infer mastery from an informal estimate. Update transfer validation for every durable field.

## Verification

Test umlauts, repeated words, multiline text, overlaps, markup-like strings, a response arriving after an edit, malformed output, offline use and reload during a pending review. Use a provider fixture only.

## Implementation map

- Writing — start with [workspace navigation](../../../../src/client/main.tsx) and [section routing](../../../../src/client/Plan.tsx). Suggested UI units — Writing, RevisionFeedback. Call the M4 adapter through one named writing intent. No direct provider calls from the editor.
- In [shared rules](../../../../src/shared/) define prompt, frozen submission and feedback anchors. Reuse existing identifiers. Follow the [state contract](../../../ARCHITECTURE.md) for anything persisted. Preserve prior previews and drafts on upgrade.
- Add focused rule checks and a Playwright journey in [tests](../../../../tests/). Include old feedback arriving after a new draft and a quota interruption. Update test discovery and verify the checks appear.

## Demonstration

Draft the email, request feedback, edit before the reply and compare revisions. Restart mid-edit. Simulate a quota failure and continue with the local checklist.
