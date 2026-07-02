require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

// Log every message the bot sees via the Events API
app.message(async ({ message, logger }) => {
  logger.info(`[message] channel=${message.channel} user=${message.user}: ${message.text}`);
});

// Recognize a "/hello" typed as plain text in a channel
app.message(/^\/hello\b/i, async ({ message, say }) => {
  await say(`Hey <@${message.user}>! 👋`);
});

// Recognize a real Slack slash command: /hello
app.command('/hello', async ({ command, ack, respond }) => {
  await ack();
  await respond(`Hey <@${command.user_id}>! 👋`);
});

(async () => {
  const port = process.env.PORT || 3000;
  await app.start(port);
  console.log(`⚡️ Slack bot is running (socket mode, port ${port})`);
})();
