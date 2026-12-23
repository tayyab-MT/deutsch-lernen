# M9 · Speaking · Technical plan

[Spec](spec.md) · [Plan](plan.md) · [Tasks](tasks.md) · [Roadmap](../../docs/ROADMAP.md)

**Planned.** Implementation requires an explicit milestone start. See the [current checkpoint](../../docs/PROGRESS.md).

## Feasibility before integration

Run a local device trial with consent and non-sensitive German samples. Evaluate a multilingual [Whisper](https://github.com/openai/whisper) implementation and an installed local German voice. Document dependency licence, download and disk sizes, setup, cold and warm latency, transcription of names, numbers and umlauts, and learner judgement. Do not install extra software or fetch models silently. Confirm tools work without a remote speech endpoint. If unsuitable, keep the prompt, timer, replay where available, and typed conversation. Report the missing capability before changing scope.

## Interaction and privacy

Separate capture, transcription and playback from conversation. Suggested sequence — idle → requesting permission → recording → review locally → confirm text → waiting for reply → next turn or finish. Cancel can return to idle from every transient state. Stop all tracks and revoke object URLs, including on unmount or a permission grant arriving after cancellation. Enforce one active microphone and one outstanding provider request. Never restart recording automatically.

Prompts come from [Day 1](../../docs/content/day-1.md). Use short turns and send only necessary text. Keep media buffers and assistant turns in memory. Save only learner-confirmed drafts, completed turns and task state, with clear disclosure. Resume as a new exchange after restart if conversational context is lost. No permanent raw recording, no automatic resend and no audio in snapshots. An unreviewed transcript is never scored as an error.

## Verification

Use simulated device, transcription and provider boundaries. Verify no network call during recording or transcription, denied permission, silence, cancelled capture, missing local voice, quota in mid-turn and late responses. A synthetic browser test cannot certify microphone or voice quality.

## Implementation map

- Speaking — start with [workspace navigation](../../src/client/main.tsx) and [section routing](../../src/client/Plan.tsx). Suggested UI units — Speaking, TranscriptReview. Add local device adapters outside the view. M4 handles confirmed conversational text only.
- In [shared rules](../../src/shared/) define turn state, device capability and confirmed text. Reuse existing identifiers. Follow the [state contract](../../docs/ARCHITECTURE.md) for anything persisted. Preserve prior previews and drafts on upgrade.
- Add focused rule checks and a Playwright journey in [tests](../../tests/). Include denied microphone, cancelled recording, final feedback and cleanup. Update test discovery and verify the checks appear.

## Demonstration

Introduce yourself without granting microphone access. Then use an approved local setup or clearly identified fixture, edit a transcript, answer one follow-up, end the exchange and review feedback. Repeat with quota exhausted.
