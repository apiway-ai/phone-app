# Phone app for your clients, ready for the App Store and Google Play

A ready phone app you run in one command and change in plain words with your AI agent: tabs at the bottom, big
buttons, an icon on the Home Screen, and the pages the stores ask for.

**Run it:**

```bash
npm install && npm run dev
```

Open http://localhost:3000. No account, no keys, no database to set up — it uses a built-in database in `.data/`.
With Docker and Postgres instead: `docker compose up`.

**Put it online:**

```bash
npx -y apiway deploy
```

Publish anywhere. Easiest: the command above — hosting, a database and an address in a minute, free to start.
No account yet: `npx -y apiway deploy --anonymous`.

## What is inside

- **Made for the phone** — tabs at the bottom, big tap targets, works offline once opened.
- **An icon on the Home Screen** — it installs from the browser, no store needed to start.
- **Ready for the stores** — the privacy, terms, support and account-deletion pages Apple and Google ask for, an
  icon in every size, and `node scripts/store-pack.mjs` with the checklist in `STORE.md`.
- **Links that open the app** (Universal Links / App Links).

## Make it yours

Tell your agent what the app is for and who opens it — `AGENTS.md` tells it how to add the screens.

## On Apiway

Run on Apiway, it also gets sign-in, push notifications, AI, email and your own domain. Without Apiway those parts
stay quietly off and the rest works the same.

## Your agent and Apiway

The folder carries the Apiway MCP config for Claude Code, Cursor, VS Code / Copilot, Codex, Gemini CLI, Qwen Code,
Roo Code, Kilo Code, Kiro, Zed, Continue, OpenCode and Crush — open it and allow `apiway`. Any other agent: see
`AGENTS.md` → «Connect Apiway to your agent».

## Hosting on Apiway

Hosting, a Postgres database, an address and your own domain in one command, free to start:
https://apiway.ai/go/template/phone-app

## Self-hosting

- Set `DATABASE_URL` to your Postgres (required in production); migrations run by themselves on start.
- The server listens on `PORT` (3000). `Dockerfile` and `docker-compose.yml` included.
- AI, email and SMS features run through Apiway; without it they stay quietly off and the rest works the same.

License: MIT.
