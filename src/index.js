require("dotenv").config();
const { Client, Collection, GatewayIntentBits } = require("discord.js");
const { loadDir } = require("./loader");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.commands = new Collection();
for (const cmd of loadDir("commands")) client.commands.set(cmd.data.name, cmd);

for (const ev of loadDir("events")) {
  const fn = (...args) => ev.run(client, ...args);
  ev.once ? client.once(ev.name, fn) : client.on(ev.name, fn);
}

client.login(process.env.DISCORD_TOKEN);
