# M7 · Reading and listening · Technical plan

> **Historical record.** Earlier guidance may be obsolete. See the [pilot archive](../../README.md) for context and current tracking.

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../ROADMAP.md)

**Implemented with local audio now downloaded (WAV at .\.local\M7_audio\m7-german.wav).** See [PROGRESS](../../PROGRESS.md) for verified features and the explicit audio exception.

## Content and rights

Use the [pilot material brief](../../../content/day-1.md) for original text and checks. Prefer existing free, suitable material. Start with [Goethe A1 adult exam training](https://www.goethe.de/en/spr/prf/ueb/pa1.html). Verify the actual clip’s level, relevance, availability, transcript and licence before using it. Record source title, URL, review date, rights evidence, permitted actions and attribution alongside content. Free viewing alone does not establish redistribution permission. No downloaded assets in this planning phase.

## UI and data

Add a typed activity with stable content ID, revision, text blocks, optional vocabulary spans, media mode (local, authorised stream, link only or unavailable), optional licensed transcript and question-set references. Do not accept arbitrary learner URLs. The [local server](../../../../src/server/app.ts) currently restricts assets and remote connections. Prefer local original recordings with documented rights or explicit external links. For approved local audio add a narrowly scoped media route with correct MIME and seek support. Never expose the storage directory or relax the entire content policy.

Use the existing set interface and M5 lookup. Constrain audio controls to capabilities. Never infer that external playback completed. Provide an independent text task when unavailable and label it separately from listening evidence. Keep optional transcript use visible in attempt provenance.

Anchor annotations by activity, content revision, block ID, offsets and selected substring. Validate offsets. Preserve unattached notes when content changes and ask before reattaching. Render as text. Retain drafts, set ID and notes in snapshots. No playback time, scroll, recording or third-party access token.

## Verification

Use original short fixtures, a dead source, transcript absent, link-only and playable variants. Test hidden assistance controls and reset playback on remount. Test notes containing markup and a changed content revision. Domain checks use facts from the original message, not transcript text copied from an external source.

## Implementation map

- Reading and Listening — start with [workspace navigation](../../../../src/client/main.tsx) and [section routing](../../../../src/client/Plan.tsx). Suggested UI units — Reading, Listening, Annotations. Keep the M5 lookup contract and add source-specific metadata. Never store external documents or recordings in the progress snapshot.
- In [shared rules](../../../../src/shared/) define passage, media capability, annotation and answer state. Reuse existing identifiers. Follow the [state contract](../../../ARCHITECTURE.md) for anything persisted. Preserve prior previews and drafts on upgrade.
- Add focused rule checks and a Playwright journey in [tests](../../../../tests/). Include linked-only source, unavailable player, restored annotation. Update test discovery and verify the checks appear.

## Demonstration

Read the pilot profile, annotate a phrase and answer the first set. Replay the appointment, open a transcript if permitted and answer. Restart. Show restored drafts and no restored audio position. Simulate a missing clip.
