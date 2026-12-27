# M7 · Reading and listening · Specification

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented with local audio now downloaded (WAV at .\.local\M7_audio\m7-german.wav).** See [PROGRESS](../../PROGRESS.md) for verified features and the explicit audio exception.

Inputs — M3, M5 · [PRD](../../../PRD.md) P03, P05, P07, P10 · [Pilot stories](../000-pilot/spec.md) 15, 16

## Outcome

Read a professional introduction and follow a spoken appointment message. Keep the source available while answering, and look up a word without leaving the task.

## Acceptance criteria

- **A1** Show the passage alongside grouped questions. Opening lookup or switching sets preserves answers and the passage. Keyboard users can move between them.
- **A2** Every clip has a source, level, access mode, reuse decision, transcript status and fallback. Use official links where redistribution is uncertain. Handle blocked or unavailable media without losing work.
- **A3** For approved playable material, provide pause, replay and speed. Offer transcript lookup and dictation only where supported. Do not retain playback position across sessions.
- **A4** Provide vocabulary listening recognition from M5 and comprehension checks. Reopening retains drafts, assistance and feedback. Mock-mode controls can restrict support.
- **A5** Persist personal highlights and notes separately from distributable content. Never include these in tutor context or expose a save-AI-answer feature.

## Out of scope

Bulk copying, automatic media scraping, mandatory streaming, restoring playback position or building a complete listening catalogue.
