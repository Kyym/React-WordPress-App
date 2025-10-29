const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.alias = {
  "@components": path.resolve(__dirname, "src/components"),
  "@screens": path.resolve(__dirname, "src/screens"),
  "@assets": path.resolve(__dirname, "assets"),
  "@storage": path.resolve(__dirname, "src/services/storage"),
};

module.exports = config;
