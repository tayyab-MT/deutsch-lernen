# Deutsch Practice

A single local test of automatic German feedback using a ChatGPT plan. Requires Node.js 22+ and internet access for sign-in and grading. No packages to install.

## Run on Windows

1. Run `node poc/server.mjs --open` from the project root. Keep the terminal open. If needed, use the private local link printed there in the same browser throughout.
2. Select **Continue with ChatGPT** and approve plan access for Deutsch Practice using your Plus account.
3. Before grading, open [ChatGPT Usage](https://chatgpt.com/settings/usage). Turn off app credit usage and automatic credit purchases. Set the app limit below 100% if available. If you cannot confirm a credit block, stop before submitting.
4. Confirm the settings in the app and click **Check three sentences**. The app looks up the account catalog and requests one correction with the [configured model and effort](../src/shared/config.ts) only. It stops on missing access, an error or a limit. No automatic retries or alternate models.
5. Look for the feedback heading with the configured model name. A good answer fixes the first sentence to “Heute bin ich müde”, corrects “eine Termin” to “einen Termin” and accepts “Morgen arbeite ich im Büro”. The app checks response completion and model identity. Review the teaching quality yourself and check Usage after the request.

The app never reads a paid API key. It cannot inspect account billing preferences. Requests count toward your shared allowance. Sign-in alone does not demonstrate model access.

## Local data

Only one user and workspace per installation. The local server binds to 127.0.0.1. The ignored .local/registration.json file retains the installation ID, registered client ID and verified account subject. Access tokens and feedback stay in process memory. Disconnect locally or press Ctrl+C to end the session. Revoke authorization in ChatGPT settings if needed.

## Verification and version control

In a disposable copy containing `poc/` and `src/shared/config.ts`, run `node --test poc/test.mjs poc/auth.test.mjs poc/local.test.mjs`. These tests use a real loopback server and simulated OpenAI services. No plan usage required.

Use `git status` and `git log --oneline` from the project root. The repository includes the proof of concept, study documents and project skills. Local registration data, environment files and PDFs are ignored.
