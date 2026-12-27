# M1 · Workspace foundation · Specification

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Retrospective.** Reconstructed from accepted decisions and the implementation. These records describe delivered work, not a contemporaneous plan.

Inputs — M0 · [PRD](../../../PRD.md) P01, P02, P10 · [Pilot stories](../000-pilot/spec.md) 1, 2

## Outcome

Open a local workspace in a browser and adapt the reading surface for a long session. The first launch should require no database setup.

## Acceptance criteria

- **A1** Launching on Windows opens the private loopback workspace and initialises SQLite outside Git. A request without a session cannot access preferences.
- **A2** Use both panels, resize with arrow keys, enter Focus and restore the previous layout with Escape.
- **A3** Change text size, theme and menu state. Refresh immediately and reopen a new session. Preferences survive. Reject invalid or foreign writes.

## Out of scope

Actual graded content, study progress, live tutoring and mobile layout.
