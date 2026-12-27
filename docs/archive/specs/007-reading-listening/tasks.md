# M7 · Reading and listening · Tasks

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented with local audio now downloaded (WAV at .\.local\M7_audio\m7-german.wav).** See [PROGRESS](../../PROGRESS.md) for verified features and the explicit audio exception.

Use [verification](../../../VERIFICATION.md) for each task. Start with a failing behaviour check when implementing. Follow the numbered order and respect any owner-only checks. A labels refer to the local spec.

- [x] **M7-T01** A1 · Add the original profile with a validated answer key. Pair passage and questions. Check keyboard navigation and lookup while preserving a draft.
- [x] **M7-T02** A2 · Inventory real candidate sources and rights. Default unknown rights to external links. Verify a missing source never blocks text practice.
- [x] **M7-T03** A3 · Implement player controls for a permitted fixture. Exercise replay and speed, reset on reopening, and hide unsupported transcript or dictation controls.
- [x] **M7-T04** A4 · Connect the vocabulary listening mode, grouped comprehension and optional dictation. Test a valid answer, a miss and assisted transcript use.
- [x] **M7-T05** A5 · Add annotation anchors, edit and delete controls, revision mismatch recovery and backup transfer. Verify no private notes enter simulated tutor requests.
- [x] **M7-T06** A2 · Before claiming real listening delivery, attach rights evidence and demonstrate usable audio. Record missing permission or quality as a limitation.

Checkpoint: reading/fallback/annotation implementation and regression checks exist. Audio now downloaded: WAV at .local\M7_audio\m7-german.wav; player demo ready. See [PROGRESS](../../PROGRESS.md). Do not mark the milestone delivered from text-only evidence.

**Exit.** Verify every acceptance criterion, run the relevant suites, review changes and update [progress](../../PROGRESS.md). Report missing evidence. Stop for learner feedback at the authorised batch boundary; continue between milestones inside that batch.
