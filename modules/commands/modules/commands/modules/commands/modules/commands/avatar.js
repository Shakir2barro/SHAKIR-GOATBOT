module.exports = {
  config: {
    name: "avatar",
    aliases: ["avt", "pp"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 5,
    role: 0,
    shortDescription: "Photo de profil",
    longDescription: "Affiche la photo de profil d'un membre",
    category: "utility",
    guide: "{pn} ou réponds à un message"
  },

  onStart: async function ({ message, event, args, api }) {
    try {
      const id = event.messageReply
        ? event.messageReply.senderID
        : args[0] || event.senderID;

      const info = await api.getUserInfo(id);
      const user = info[id];

      if (!user) {
        return message.reply("❌ Profil introuvable.");
      }

      return message.reply(
        `👑 𝗔𝗩𝗔𝗧𝗔𝗥 𝗟𝗨𝗖𝗜𝗙𝗘𝗥\n\n` +
        `Nom : ${user.name}\n` +
        `ID : ${id}\n` +
        `Photo : ${user.profileUrl || "Non disponible"}`
      );

    } catch (error) {
      return message.reply("❌ Impossible de récupérer ce profil.");
    }
  }
};
