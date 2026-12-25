const path = require("node:path");

module.exports = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};
