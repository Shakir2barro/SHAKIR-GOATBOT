module.exports = {
  config: {
    name: "prefix",
    aliases: ["pre"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 3,
    role: 0,
    shortDescription: "Afficher le préfixe",
    longDescription: "Affiche le préfixe du bot",
    category: "system",
    guide: "{pn}"
  },

  onStart: async function ({ message, event, threadsData }) {
    const data = await threadsData.get(event.threadID);
    const prefix = data.data?.prefix || global.GoatBot.config.prefix;

    return message.reply(
      `╭━━━『 𝗦𝗛𝗔𝗞𝗜𝗥 𝗚𝗢𝗔𝗧𝗕𝗢𝗧 』━━━╮\n` +
      `┃ 👑 Préfixe actuel : ${prefix}\n` +
      `┃ ⚡ Utilise ${prefix}help pour les commandes\n` +
      `╰━━━━━━━━━━━━━━━━━━━━╯\n\n` +
      `Lucifer Morningstar`
    );
  }
};
