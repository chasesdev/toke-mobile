module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Required for expo-router
      'expo-router/babel',
      '@babel/plugin-proposal-export-namespace-from',
      // Required for react-native-reanimated v3
      'react-native-reanimated/plugin',
    ],
  };
};