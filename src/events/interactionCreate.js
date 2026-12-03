const cooldowns = new Map();

module.exports = {
  name: "interactionCreate",
  async run(client, interaction) {
    if (!interaction.isChatInputCommand()) return;
    const cmd = client.commands.get(interaction.commandName);
    if (!cmd) return;

    // simple per-user cooldown
    const key = `${cmd.data.name}:${interaction.user.id}`;
    const wait = (cmd.cooldown ?? 3) * 1000;
    const last = cooldowns.get(key) ?? 0;
    if (Date.now() - last < wait) {
      const left = ((wait - (Date.now() - last)) / 1000).toFixed(1);
      return interaction.reply({ content: `slow down — try again in ${left}s`, ephemeral: true });
    }
    cooldowns.set(key, Date.now());

    try {
      await cmd.run(interaction);
    } catch (err) {
      console.error(err);
      const msg = { content: "something broke running that command.", ephemeral: true };
      interaction.replied || interaction.deferred ? interaction.followUp(msg) : interaction.reply(msg);
    }
  },
};
