module.exports = {
  config: {
    name: "uid",
    aliases: ["id", "userid"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 3,
    role: 0,
    shortDescription: "Obtenir un identifiant",
    longDescription: "Récupère l'identifiant Messenger d'un membre",
    category: "utility",
    guide: "{pn} ou réponds à un message"
  },

  onStart: async function ({ message, event, args, api }) {
    try {
      const id = event.messageReply
        ? event.messageReply.senderID
        : args[0] || event.senderID;

      const info = await api.getUserInfo(id);
      const name = info[id]?.name || "Utilisateur";

      return message.reply(
        `╭━━━『 👑 USER ID 』━━━╮\n` +
        `┃ 👤 Nom : ${name}\n` +
        `┃ 🆔 ID : ${id}\n` +
        `╰━━━━━━━━━━━━━━━━━━╯\n\n` +
        `SHAKIR GOATBOT`
      );
    } catch (error) {
      return message.reply("❌ Impossible de récupérer cet identifiant.");
    }
  }
};
