module.exports = {
  config: {
    name: "uptime",
    aliases: ["runtime", "up"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 5,
    role: 0,
    shortDescription: "Temps de fonctionnement",
    longDescription: "Affiche depuis combien de temps SHAKIR GOATBOT est actif",
    category: "system",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    const time = process.uptime();

    const days = Math.floor(time / 86400);
    const hours = Math.floor((time % 86400) / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    return message.reply(
      `╭━━━『 𝗦𝗛𝗔𝗞𝗜𝗥 𝗚𝗢𝗔𝗧𝗕𝗢𝗧 』━━━╮\n` +
      `┃ 👑 Statut : En ligne\n` +
      `┃ 📅 Jours : ${days}\n` +
      `┃ ⏰ Heures : ${hours}\n` +
      `┃ ⏳ Minutes : ${minutes}\n` +
      `┃ ⚡ Secondes : ${seconds}\n` +
      `╰━━━━━━━━━━━━━━━━━━━━╯\n\n` +
      `Développé par Lucifer Morningstar`
    );
  }
};
