module.exports = {
  config: {
    name: "command",
    aliases: ["cmd"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 3,
    role: 0,
    shortDescription: "Afficher les commandes disponibles",
    longDescription: "Affiche la liste des commandes chargées",
    category: "system",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    const commands = global.GoatBot?.commands;

    if (!commands || commands.size === 0) {
      return message.reply("❌ Aucune commande n'est encore chargée.");
    }

    const names = [...commands.keys()].sort();

    return message.reply(
      `╭━━━『 👑 SHAKIR GOATBOT 』━━━╮\n` +
      `┃ ⚡ Commandes disponibles : ${names.length}\n` +
      `╰━━━━━━━━━━━━━━━━━━━━━━╯\n\n` +
      names.map((name, index) => `${index + 1}. ${name}`).join("\n") +
      `\n\n👑 BARRO SHAKIR`
    );
  }
};
