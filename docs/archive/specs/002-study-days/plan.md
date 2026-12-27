# M2 · Study days and recovery · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Retrospective.** Reconstructed from accepted decisions and the implementation. These records describe delivered work, not a contemporaneous plan.

## Reconstructed design

[Plan](../../../../src/client/Plan.tsx) uses [study state](../../../../src/shared/study.ts). Day 1 holds the plan. Day 2 is a boundary listing unfinished sections. The versioned save loop in [useStudy](../../../../src/client/useStudy.ts) preserves the latest draft. Calendar time enters [backup rotation](../../../../src/server/backups.ts) only.

[Storage](../../../../src/server/storage.ts) checks versions and coordinates restore with validated snapshots. Automatic copies replace that date’s copy. Manual and recovery copies have unique names. A damaged progress row can be quarantined. Corruption of the entire database file was not demonstrated.

## Checks and boundaries

[Storage tests](../../../../tests/storage.test.ts) advance a supplied clock, test collisions and restore. [Browser journeys](../../../../tests/study.spec.ts) exercise restart, navigation, transfer and restore cancellation. Use disposable files only.

## Demonstration

In Writing enter a synthetic draft. Restart, resume, advance and revisit. In Settings export it, edit it and restore the export. Restore the recovery copy to retrieve the edit.

## Evidence

`3fe4e43` storage, `a434f3b` workspace and `069ef41` recovery safeguards. This predates the M3 lesson field.
