
require("dotenv").config();

const config = require("./config.dev.js");
const { loadCommands } = require("./commandHandler");
const { handleMessage } = require("./messageHandler");

console.log("╔════════════════════════════════╗");
console.log("       SHAKIR GOATBOT");
console.log("     LUCIFER MORNINGSTAR");
console.log("╚════════════════════════════════╝");

console.log("⚡ Initialisation du bot...");

loadCommands();

console.log("✅ Configuration chargée.");
console.log("👑 Préfixe :", config.prefix);
console.log("🌍 Langue :", config.language);
console.log("⏳ En attente du moteur Messenger...");

process.on("unhandledRejection", error => {
  console.error("Erreur :", error);
});

process.on("uncaughtException", error => {
  console.error("Erreur critique :", error);
});
