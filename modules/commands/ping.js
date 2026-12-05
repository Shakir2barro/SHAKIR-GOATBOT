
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

  run: async function ({ api, event }) {
    const start = Date.now();

    return api.sendMessage(
      `╭━━━『 𝗟𝗨𝗖𝗜𝗙𝗘𝗥 』━━━╮
┃ ⚡ Latence : ${Date.now() - start} ms
┃ 👑 Statut : En ligne
╰━━━━━━━━━━━━━━━━━━╯

ᏝᏬᏨᎥᎰᎬᏒ ᎷᎾᏒᏁᎨᏁᎶᏕᎿᎯᏒ`,
      event.threadID
    );
  }
};
