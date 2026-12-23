# Deutsch

A self-paced desktop web app for German learners working toward Goethe B1. The first lesson focuses on introducing yourself in everyday life and job interviews.

**Day 1 pilot.** Grammar is playable. The other study sections are previews. The [ChatGPT tutoring experiment](poc/README.md) runs separately. The grammar lesson works locally without an account or API key.

## Try it on Windows

1. Install Node.js 26 with npm. The project was tested with Node.js 26.13.1.
2. Download or clone this repository. Open [Start-Deutsch.cmd](Start-Deutsch.cmd) from the project folder. The first run downloads dependencies, builds the app and opens your browser.
3. Keep the terminal open. Choose **Grammar** and try the first question set. Use **Check answers** to see corrections, then retry a missed question. Your original answer stays visible.
4. Wait for **Progress saved** before closing. Press **Ctrl+C** in the terminal to stop the server. Run the launcher again and choose **Resume learning** to continue.

The six sets cover pronouns, *sein*, *haben* and word order, followed by interview practice and a final check. The grader recognises prepared answers and selected variants. It can miss valid alternatives.

## Study at your own pace

A study day is a five-hour plan you can spread across sessions. Only you advance the day. Taking a week off leaves your drafts and progress intact. Day 2 currently lists unfinished work from the pilot.

## Data and backups

The app runs on the local computer. On Windows, the SQLite database and backups live under `%LOCALAPPDATA%\Deutsch`. Keep the private launch link to yourself.

Open **Settings → Backups** to save, restore or transfer your data. Automatic backups cover the latest 14 dates with study changes. Restoring replaces progress and settings and saves a recovery copy first. Exported JSON contains your answers in plain text. Keep a private copy on another device for recovery if this computer fails.

## Development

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

| Question | Where to look |
| --- | --- |
| What does the learner need? | [Product decisions](docs/product-decisions.md) |
| What should the first release deliver? | [Day 1 specification](docs/day-1-spec.md) |
| What works now and what comes next? | [Milestones and demonstrations](docs/roadmap.md) |
| What remains undecided? | [Project overview](docs/project-overview.md) |
| What do study day, mastery and review mean? | [Glossary](GLOSSARY.md) |
| How should coding agents work here? | [Agent instructions](AGENTS.md) |
