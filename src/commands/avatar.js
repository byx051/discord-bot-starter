const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("avatar")
    .setDescription("show someone's avatar")
    .addUserOption((o) => o.setName("user").setDescription("who (defaults to you)")),
  async run(interaction) {
    const user = interaction.options.getUser("user") ?? interaction.user;
    const url = user.displayAvatarURL({ size: 1024 });
    const embed = new EmbedBuilder().setTitle(user.username).setImage(url).setURL(url).setColor(0x8fb573);
    await interaction.reply({ embeds: [embed] });
  },
};
