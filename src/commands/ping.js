const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder().setName("ping").setDescription("check latency"),
  cooldown: 2,
  async run(interaction) {
    const sent = await interaction.reply({ content: "pinging…", fetchReply: true });
    const rtt = sent.createdTimestamp - interaction.createdTimestamp;
    await interaction.editReply(`pong — ${rtt}ms round trip, ${interaction.client.ws.ping}ms gateway`);
  },
};
