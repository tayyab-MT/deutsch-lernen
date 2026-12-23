# German learning app

Build a self-paced desktop web app for one German learner moving from A1 toward Goethe B1. The Deutsch workspace is separate from the automatic tutoring proof of concept.

## Start here

- Read [the project overview](docs/project-overview.md) first in a new session. Check what has changed on disk before assuming a pending task is still open.
- Use [product decisions](docs/product-decisions.md) for accepted behaviour and the [glossary](GLOSSARY.md) for terminology. Treat proposals in the project overview as open until the learner decides.
- For authentication, model access or live testing, read [the proof-of-concept guide](poc/README.md). Never infer live access from passing offline tests.

## Commands

Run in PowerShell from the project root. For Deutsch use Node.js 26 (tested on 26.13.1), npm and Chrome for browser tests. Launch with `Start-Deutsch.cmd`. For development run `npm ci`, `npm run build`, `npm test` and `npm run e2e` in order. Keep the learner database in the user profile. The following commands apply only to the Node.js 22+ proof of concept. The proof of concept has no dependency installation or build step.

```powershell
node --test poc/test.mjs poc/auth.test.mjs poc/local.test.mjs
node poc/server.mjs
```

The first command runs offline tests. The second starts a loopback server and prints a private launch URL. On Windows, `.\Start-Practice.cmd` also opens the browser. Stop with Ctrl+C. Leave sign-in and spending confirmation to the account owner.

## Guardrails

- Every feature must cost $0 beyond existing ChatGPT Plus. No metered API keys, purchased credits, paid fallback or automatic upgrade. Keep independent practice usable at quota limits.
- For the test, use only `gpt-6.2-sol` with medium effort. If unavailable, stop and explain. Never substitute a floating alias or a higher model.
- Keep tokens, callback URLs, launch links and account identifiers out of logs, prompts, screenshots and commits. Leave `.local/`, personal PDFs and unrelated files alone.
- Preserve learner control. Calendar time cannot advance a study day or create overdue work. Save drafts and exercise progress. Never persist lesson scroll position or audio position.
- Use standard Git from the project root. Check `git status --short` before staging and stage only intended files. Do not initialize, migrate, delete or publish history unless requested.

## Working method

- Keep answers concise. Group independent design questions into numbered rounds with a recommendation for each. Accept exceptions when invited. Avoid reopening settled choices.
- When a user names a project skill (plain, `/name` or `$name`), read `skills/<name>/SKILL.md`. Resolve its references locally and read any skills it calls. Project permissions still apply. Use `grill-with-docs` for the ongoing design interview when requested.
- For code changes, work in small testable steps. Follow nearby ES module conventions in `poc/`. Test observable behaviour, simulate external services, and run the relevant suite. For fixes, reproduce the failure first.
- Record accepted changes in the product decisions, new terms in the glossary, and verified progress or unresolved risks in the project overview. Keep these records separate. Report what passed, what remains untested and any assumptions.

## Development partnership

- Be extremely concise in all outputs. Sacrifice grammar for concision when useful. Keep key reasoning, trade-offs and limitations clear.

- Read [the roadmap](docs/roadmap.md) for the active milestone. Work autonomously within one agreed milestone, including routine implementation, tests, review, documentation and local commits. Demonstrate the result and wait for learner feedback before the next milestone.
- Prioritise understanding over permission prompts. Explain what is changing, how the pieces work together, why important choices were made, alternatives considered and trade-offs in plain language. Give short updates as work progresses. Flag consequential decisions before committing to them. Respect all required approvals.
- At each milestone show what the learner can try, what passed, what remains uncertain and what comes next. Keep the roadmap current. Use the local Markdown workflow, small commits and short-lived branches. Review and test before merging into main. Preserve individual commits for eventual GitHub history. Never push without an explicit request.
