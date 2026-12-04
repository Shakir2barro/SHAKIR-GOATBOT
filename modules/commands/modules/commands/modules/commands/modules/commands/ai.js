const axios = require("axios");

module.exports = {
  config: {
    name: "ai",
    aliases: ["ia", "chat"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 5,
    role: 0,
    shortDescription: "Intelligence artificielle",
    longDescription: "Discute avec l'intelligence artificielle",
    category: "AI",
    guide: "{pn} <question>"
  },

  onStart: async function ({ message, args }) {
    const question = args.join(" ");

    if (!question) {
      return message.reply(
        "👑 SHAKIR AI\n\nPose-moi une question !"
      );
    }

    try {
      const response = await axios.get(
        "https://api.vyturex.com/ai",
        {
          params: { prompt: question },
          timeout: 30000
        }
      );

      const data = response.data;
      const answer =
        typeof data === "string"
          ? data
          : data.answer || data.response || data.result;

      if (!answer) {
        return message.reply("❌ L'IA n'a pas fourni de réponse.");
      }

      return message.reply(
        `╭━━━『 👑 SHAKIR AI 』━━━╮\n\n${answer}\n\n╰━━━━━━━━━━━━━━━━━━╯`
      );

    } catch (error) {
      return message.reply(
        "❌ SHAKIR AI est temporairement indisponible. Réessaie plus tard."
      );
    }
  }
};
