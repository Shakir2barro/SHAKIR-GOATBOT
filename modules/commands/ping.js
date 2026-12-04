module.exports = {
  config: {
    name: "ping",
    aliases: ["latence"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 3,
    role: 0,
    shortDescription: "Vérifier la latence du bot",
    longDescription: "Affiche la vitesse de réponse de SHAKIR GOATBOT",
    category: "system",
    guide: "{pn}"
  },

  onStart: async function ({ message, api }) {
    const start = Date.now();

    await message.reply(
      "⏳ 𝗦𝗛𝗔𝗞𝗜𝗥 𝗚𝗢𝗔𝗧𝗕𝗢𝗧\n\n"
    );

    const ping = Date.now() - start;

    return message.reply(
      `╭━━━『 𝗟𝗨𝗖𝗜𝗙𝗘𝗥 』━━━╮\n` +
      `┃ ⚡ Latence : ${ping} ms\n` +
      `┃ 👑 Statut : En ligne\n` +
      `╰━━━━━━━━━━━━━━━━━━╯\n\n` +
      `Développé par Lucifer Morningstar`
    );
  }
};
