# Architecture

## Day 1 application

Build a single modular application with React, TypeScript, Vite, CSS Modules and variables, Node.js, SQLite through Drizzle, and npm. Use Vitest and Playwright. Separate UI, learning logic, storage and integrations. Use native browser audio for listening. Speaking is instruction-only independent practice with persisted manual completion. No Whisper/whisper.cpp, microphone, transcription, speaking playback or evaluation pipeline.
Keep Markdown lessons and structured JSON curriculum, exercises, answer keys and vocabulary in Git. Keep personal notes, highlights, settings, progress, mistakes and mastery in private SQLite storage.

```text
Start-Deutsch.cmd → npm run build → Node loopback server
                                         ├─ built static assets → browser
                                         └─ SQLite + backup files
React workspace → shared grading rules → study snapshot → local HTTP → storage
local tutor session → shared provider adapter → OpenRouter
```

| Responsibility | Read first | Boundary |
| --- | --- | --- |
| Launch and session | [start](../src/server/start.ts), [HTTP server](../src/server/app.ts) | Random loopback port, private bootstrap redirect and per-launch cookie. Check Host and session. Require same origin for writes. Serve only allowlisted assets. |
| Workspace | [main](../src/client/main.tsx), [plan](../src/client/Plan.tsx), [grammar](../src/client/Grammar.tsx) | Render controls and route the active section. [useStudy](../src/client/useStudy.ts) serialises pending saves and warns on conflicts. |
| Rules | [study](../src/shared/study.ts), [exercise](../src/shared/exercise.ts), [grading](../src/shared/grading.ts) | Framework-independent state, attempts and scoring. One stable identifier per question and a lesson revision. |
| Content | [lesson](../content/grammar/introductions.md), [questions](../content/exercises/introductions.json) | Section IDs join Markdown to JSON. Never reuse an ID for a different objective. |
| Vocabulary and adaptation | [lexicon](../content/vocabulary-day-1.json), [practice bank](../content/exercises/adaptation.json), [recall rules](../src/shared/vocabulary-study.ts), [skill projections](../src/shared/skills.ts) | Versioned original content, stable attempt identity, independent evidence per objective. Fresh checks use distinct authored items; ordinary repeated recall cannot prove freshness. |
| Persistence | [storage](../src/server/storage.ts), [copies](../src/server/backups.ts) | Drizzle over Node SQLite. One preferences row and one versioned progress row. Private data outside Git. |
| Provider experiment | [test guide](../poc/README.md), [plan adapter](../poc/plan.mjs) | Separate fixed exercise. Legacy sign-in UI conflicts with the shared OpenRouter adapter. |
| Contextual tutor | [panel](../src/client/Tutor.tsx), [session](../src/server/session.ts), [state](../src/shared/tutor.ts) | The workspace uses its own registration beside the database. Session tokens and replies stay in memory. The owner must verify spending controls independently. Only explicit sends use saved learner context. |

### Shared settings

The workspace launcher resolves the project `.env` relative to the server module. Connect reads only `OPENROUTER_API_KEY` into the local session. The first explicit inference sends the credential. Connect skips remote validation and catalog discovery. The adapter rejects every route except `openrouter/free` and disallows redirects. A 401 or 403 clears the session and leaves pending work for manual retry.

Both launchers use [shared configuration](../src/shared/config.ts). See [ADR 0003](adr/0003-shared-config.md) for validation, privacy and stable storage identifiers.

### Current local protocol

