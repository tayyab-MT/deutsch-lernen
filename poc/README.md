# Deutsch Practice

A single local test of automatic German feedback using a ChatGPT plan. Requires Node.js 22+ and internet access for sign-in and grading. No packages to install.

## Run on Windows

1. Double-click `Start-Practice.cmd` in the project root. Keep the terminal open. If needed, use the private local link printed there in the same browser throughout.
2. Select **Continue with ChatGPT** and approve plan access for Deutsch Practice using your Plus account.
3. Before grading, open [ChatGPT Usage](https://chatgpt.com/settings/usage). Turn off app credit usage and automatic credit purchases. Set the app limit below 100% if available. If you cannot confirm a credit block, stop before submitting.
4. Confirm the settings in the app and click **Check three sentences**. The app looks up the account catalog and requests one correction with `gpt-6.2-sol` at medium reasoning effort only. It stops on missing access, an error or a limit. No automatic retries or alternate models.
5. Look for **Feedback from Sol**. A good answer fixes the first sentence to “Heute bin ich müde”, corrects “eine Termin” to “einen Termin” and accepts “Morgen arbeite ich im Büro”. The app checks response completion and model identity. Review the teaching quality yourself and check Usage after the request.

The app never reads a paid API key. It cannot inspect account billing preferences. Requests count toward your shared allowance. Sign-in alone does not demonstrate model access.

## Local data

Only one user and workspace per installation. The local server binds to 127.0.0.1. The ignored .local/registration.json file retains the installation ID, registered client ID and verified account subject. Access tokens and feedback stay in process memory. Disconnect locally or press Ctrl+C to end the session. Revoke authorization in ChatGPT settings if needed.

## Verification and version control

From the project directory run `node --test poc/test.mjs poc/auth.test.mjs poc/local.test.mjs`. These tests use a real loopback server and simulated OpenAI services. No plan usage required.

Use `.\history.cmd status` and `.\history.cmd log --oneline` in PowerShell. The Git directory is .poc-history because this workspace restricts writes to .git. The existing study documents, skills and unrelated PDF are outside the proof-of-concept commits. No remote is configured.
