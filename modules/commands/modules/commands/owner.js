module.exports = {
  config: {
    name: "owner",
    aliases: ["creator", "dev"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 5,
    role: 0,
    shortDescription: "Informations du créateur",
    longDescription: "Affiche les informations du créateur du bot",
    category: "info",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    return message.reply(
      `╭━━━『 👑 CRÉATEUR 』━━━╮\n` +
      `┃ 🤖 Bot : SHAKIR GOATBOT\n` +
      `┃ 👑 Créateur : BARRO SHAKIR\n` +
      `┃ ⚡ Style : Lucifer Morningstar\n` +
      `┃ 💻 Version : 1.0.0\n` +
      `╰━━━━━━━━━━━━━━━━━━╯`
    );
  }
};
