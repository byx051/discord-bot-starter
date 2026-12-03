require("dotenv").config();
const { REST, Routes } = require("discord.js");
const { loadDir } = require("./loader");

const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;
const body = loadDir("commands").map((c) => c.data.toJSON());
const rest = new REST().setToken(DISCORD_TOKEN);

(async () => {
  const route = GUILD_ID
    ? Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID)
    : Routes.applicationCommands(CLIENT_ID);
  const res = await rest.put(route, { body });
  console.log(`deployed ${res.length} command(s) ${GUILD_ID ? "to guild" : "globally"}`);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
