
const fs = require("fs-extra");
const path = require("path");
const config = require("./config.dev.js");

const commands = new Map();

function loadCommands() {
  const commandDir = path.join(__dirname, "modules", "commands");

  if (!fs.existsSync(commandDir)) {
    fs.mkdirSync(commandDir, { recursive: true });
    return;
  }

  const files = fs.readdirSync(commandDir).filter(file => file.endsWith(".js"));

  for (const file of files) {
    const filePath = path.join(commandDir, file);

    try {
      delete require.cache[require.resolve(filePath)];
      const command = require(filePath);

      if (command.config && command.run) {
        commands.set(command.config.name, command);
        console.log(`✅ Commande chargée : ${command.config.name}`);
      }
    } catch (error) {
      console.error(`❌ Erreur dans ${file} :`, error.message);
    }
  }
}

function getCommand(name) {
  return commands.get(name);
}

function getAllCommands() {
  return commands;
}

module.exports = {
  loadCommands,
  getCommand,
  getAllCommands
};

