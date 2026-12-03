const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder().setName("help").setDescription("list every command"),
  async run(interaction) {
    const lines = interaction.client.commands.map((c) => `\`/${c.data.name}\` - ${c.data.description}`);
    const embed = new EmbedBuilder().setTitle("commands").setDescription(lines.join("\n")).setColor(0x8fb573);
    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
