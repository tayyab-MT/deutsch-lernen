# Verification and delivery

## Scope and boundaries

Follow the [daily workflow](WORKFLOW.md) and [agent instructions](../AGENTS.md). Use the approved GitHub issue, parent spec and dependencies for scope and acceptance criteria. Planning and labels alone never authorise implementation.

Use disposable SQLite data and simulated external providers. Keep real accounts, private learner data and paid requests out of automated checks. Offline tests cannot establish live entitlement, media rights or audio quality.

## Strict TDD for features and fixes

1. Choose one behaviour from the issue. Standing approval covers browser journeys, public domain functions, storage operations and server endpoints. Ask before adding another test boundary.
2. Write one failing test and run it. Confirm that it fails for the intended reason. For a bug, reproduce the defect in that test.
3. Make the smallest change that passes. Run the test again before starting the next behaviour. Refactor during review with passing tests.
4. Run affected checks. Cover relevant scoring, privacy, spending controls and failure paths. For persistence changes check old snapshots, restart, duplicate submission, stale writes and transfer. Failed operations must preserve recoverable state.
5. Check discovery with `npx vitest list --filesOnly` and `npx playwright test --list`. [Vitest](../vitest.config.ts) discovers `tests/**/*.test.ts` recursively, including the five previously omitted vocabulary-study cases. [Playwright](../playwright.config.ts) runs top-level `tests/*.spec.ts` browser and endpoint checks. The [proof of concept](../poc/README.md#offline-verification) has separate checks.

## Offline coverage

| Day 1 journey | What to check in Playwright |
| --- | --- |
| Launch and resume | Private launch, section navigation, focus mode and saved display preferences after restart |
| Grammar and revision | Hinted draft, original mistake after retry, missed greetings and assisted answers |
| Vocabulary | Saved production set, reveal and browsing effects on independent recall and recognition |
| Reading and listening | Saved passage answer, private annotation edits and deletion, local playback and assisted text practice |
| Writing and speaking | Resumed work, preserved submission and self-reported speaking |
| Assessment | Pause the diagnostic, restart and continue answering |
| Progression | Advance with unfinished work, revisit and complete it manually |
| Recovery | Transfer a draft, reject a corrupt import and recover the replaced draft after restart |

The [tutor endpoint suite](../tests/tutor.spec.ts) replaces obsolete redirect consent checks with simulated OpenRouter JSON connection, cookie and origin checks, configured free routing, duplicate prevention, private data exclusions and stale replies after edits or disconnect. Use disposable keys for file loading and reconnect tests. Verify zero provider calls during connection and after a route mismatch. Simulated 401, 403, 429 and 503 responses check that independent saves still work without automatic retry. These checks cannot establish live access, model catalog availability, account eligibility or actual billing.

Compared with `fc9b112`, browser coverage no longer exercises immediate refresh before save acknowledgement, keyboard panel customisation, detailed dictionary and theme combinations, Day 2 mastery or the full adaptive practice matrix. Tutor focus, interrupted prompts, manual retry after reload, navigation during feedback and session-only feedback display remain unverified in the browser. Playback and self-report cannot establish audio quality or spoken performance.

## Combined verification

From the [project root](../README.md), build before running browser tests. Run the combined checks on the integrated change.

```powershell
npm run build
npm test
npm run e2e
git diff --check
git status --short
```

Allow loopback access. Browser checks use the built app and disposable data. Prefer representative journeys over exhaustive UI combinations. Repeat only checks affected by later changes or unresolved failures; unchanged areas do not need repeated full runs.

Review the diff against the base for issue acceptance and consequential regressions. Add independent review for authentication, spending controls or data-loss risks. Fix findings and recheck affected behaviour.

Keep draft preservation, accurate scoring, backward compatibility, privacy and spending controls. Isolate blocked features and finish independent approved work. Report partial acceptance honestly. Owner-only media, hardware or live-account evidence cannot be replaced by simulations.

## Documentation and handoff

Keep active status in GitHub Issues. Update durable docs when decisions change. Once implementation is authorised, commit, push and open the PR autonomously. Include the revision, checks and results, limitations, what the learner can try and next steps. Resolve findings through the PR.

Merge only after checks pass and the user explicitly approves that PR’s merge. Follow the [workflow](WORKFLOW.md) for cleanup.
