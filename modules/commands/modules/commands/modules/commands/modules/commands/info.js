module.exports = {
  config: {
    name: "info",
    aliases: ["about", "botinfo"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 5,
    role: 0,
    shortDescription: "Informations du bot",
    longDescription: "Affiche les informations de SHAKIR GOATBOT",
    category: "info",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);

    return message.reply(
      `╭━━━『 𝗦𝗛𝗔𝗞𝗜𝗥 𝗚𝗢𝗔𝗧𝗕𝗢𝗧 』━━━╮\n` +
      `┃ 👑 Créateur : BARRO SHAKIR\n` +
      `┃ ⚡ Version : 1.0.0\n` +
      `┃ 🤖 Statut : En ligne\n` +
      `┃ ⏳ Fonctionnement : ${hours}h ${minutes}min\n` +
      `┃ 💻 Technologie : Node.js\n` +
      `╰━━━━━━━━━━━━━━━━━━━━╯\n\n` +
      `Développé par Lucifer Morningstar`
    );
  }
};
