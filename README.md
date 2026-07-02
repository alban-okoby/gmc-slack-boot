# gmc-slack-boot


https://github.com/user-attachments/assets/8ca3a717-5986-424c-b828-56d6a7a33954


A Slack bot built with [Bolt for JavaScript](https://slack.dev/bolt-js/tutorial/getting-started) that logs channel messages and responds to a `/hello` command.

## 1. Create the Slack app

1. Go to https://api.slack.com/apps → **Create New App** → From scratch.
2. **OAuth & Permissions** → add Bot Token Scopes: `chat:write`, `channels:history`.
3. **Socket Mode** → enable it, generate an **App-Level Token** with the `connections:write` scope (starts with `xapp-`).
4. **Event Subscriptions** → enable, subscribe to bot event `message.channels`.
5. **Slash Commands** → create `/hello` (any placeholder URL works in Socket Mode).
6. **Install App** to your workspace and copy the **Bot User OAuth Token** (starts with `xoxb-`) and **Signing Secret** (Basic Information page).
7. Invite the bot to a channel: `/invite @your-bot-name`.

## 2. Configure environment

```bash
cp .env.example .env
# then fill in SLACK_BOT_TOKEN, SLACK_SIGNING_SECRET, SLACK_APP_TOKEN
```

## 3. Install & run

Requires Node 18+ (this repo also has an `.nvmrc` pinning v20.19.5):

```bash
nvm use
npm install
npm start
```

## What it does

- Logs every message posted in channels the bot is in (`app.message` handler in [bot.js](bot.js)).
- Replies with a greeting when a message starts with `/hello`.
- Also registers a real Slack slash command `/hello` that replies ephemerally.
