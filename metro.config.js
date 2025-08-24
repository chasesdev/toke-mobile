const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Enable New Architecture (Fabric) and modern resolver features
config.resolver.unstable_enablePackageExports = true;
config.resolver.unstable_conditionNames = ['react-native', 'browser', 'require'];

// Enable CSS support for Expo SDK 54
config.isCSSEnabled = true;

module.exports = config;