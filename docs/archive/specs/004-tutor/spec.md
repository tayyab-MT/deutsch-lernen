# M4 · Contextual tutor · Specification

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**M4.** Live verification belongs to the account owner. See the [current checkpoint](../../PROGRESS.md).

Inputs — M1–M3 · [PRD](../../../PRD.md) P03, P09, P10 · [Pilot stories](../000-pilot/spec.md) 12, 13

## Outcome

Ask a question beside the active exercise and request a review of a rejected answer without copying text between apps. Keep local grading fast and preserve the original answer when help is unavailable.

## Example

The learner enters a plausible introduction outside the key. Local feedback remains visible. Choosing **Review with tutor** sends the selected answer and its objective after OpenRouter access is confirmed. Show the explanation beside the attempt and let the learner retry without silently changing the local score.

## Acceptance criteria

- **A1** Open, close and reopen Tutor in a lesson without losing a draft or focus. Disconnected users can still check answers locally. Only an explicit connect action begins sign-in.
- **A2** Block inference without a verified session, OpenRouter API key present, owner-confirmed credit block and the approved model in the account catalog. Sign-in success alone is insufficient. Disconnect clears local credentials and transient feedback.
- **A3** One learner submission produces at most one inference, including double clicks. Send only selected context. Show a completed answer for the expected model. Never show partial output as final.
- **A4** On quota, offline, timeout, cancellation, expired access or mismatched output, explain the state, keep learner work and allow independent practice. Restart never sends pending work. Retry requires an explicit action.
- **A5** Ignore results for a stale attempt, restored workspace or disconnected session. Never overwrite original answer, grade or help history. No tokens, account identity or raw model output in study exports.
- **A6** Count initiated requests and outcomes without content. Show provider usage only when available. Owner separately verifies useful feedback and usage under the cap.

## Out of scope

Paid APIs, model fallback, background grading, automatic resubmission, full chat history, writing rubrics, speech and proficiency calculations.
