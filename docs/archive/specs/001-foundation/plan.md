# M1 · Workspace foundation · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Retrospective.** Reconstructed from accepted decisions and the implementation. These records describe delivered work, not a contemporaneous plan.

## Reconstructed design

[Launcher](../../../../Start-Deutsch.cmd) installs locked packages if needed, builds the browser bundle and opens the [Node entry point](../../../../src/server/start.ts). [HTTP handling](../../../../src/server/app.ts) exchanges a private local path for a scoped HttpOnly cookie and checks local origin on writes.

[Workspace](../../../../src/client/main.tsx) renders a navigation panel, study surface and optional tutor. Focus is transient. [Preference bounds](../../../../src/shared/preferences.ts) constrain text scaling and widths on both sides. A queue preserves update order. Saving starts promptly because delaying it previously lost fast changes.

## Checks and boundaries

Use [app](../../../../tests/app.spec.ts), [refresh](../../../../tests/reload.spec.ts), [HTTP](../../../../tests/launch.spec.ts) and [storage](../../../../tests/storage.test.ts) tests. Direct in-process launch cannot by itself prove a Windows browser opened. Keep OS launch as a manual check.

## Demonstration

Open the launcher, toggle dark mode, move a separator with arrow keys, hide the menu and reload immediately. Restart. Confirm preferences and normal focus behaviour.

## Evidence

`2548394` implemented the foundation, `1d3ded9` fixed persistence and launch privacy, `76ef2cf` recorded Windows verification. The original workspace contained preview content.
