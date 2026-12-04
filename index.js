
const axios = require("axios");
const fs = require("fs-extra");

global.botName = "SHAKIR GOATBOT";
global.creator = "ᏝᏬᏨᎥᎰᎬᏒ ᎷᎾᏒᏁᎨᏁᎶᏕᎿᎯᏒ";

console.log(`
╔══════════════════════════════════╗
║                                  ║
║       🔥 SHAKIR GOATBOT 🔥       ║
║                                  ║
║       Lucifer Morningstar        ║
║                                  ║
╚══════════════════════════════════╝
`);

console.log("Bot en préparation...");
console.log("Créateur : " + global.creator);

async function startBot() {
  console.log("SHAKIR GOATBOT est prêt pour sa configuration.");
}

startBot().catch(error => {
  console.error("Erreur :", error.message);
});
