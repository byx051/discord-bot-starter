# discord-bot-starter

a clean discord.js v14 starter — drop a file in `src/commands`, it becomes a slash command.

## features
- file-based command + event loader
- per-user cooldowns
- guild (instant) or global command deploy
- error handling that never leaves an interaction hanging
- `/ping`, `/help`, `/avatar` included

## setup
```bash
npm install
cp .env.example .env   # fill in DISCORD_TOKEN and CLIENT_ID
npm run deploy         # register slash commands
npm start
```

## adding a command
```js
// src/commands/hello.js
const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder().setName("hello").setDescription("say hi"),
  cooldown: 5,
  run: (i) => i.reply(`hey ${i.user}`),
};
```
then `npm run deploy` again.

## structure
```
src/
  index.js        boot + loaders
  deploy.js       registers slash commands
  loader.js       reads a folder of modules
  commands/       one file per command
  events/         one file per gateway event
```
