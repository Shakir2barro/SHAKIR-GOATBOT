module.exports = {
  config: {
    name: "say",
    aliases: ["dire", "repeat"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 3,
    role: 2,
    shortDescription: "Faire parler le bot",
    longDescription: "Permet aux administrateurs de faire répéter un message au bot",
    category: "admin",
    guide: "{pn} <message>"
  },

  onStart: async function ({ message, args }) {
    const text = args.join(" ");

    if (!text) {
      return message.reply("❌ Écris un message à faire répéter.");
    }

    return message.reply(text);
  }
};
