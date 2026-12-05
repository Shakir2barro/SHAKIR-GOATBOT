const config = require("./config.dev.js");

function getPrefix() {
  return config.prefix;
}

function formatMessage(title, message) {
  return `
╔════════════════════════════╗
       👑 ${title}
╚════════════════════════════╝

${message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${config.creator}
`;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
  getPrefix,
  formatMessage,
  sleep
};
