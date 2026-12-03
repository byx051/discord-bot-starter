const { ActivityType } = require("discord.js");

module.exports = {
  name: "clientReady",
  once: true,
  run(client) {
    client.user.setActivity("/help", { type: ActivityType.Listening });
    console.log(`online as ${client.user.tag} in ${client.guilds.cache.size} server(s)`);
  },
};
