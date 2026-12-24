# Verification and delivery

## Scope and boundaries

Work across the learner-authorised batch, respecting technical dependencies. Keep milestone acceptance criteria as the requirements checklist; deliver one integrated result per batch. Record the batch and base revision in PROGRESS before coding. Planning does not authorise unrequested milestones.

Test public behaviour through shared rule/storage operations and browser journeys. Use disposable SQLite data and simulated external providers. Keep real accounts, private learner data and paid requests out of automated checks. Offline tests cannot establish live entitlement, media rights or audio quality.

## Fast implementation loop

1. Read the relevant specs and inspect existing code. Make routine implementation decisions autonomously.
2. Implement a usable feature slice. Test-first work is optional; reproduce consequential bugs before fixing them.
3. Run type checks and affected tests when useful. Add tests for scoring, persistence, privacy, spending controls and meaningful failure paths. Skip trivial UI tests and tests that mirror implementation.
4. For persisted changes verify old snapshots, restart, duplicate submission, stale writes and transfer where affected. Failed operations must preserve recoverable state.
5. Keep new tests discoverable. Use a few coherent local commits. Avoid repeating documentation across files.

## Batch exit

Build once before browser tests, then run one combined verification for the batch:

```powershell
npm run build
npm test
npm run e2e
git diff --check
git status --short
```

Allow loopback access. Browser checks use the built app and disposable data. Prefer representative journeys over exhaustive UI combinations. Repeat only checks affected by later changes or unresolved failures; unchanged areas do not need repeated full runs.

Do one focused review against the base, covering spec fit and consequential regressions. Two separate review agents and compulsory review skills are unnecessary for routine delivery. Add independent review for authentication, spending controls or data-loss risks. Explicitly requested skills still apply, subject to the learner's instructions.

Keep draft preservation, accurate scoring, backward compatibility, privacy and spending controls. Isolate blocked features and finish independent milestones; report partial acceptance honestly. Owner-only media, hardware or live-account evidence cannot be replaced by simulations.

## Documentation and handoff

Update milestone task checklists and a short PROGRESS checkpoint at batch delivery. Change PRD, architecture or design docs only for durable decisions or scope changes. Record the revision, checks/results, material limitations and a short demonstration. No per-ticket status logs or separate delivery ceremony for each milestone in the batch.

Review and verify before merging locally. Preserve individual commits; never push without explicit permission. Wait for learner feedback at the agreed batch boundary.

## Session prompt

> Read AGENTS.md and docs/PROGRESS.md. Implement the authorised batch following its milestone specs. Use the streamlined verification workflow, make routine decisions autonomously, preserve learner data and commit locally. Deliver the integrated result at the batch boundary; continue independent work around isolated blockers.
