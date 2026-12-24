# Deutsch

A self-paced desktop web app for German learners working toward Goethe B1. The first lesson focuses on introducing yourself in everyday life and job interviews.

**Day 1 pilot.** Grammar, vocabulary, revision and skill progress are playable offline. Reading, listening, writing and speaking remain previews. The contextual tutor is optional; the [ChatGPT tutoring experiment](poc/README.md) runs separately.

## Try it on Windows

1. Install Node.js 26 with npm. The project was tested with Node.js 26.13.1.
2. Download or clone this repository. Open [Start-Deutsch.cmd](Start-Deutsch.cmd) from the project folder. The first run downloads dependencies. Each launch builds the app and opens your browser.
3. Keep the terminal open. Choose **Grammar** and try the first question set. Use **Check answers** to see corrections, then retry a missed question. Your original answer stays visible.
4. Wait for **Progress saved** before closing. Press **Ctrl+C** in the terminal to stop the server. Run the launcher again and choose **Resume learning** to continue.

The six sets cover pronouns, *sein*, *haben* and word order, followed by interview practice and a final check. The grader recognises prepared answers and selected variants. It can miss valid alternatives.

Vocabulary contains 30 words and phrases, searchable grammatical details, text flashcards, context questions and written recall. **Mistakes and skill progress** explains the scores and offers prerequisite, easier and harder practice. Proficiency needs 85% across 12 independent attempts in multiple sets; mastery needs a fresh independent 3/3 check on a later study day. Hints and revealed answers stay separate.

Speaking is planned as guided independent practice: read what/how to practise, speak on your own, then mark complete. No recording, transcription or automated speaking feedback.

## Study at your own pace

A study day is a five-hour plan you can spread across sessions. Only you advance the day. Taking a week off leaves your drafts and progress intact. Day 2 offers Day 1 vocabulary reviews and eligible fresh skill checks, alongside unfinished work. It contains no new course. Suggestions never change the plan automatically. Audio awaits M7; current vocabulary practice uses text.

## Data and backups

The app runs on the local computer. On Windows, the SQLite database and backups live under `%LOCALAPPDATA%\Deutsch`. Keep the private launch link to yourself.

Open **Settings → Backups** to save, restore or transfer your data. Automatic backups cover the latest 14 dates with study changes. Restoring replaces progress and settings and saves a recovery copy first. Exported JSON contains your answers in plain text. Keep a private copy on another device for recovery if this computer fails.

## Development

Edit [shared settings](src/shared/config.ts) for the app name, model, effort and recommended usage limit. Restart the launcher after editing. See [the configuration decision](docs/adr/0003-shared-config.md).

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

Start with [current progress](docs/PROGRESS.md) or browse [all 13 milestones](docs/ROADMAP.md). Each milestone links to its specification, technical plan and task checklist.

| Question | Where to look |
| --- | --- |
| Who is this for and what should it do? | [Product requirements](docs/PRD.md) · [Day 1 pilot](specs/000-pilot/spec.md) · [Material brief](docs/content/day-1.md) |
| What do learning terms mean? | [Glossary](GLOSSARY.md) |
| How does the app work? | [Architecture](docs/ARCHITECTURE.md) · [Design system](docs/design/design-system.md) |
| Why local storage and ChatGPT? | [Storage decision](docs/adr/0001-local-first.md) · [Tutor decision](docs/adr/0002-chatgpt-integration.md) |
| How do I verify a change? | [Test and review guide](docs/VERIFICATION.md) |
| How should an agent work here? | [Agent instructions](AGENTS.md) · [Project skills](skills/) |
