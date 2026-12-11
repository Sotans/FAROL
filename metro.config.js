// Metro padrão do Expo, com .riv (animações Rive) e o .wasm do runtime web do Rive como assets.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.assetExts.push('riv', 'wasm');

module.exports = config;
