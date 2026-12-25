# Working on Deutsch

Self-paced German for one learner. Desktop web, local Windows launcher, Day 1 pilot.

## Start here

1. Read [PROGRESS](docs/PROGRESS.md) for the current checkpoint, holds and next task. Check `git status -sb` and recent commits. Planning documents do not authorise implementation.
2. Follow the [roadmap](docs/ROADMAP.md) to the authorised milestone. Read its spec, plan and tasks. Work within the authorised batch, respecting dependencies without pausing between its milestones. If resuming, verify the first unchecked task against the tree.
3. Read just the referenced [product requirements](docs/PRD.md), [glossary](GLOSSARY.md), [architecture](docs/ARCHITECTURE.md) and [UI rules](docs/design/design-system.md) relevant to the change. See [README](README.md) for setup.
4. Use [verification](docs/VERIFICATION.md) for test commands, evidence and completion rules. For authentication, model access or live testing read the [proof-of-concept guide](poc/README.md). Offline tests cannot establish live access.

## Guardrails
- Never add Co-authored-by lines or any AI attribution to commit messages.
- Every feature must cost $0 beyond existing ChatGPT Plus. No metered API keys, purchased credits, paid fallback or automatic upgrade. Keep independent practice usable at quota limits.
- For the test and initial tutor integration, use only the model and effort in [shared configuration](src/shared/config.ts). Read app labels and usage recommendations there too. Keep secrets server-side. If unavailable, stop and explain. Never substitute a floating alias or a higher model.
- Keep tokens, callback URLs, launch links and account identifiers out of logs, prompts, screenshots and commits. Leave `.local/`, personal PDFs and unrelated files alone.
- Preserve learner control. Calendar time cannot advance a study day or create overdue work. Save drafts and exercise progress. Never persist lesson scroll position or audio position.
- Use standard Git from the project root. Check `git status --short` before staging and stage only intended files. Do not initialize, migrate, delete or publish history unless requested.
- Leave sign-in and spending confirmation to the account owner. Keep automated tests offline with disposable learner data and simulated providers. No paid fallback, no substituted tutoring model.

## Local workflow

- Keep answers concise. Group independent design questions into numbered rounds with a recommendation for each. Accept exceptions when invited. Avoid reopening settled choices.
- When a user names a project skill (plain, `/name` or `$name`), read `skills/<name>/SKILL.md`. Resolve its references locally and read any skills it calls. Project permissions still apply. Use `grill-with-docs` for the ongoing design interview when requested.
- Local Markdown is the issue tracker. Each milestone’s `spec.md` defines behaviour, `plan.md` gives the approach and `tasks.md` holds ordered tickets. Use these instead of publishing issues or creating a second backlog. Future unchecked tickets are planned, never automatic work orders.
- For planning use [grill-with-docs](skills/grill-with-docs/SKILL.md) when requested and [to-spec](skills/to-spec/SKILL.md) for new scope. Preserve the existing spec, plan and task split. Use skills selectively when helpful or explicitly requested. Test-first development and two-agent reviews are not mandatory for routine delivery. This streamlined workflow overrides default skill sequences unless the learner explicitly invokes a skill. The previous stable revision at branch start is the review base.
- Follow project skills when applicable. Use agreed public test boundaries for meaningful checks; reproduce consequential bugs first. Routine UI changes need no compulsory test-first cycle. Follow TypeScript conventions in `src/` and existing ES modules in `poc/`. Keep the experiment working.
- Record accepted product changes in the PRD, terms in the glossary, cross-cutting technical facts in architecture, visual rules in the design system and durable trade-offs in ADRs. Update affected specs and tests. Put delivery order in ROADMAP, task state in the relevant checklist and the current handoff in PROGRESS. Never copy a status log into every document.

## Git workflow
- Never commit directly to `main` for feature or bug work.
- Start each task from an up‑to‑date `main`: `git switch main && git pull`.
- Create a topic branch: `git switch -c feature/<short-name>` or `git switch -c bugfix/<short-name>`.
- Commit focused commits on the topic branch.
- Push the branch: `git push -u origin <branch>`.
- Open a pull request: `gh pr create --base main --head <branch> --title "<title>" --body "<body>"`; merge only after checks pass: `gh pr merge <branch> --merge`.
- Delete the merged branch with `git branch -d <branch>` and `git push origin --delete <branch>`; update local `main` with `git switch main && git pull`.

## Agent skills

### Issue tracker

GitHub issues. See `docs/agents/issue-tracker.md`.

### Triage labels

Default triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/`. See `docs/agents/domain.md`.

## Development partnership

- Be extremely concise in all outputs. Sacrifice grammar for concision when useful. Keep key reasoning, trade-offs and limitations clear.
- Work autonomously across an agreed batch of milestones. Record its scope in PROGRESS before coding; follow dependencies and demonstrate the integrated batch before waiting for feedback. Planning alone never authorises all remaining milestones.
- Prioritise understanding over permission prompts. Explain what is changing, how the pieces work together, why important choices were made, alternatives considered and trade-offs in plain language. Give short updates as work progresses. Flag consequential decisions before committing to them. Respect all required approvals.
- At each batch delivery show what the learner can try, what passed, what remains uncertain and what comes next. Keep the checklist and progress checkpoint current. Use the local Markdown workflow, small commits and short-lived branches. Run affected checks during development, then one combined final verification and one focused review before merging. Repeat only checks affected by later changes. Add independent review for authentication, spending controls or data-loss risks. Preserve individual commits for eventual GitHub history. Never push without an explicit request.