- Read or write preferences and study with GET or POST to `/preferences` and `/study`. Study updates carry the last observed version. A successful write increments it. On 409 preserve the unsaved work and show recovery instructions. Never blindly replay a stale snapshot.
- GET `/backups` lists server-owned names. POST creates a manual copy. GET `/export` downloads plain JSON. POST `/restore` accepts a known local name or supplied snapshot with the current version. Validate before replacing data and create a recovery copy. Quarantine unreadable records separately.
- [Study](../src/shared/study.ts) combines day, last section and section entries with optional activity state. Day accepts 1 or 2. Section entries have draft and completion. Lesson revision 1 stores current set, drafts, hints and attempt lists. New grammar/practice attempts also carry day, set and freshness. Legacy attempts retain unknown dates and stable question/index identity. The database write version, content revision and export format have different purposes.
- Read legacy `deutsch-1` with empty counters and no pending work. New exports include a tutor draft and one optional pending question or review, keyed by submission UUID and question/attempt index. Resume requires an explicit retry. Counts reflect learner submissions, including interrupted requests, never exact plan consumption. Restore disconnects the tutor.
- Read and preserve `deutsch-2` snapshots. Vocabulary adds `deutsch-3`; targeted practice adds `deutsch-4`. All use the same validated study contract and recovery transaction. Recall keeps the active item IDs, mode, direction, drafts, reveals, attempts, introduction days, completed intervals and retry days. Earlier vocabulary drafts recover into a partial recall set without inventing review progress. UI feedback is derived from saved attempts. Duplicate submissions cannot add evidence. Dismissals persist across restart and transfer; suggestions never edit the five-hour plan.
- Lexical entry IDs connect vocabulary and targeted practice. Dictionary views, corrections and revealed feedback record bilingual assistance by entry, direction and study day, including revisits. Arrays preserve viewed days when backtracking; scalar reference days remain readable. Same-day copied answers cannot earn independent evidence through another surface. Section completion stays under learner control and is separate from proficiency.
- Review offsets are 1/3/7/14 study days. One due row per item, oldest first; a successful late review closes elapsed intervals, a miss retries on the next study day. Fresh skill checks require proficiency and a later study day. The pilot has two distinct three-item checks per supported objective; exhausting them shows an explicit limit. Independent cumulative scores and the latest fresh check determine proficiency/mastery. Hints disqualify that check. No calendar decay or automatic day advancement.
- A study change updates a dated backup. Backup rotation uses calendar dates. Learning rules use study days exclusively. See [ADR 0001](adr/0001-local-first.md).

## Reading and listening

Optional `literacy` state uses export format `deutsch-5` or later. Activity content lives in `content/activities/`; answers, assistance, annotations and pending note composition live in private study state. Anchors use revision/block/offset/quote; changed revisions remain unattached. Audio position is never persisted. The one allowlisted original-audio route supports byte ranges and session authentication. The [original recording](../content/media/appointment.wav) ships with the pilot. Tutor context excludes literacy notes.

## Integration rules

1. **Maintain backward compatibility.** Before adding fields update the strict validators, store, client, size bounds and import/export together. Accept snapshots without a lesson and with lesson revision 1. Preserve all supported [snapshot formats](../src/server/backups.ts) when adding new versions. Import old formats through a pure conversion that supplies empty new areas, preserves all prior data and rejects unknown future formats. Back up before destructive conversion. Test migration twice. Reject malformed, oversized or stale input without partial writes.
2. **Preserve identity.** Reference day, activity, content revision, question and submission identity across retries. A retry creates a new attempt. A repeated save of the same submission creates none. Give legacy attempts stable identities from original question and attempt order before changing their shape. Keep independent and assisted evidence separate.
3. **Avoid unbounded snapshots.** Keep recordings and raw tutor responses outside study JSON. Monitor payload growth as histories expand. The current server limit is 4,000,000 decoded characters. The import control allows 12,000,000 bytes. Test actual round trips including Unicode and envelope size. Never make a backup the app cannot import. Split large histories into transactional records before they exceed transport limits.
4. **Separate online work.** Only server code handles provider credentials. Follow the [tutor decision](adr/0002-openrouter-integration.md) for online requests. Return displayable feedback or typed failures. Keep session-only content separate from durable, validated learning evidence. An old response cannot attach to an edited answer, restored database or disconnected session.
5. **Keep the pilot small.** Add typed study areas and tested operations incrementally. Avoid generic plugin infrastructure. Use fixture study-day numbers for later intervals and weekly assessments. The pilot need not expose empty future days.

## Engineering checks

See [verification](VERIFICATION.md) and [workflow](WORKFLOW.md). Update this file when a planned boundary ships. Capture hard-to-reverse trade-offs in [decision records](adr/).

## Writing, speaking and assessment

Optional `writing`, `speaking` and `assessments` study areas export as `deutsch-6`; older formats remain readable. Writing preserves its working draft, selected immutable submission and explicit pending review identity. The existing tutor session resolves only the selected writing revision, with the shared model and effort. Generated feedback is bounded, validated and kept in client memory; safe quoted spans refer only to frozen text. No private literacy notes enter tutor prompts.

Speaking stores task selection and reported completion only. It has no microphone or speech-processing dependency and contributes no assessed score. Original instructions live in content/speaking/.

Assessment persists the selected area/item path, responses, assistance, previous exposure, status and accepted allocation. Practice estimates never prove mastery. Replayed disclosed questions are assisted, including exposure across concurrently started records. Schedule keys use manual study-day progression; future course content remains unavailable. Accepted allocations have one owner, total 300 minutes and retain assessment identity to prevent charging the same reservation twice. Late allocations can be deferred without carrying an old assessment reservation forward.

The versioned Day 1 manifest references original activities and validates seven section durations, IDs and source presence. The dashboard exposes curriculum and progress separately. Listening offers a labelled text fallback. Listening assessment remains unavailable.
