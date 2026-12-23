# Handoff to Codex in VS Code

Last reviewed 23 December 2026. Open the whole project folder, `D:\aa-chatgpt-german`, in VS Code. Start a Codex session at that root so it finds [AGENTS.md](../AGENTS.md). This handoff captures the project conversation through the Windows migration request.

## What the learner wants

The learner wants to start studying soon and understand how a well-engineered product is built. Keep planning proportional to a personal app. A1 to Goethe B1 in roughly one month is an ambition. No exam date, fixed number of study days or guarantee of readiness was agreed. Work and everyday situations matter alongside the exam.

Long chat threads made one-question-at-a-time exercises tiring. Large answer sheets were also unwelcome. Present three questions together and review that set. Early practice with articles and accusative endings became frustrating when unrelated errors dominated feedback. Teach the intended concept first, then revisit patterns across exercises.

For example, during a word-order drill, “Ich habe eine Termin” earns credit for word order. Show “Ich habe einen Termin” briefly and track the article issue separately. During an article drill the same error affects the target score. Do not assume a single error proves whether gender or case was misunderstood.

## Where the conversation stopped

1. Selected nine Matt Pocock skills and two dependencies. Files were assembled from upstream raw and rendered pages under `skills/`. Their presence was checked. Native discovery and exact upstream parity were never verified. No setup interview or issue tracker configuration is recorded.
2. Completed five design rounds. [Product decisions](product-decisions.md) contains the detailed requirements. [Glossary](../GLOSSARY.md) defines learner-facing terms.
3. Round 6 changed direction when the learner rejected manual copy/paste as the primary AI workflow. Automatic help inside the app is required. The learner authorised a minimal feasibility test and Git version control. The whole Round 6 proposal was never explicitly approved.
4. Built the isolated three-sentence test. No full course, diagnostic, learner database, adaptation engine, tutor panel, audio system, mock exam, production UI or mobile client exists. “Deutsch Practice” is the test label. Product name and visual design remain open.
5. The learner moved the discussion to VS Code before reporting any live result. The revised migration request covers documentation. Git cleanup was interrupted and omitted from that revised request.

## What actually works

| Component | Evidence and limits |
| --- | --- |
| Local launch | `Start-Practice.cmd` starts `poc/server.mjs` with browser launch. The server serves the page and `poc/style.css` on a random loopback port. Local HTTP behaviour was tested. |
| Plan access | `poc/plan.mjs` builds the OAuth flow, validates identity and permissions, checks the account model list and requests a single streamed correction. The UI checkbox records a user assertion. It cannot verify billing settings. |
| Storage | `.local/registration.json` holds registration metadata. The test keeps tokens and feedback in memory. There is no learner progress persistence. |
| Tests | Nine offline tests passed at handoff. `poc/auth.test.mjs` covers sign-in with simulated provider responses. `poc/local.test.mjs` exercises the server. `poc/test.mjs` checks model choice, missing access, quota and incomplete streams. |
| Live service | Unverified. The previous shell could not resolve auth.openai.com. That tells us nothing about eligibility or connectivity in VS Code. No successful live grading or zero-charge outcome has been demonstrated. |

## Next step when the learner wants to continue

First check for a result from the learner. Otherwise follow [the live test guide](../poc/README.md). Confirm the account owner can block credit spending before submitting. If that cannot be confirmed, stop before inference. No real sign-in is needed to run tests.

Success requires a completed reply from the allowed model, useful feedback on all three sentences and a check of the account usage outcome. Sign-in or catalog visibility alone is insufficient. Record only the outcome and sanitised errors. If blocked, identify the failing stage (network, consent, catalog, inference or feedback quality). Do not ask for raw credentials or callback links.

Recheck [OpenAI's local app integration](https://developers.openai.com/siwc/token-sharing-open-source/), [models and inference](https://developers.openai.com/siwc/token-sharing-open-source/models-and-inference) and [usage controls](https://help.openai.com/en/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites) when revisiting provider behaviour. Availability and plan rules may change.

## Decisions still needed

Resume the interview in small rounds. Start with the choices that affect what gets built first.

- **Round 6, Q54–56 and Q62–63.** Localhost, SQLite, automatic local backups, manual export/import, prewritten core content and a Day 1 pilot were recommended. Only the test currently uses localhost. Confirm the full app architecture and whether to build a thin end-to-end Day 1 experience before expanding the curriculum.
- **Q57–61.** Decide which answers can be graded deterministically and which require the model. Agree on minimal learner context sent to AI, quota controls, and behaviour when unavailable. A local Ollama fallback was proposed only. Never silently switch models. Local Whisper transcription plus local speech synthesis is a candidate for turn-based speaking. Voice quality, device performance and integration remain untested.
- **Assessment and pacing.** Decide diagnostic length, skip rules, how the 85% threshold and later recheck work, weighting of hints, and how reviews behave after skipping or revisiting study days. Define what counts as completing an assessment when advancement is always manual.
- **Content and interface.** Choose the stack and layouts, then design the first integrated topic. Check free listening sources for level, transcripts and permitted reuse. Define how to handle tasks with fewer than three items, long writing tasks and timed mock exams. Decide what highlighting and notes persist and what the tutor may see.
- **Delivery.** No formal implementation spec, issue list or acceptance suite exists for the app. Once scope is confirmed, agree on a local planning workflow before using a skill that publishes tickets. Test the first learning experience with the learner before producing the remaining course.

## Suggested first acceptance checks

- Leave Day 1 halfway through a question set. Reopen after several calendar days. Show the same day and drafts, with no inactivity penalty or extra calendar-driven reviews.
- Advance manually with unfinished work still visible. Check that reviews are scheduled by study day.
- Grade the same article mistake under different objectives as described above. Keep assisted and independent attempts distinct.
- Exhaust the AI allowance. Preserve the learner's work and keep independent practice available without a charge or model substitution.

## Local tooling and history

On 23 December 2026 the repository moved from `.poc-history/` to standard `.git/` on branch `main`. Both original commits (`c87fcfe` and `39b0506`) were preserved. The fixed worktree path and `history.cmd` wrapper were removed. The planning documents, glossary, agent instructions and local skills are now versioned alongside the test.

Use `git status --short` and `git log --oneline` from the project root. No remote was configured during migration. Keep local registration data, environment files and private PDFs out of commits.

Local skill folders cover planning (`grill-with-docs`, `to-spec`, `prototype`), implementation (`tdd`, `implement`, `code-review`), maintenance (`diagnosing-bugs`, `improve-codebase-architecture`) and setup (`setup-matt-pocock-skills`). The interview uses `grilling` and `domain-modeling`. Read the local instructions when invoked.
