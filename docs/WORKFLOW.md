# Daily workflow

**One clear issue?** Ask for `/implement #42`. **All tickets in an agreed spec?** Ask for `/implement-spec #50`. Replace example numbers with real GitHub issues. These are chat prompts. Either request authorises that scope through a PR. **Approve each merge separately.**

## Start a session

Follow the [Windows setup](../README.md). Deutsch already has tracker, label and domain settings. Use `/setup-matt-pocock-skills` once if configuring a new repo. Ask `/ask-matt Which flow fits this change?` if unsure.

Check `git status -sb` and `git log -3 --oneline`. Find active work with `gh issue list`. Read the issue, comments, parent and blockers against the current tree. [GitHub Issues](agents/issue-tracker.md) alone tracks work. Plans and [readiness labels](agents/triage-labels.md) grant no implementation approval. Stay within Day 1.

## What to ask for, in order

| Situation | Developer prompts and decisions |
| --- | --- |
| Small fix | 1. Describe the failure and expected result in one issue. 2. Run `/triage #42` to verify a report and clarify gaps. 3. Once ready, ask `/implement #42 Fix the missing draft after restart`. |
| Small enhancement | 1. For an agreed small spec, ask `/to-tickets #50` for one testable ticket. 2. Review that ticket, then ask `/implement #51`. Skip ticket creation if the change already has its own issue. |
| Larger feature | 1. Use `/grill-me` to challenge an idea or `/grill-with-docs` to record agreed terms and decisions as you go. 2. Ask `/to-spec Publish the agreed Day 1 review flow`. 3. For substantial work run `/to-tickets #50` to create testable slices with native blocking links. 4. Review the scope, then ask `/implement-spec #50`. |
| Too many unknowns for one session | 1. Ask `/wayfinder How should Day 1 practice adapt to interruptions?` 2. Resolve one unblocked decision at a time on the GitHub map. Use `/research` for evidence or `/prototype` for a throwaway experiment. 3. When decisions settle, follow the feature flow from `/to-spec`. |
| Architecture | 1. Run `/improve-codebase-architecture Explore draft storage`. 2. Pick a candidate from the HTML report and discuss the trade-offs. 3. Record the chosen change in an issue or spec, then authorise the matching implementation command. |
| Pause or finish | 1. Optionally run `/retro` for suggested improvements to future sessions. 2. Before switching sessions, ask `/handoff Resume verification for #50` for a redacted note under `docs/tmp/`. 3. Give the next session the note path. Recheck the branch, issues and PR before continuing. |

## What the agent handles

Start new work from updated `main`. Resume existing work on its branch.

- **One issue** uses one topic branch and one PR to `main` with `Closes #42`.
- **Whole spec** uses an integration branch and a fresh agent, branch and worktree per ticket. Independent tickets can run together. Integrate verified blockers before starting dependants. After the first integration, open one draft PR to `main`. Record integrated tickets and include a separate closing reference for the parent and each ticket. Issues stay open until merge. For blockers in another PR, wait for closure.

No extra prompts needed for these skills when relevant. `grilling` supports interviews, `domain-modeling` guides [terms and decisions](agents/domain.md), and `codebase-design` guides module boundaries. `diagnosing-bugs` investigates failures. `writing-for-agents` guides agent instructions.

1. For features and fixes, `tdd` proves one intended failure, then makes the smallest passing change. Repeat. Use browser journeys, public domain functions, storage operations or server endpoints. Ask before adding a boundary.
2. Commit focused changes, push and open the PR. Run [verification](VERIFICATION.md) and `code-review` against requirements and standards. Add independent review for authentication, spending or data-loss risk. Fix findings and recheck affected behaviour.
3. Use `pr` to document what to try, checks and limitations. Mark the integrated PR ready with review results. Wait for passing checks and explicit approval such as “Merge PR #60”. After merge, update `main` and clean up merged branches and worktrees.

Follow [learner safeguards](../AGENTS.md#learner-safety). Test offline with disposable data and simulated providers. Keep secrets and personal files private. Keep practice free and usable at quota limits. Only the owner handles live sign-in and spending confirmation.
