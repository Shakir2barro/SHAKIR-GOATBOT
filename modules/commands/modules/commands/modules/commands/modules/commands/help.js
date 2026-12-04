module.exports = {
  config: {
    name: "help",
    aliases: ["menu", "commands"],
    version: "1.0.0",
    author: "Lucifer Morningstar",
    countDown: 5,
    role: 0,
    shortDescription: "Menu des commandes",
    longDescription: "Affiche le menu d'aide du bot",
    category: "info",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    const commands = [
      "⚡ ping — Vérifier la latence",
      "⏳ uptime — Temps de fonctionnement",
      "👑 owner — Créateur du bot",
      "🔧 prefix — Afficher le préfixe",
      "🤖 info — Informations du bot",
      "📚 help — Menu des commandes"
    ];

    return message.reply(
      `╔════════════════════╗\n` +
      `       👑 SHAKIR GOATBOT\n` +
      `╚════════════════════╝\n\n` +
      `      𝗟𝗨𝗖𝗜𝗙𝗘𝗥 𝗠𝗢𝗥𝗡𝗜𝗡𝗚𝗦𝗧𝗔𝗥\n\n` +
      commands.join("\n") +
      `\n\n━━━━━━━━━━━━━━━━━━\n` +
      `⚡ Total : ${commands.length} commandes\n` +
      `👑 Développé par BARRO SHAKIR`
    );
  }
};
