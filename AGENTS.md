# Working on Deutsch

Self-paced German for one learner. Desktop web with a local Windows launcher. Refine Day 1 only. Expansion needs a separate decision.

## Start here

1. Check `git status -sb` and recent commits. Read the approved GitHub issue, comments, parent spec and dependencies. Verify the current tree before resuming. GitHub Issues alone tracks active specs, tickets and status. [Archived records](docs/archive/README.md) are historical. Never maintain parallel local checklists.
2. Follow [Workflow](docs/WORKFLOW.md) and [Verification](docs/VERIFICATION.md). Planning and labels never authorise implementation. Stay within the approved scope and proceed autonomously in dependency order.
3. Read relevant [requirements](docs/PRD.md), [architecture](docs/ARCHITECTURE.md) and [UI rules](docs/design/design-system.md). See [setup](README.md) and the [proof of concept](poc/README.md) for access and live checks.

## Agent skills

For named skills read `~/.agents/skills/<name>/SKILL.md`, its references and called skills. Project permissions still apply.

### Issue tracker

Follow the [GitHub Issues conventions](docs/agents/issue-tracker.md).

### Triage labels

Use the [five default triage labels](docs/agents/triage-labels.md).

### Domain docs

Follow the [single-context guidance](docs/agents/domain.md) for the glossary and decisions.

## Delivery

- Group independent design questions into numbered rounds with recommendations. Respect settled choices. Give concise updates, explain trade-offs and flag consequential decisions before committing to them.
- Use standard Git from the project root. Start new work from updated `main`. Never commit directly to `main`. For an approved whole spec, on an integration branch with isolated ticket branches and worktrees, `/implement-spec` is suitable. For one small issue on a topic branch, `/implement` is more suitable . Integrate dependencies before starting dependent tickets.
- For every feature or fix use TDD. Write one failing test, observe the intended failure, make the minimum change to pass, then repeat. Refactor during review with passing tests. Standing approval covers only browser journeys, public domain functions, storage operations and server endpoints. Ask before adding another boundary.
- Follow existing TypeScript and ES module conventions. Update affected tests and durable docs. Put product decisions in the PRD, terms in the glossary, cross-cutting facts in architecture, visual rules in the design system and durable trade-offs in ADRs.
- Check `git status --short` before staging only intended files. Make focused commits. No Co-authored-by lines or AI attribution. Preserve unrelated work and history.
- Once implementation is authorised, commit, push and open the PR autonomously. Resolve issues through the PR. Run affected checks, combined verification and focused code review. Add independent review for authentication, spending controls or data-loss risks. Fix findings and recheck affected behaviour. Report what to try, results, uncertainties and next steps.
- Require passing checks and explicit user approval for each PR merge. After merge, update `main` and clean up merged branches locally and remotely and any remaining task worktrees.

## Learner safety

- Every feature must cost $0. No metered keys, purchased credits, paid fallback or automatic upgrade. Independent practice must work at quota limits. Leave sign-in and spending confirmation to the owner.
- Use only [shared configuration](src/shared/config.ts) for tutor model, effort, labels and usage guidance. If unavailable, stop and explain. Never substitute another model or alias. Keep secrets server-side.
- Keep tokens, callback URLs, launch links and account identifiers out of logs, prompts, screenshots and commits. Leave `.local/`, personal PDFs and unrelated files alone. Automate offline with disposable learner data and simulated providers. Offline checks cannot establish live access.
- Calendar time cannot advance a study day or create overdue work. Save drafts and exercise progress. Never persist lesson scroll or audio position.
