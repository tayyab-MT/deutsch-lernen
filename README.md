# Deutsch

A self-paced desktop web app for German learners working toward Goethe B1. The first lesson focuses on introducing yourself in everyday life and job interviews.

**Day 1 pilot.** Grammar, vocabulary, reading, writing, independent speaking, revision and assessment are usable. Listening now provides the original local audio with player controls, replay and speed, alongside an explicitly labelled text fallback and official external practice link. The optional tutor sends selected context to OpenRouter through the local server. Only the owner can verify $0 access. See the [provider limitations](poc/README.md) before connecting.

## Try it on Windows

1. Install Node.js 26 with npm. The project was tested with Node.js 26.13.1.
2. Download or clone this repository. Open [Start-Deutsch.cmd](Start-Deutsch.cmd) from the project folder. The first run downloads dependencies. Each launch builds the app and opens your browser.
3. Keep the terminal open. In the sidebar, expand **Day 1**, choose **Grammar**, and try the first question set. Use **Check answers** to see corrections, then retry a missed question. Your original answer stays visible.
4. Wait for **Progress saved** before closing. Press **Ctrl+C** in the terminal to stop the server. Run the launcher again and choose **Resume learning** to continue.

The six sets cover pronouns, *sein*, *haben* and word order, followed by interview practice and a final check. The grader recognises prepared answers and selected variants. It can miss valid alternatives.

Vocabulary contains 30 words and phrases, searchable grammatical details, text flashcards, context questions and written recall. **Mistakes and skill progress** explains the scores and offers prerequisite, easier and harder practice. Proficiency needs 85% across 12 independent attempts in multiple sets; mastery needs a fresh independent 3/3 check on a later study day. Hints and revealed answers stay separate.

Speaking provides guided independent practice: read what/how to practise, speak on your own, then mark complete. No recording, transcription or automated speaking feedback.

Writing preserves submitted revisions and offers explicit, revision-specific tutor feedback when connected. Independent self-check and completion work offline. Generated feedback is session-only.

Open **Diagnostic and assessment** from Today to start, skip or resume. It offers tentative grammar/vocabulary/reading probes, explicit unavailable/pending states for listening/writing and unassessed speaking practice. Accept, edit, defer or dismiss a five-hour allocation. Scheduled assessments become available every seventh study day; calendar time has no effect. The small pilot bank counts previously disclosed items as assisted.

## Study at your own pace

A study day is a five-hour plan you can spread across sessions. Only you advance the day. Taking a week off leaves your drafts and progress intact. Day 2 offers Day 1 vocabulary reviews and eligible fresh skill checks, alongside unfinished work. It contains no new course. Suggestions never change the plan automatically. Local audio is available for listening practice; vocabulary practice uses text.

## Data and backups

The app runs on the local computer. On Windows, the SQLite database and backups live under `%LOCALAPPDATA%\Deutsch`. Keep the private launch link to yourself.

Open **Settings → Backups** to save, restore or transfer your data. Automatic backups cover the latest 14 dates with study changes. Restoring replaces progress and settings and saves a recovery copy first. Exported JSON contains your answers in plain text. Keep a private copy on another device for recovery if this computer fails.

## Optional OpenRouter tutor

Create a file named `.env` beside `Start-Deutsch.cmd`. Replace the placeholder privately on your computer.

```dotenv
OPENROUTER_API_KEY=your_key_here
```

Open **Tutor → Connect OpenRouter**. The server reads the file each time you connect. If the file or entry is missing, it uses the server environment. A blank entry disables the key. Git ignores this file. Keep the key out of shared settings and browser variables.

**Configured** means a key is available locally. Only an explicit tutor question or review contacts OpenRouter. If access is rejected, correct the key and reconnect. Retry pending work manually. The server permits only `openrouter/free`. Independent exercises remain available when the router is unavailable.

## Development

[Shared settings](src/shared/config.ts) define the app name, tutor model, effort and usage link. Keep credentials server-side. Restart the launcher after editing. See [the configuration decision](docs/adr/0003-shared-config.md).

The React and TypeScript interface talks to a local Node.js server. Drizzle connects the server to SQLite. Vite builds the interface. Run these commands in PowerShell from the repository root.

```powershell
npm ci
npm run build
npm test
npm run e2e
```

The build checks TypeScript and creates the browser bundle. Vitest checks grading and storage. Playwright runs the built app in Chrome with disposable learner data. Install Chrome before running the browser tests.

| Directory | Contents |
| --- | --- |
| [content/](content/) | Markdown lessons and JSON exercises |
| [src/client/](src/client/) | Dashboard, lesson interface and settings |
| [src/shared/](src/shared/) | Grading, attempts and study progress rules |
| [src/server/](src/server/) | Local HTTP server, SQLite and recovery |
| [tests/](tests/) | Automated checks |
| [poc/](poc/) | Standalone tutor feasibility test |

## Project documentation

Refine Day 1 only. Expansion needs a separate decision. Find active specs, tickets and status in [GitHub Issues](docs/agents/issue-tracker.md). Run `gh issue list` from the project root. Follow the [daily workflow](docs/WORKFLOW.md) for approved work. The [pilot archive](docs/archive/README.md) preserves historical decisions and evidence.

| Question | Where to look |
| --- | --- |
| Who is this for and what should it do? | [Product requirements](docs/PRD.md) · [Material brief](docs/content/day-1.md) |
| What do learning terms mean? | [Glossary](GLOSSARY.md) |
| How does the app work? | [Architecture](docs/ARCHITECTURE.md) · [Design system](docs/design/design-system.md) |
| Why local storage and OpenRouter? | [Storage decision](docs/adr/0001-local-first.md) · [Tutor decision](docs/adr/0002-openrouter-integration.md) |
| How do I verify a change? | [Test and review guide](docs/VERIFICATION.md) |
| How should an agent work here? | [Agent instructions](AGENTS.md) · [Issue conventions](docs/agents/issue-tracker.md) |
