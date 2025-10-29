module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@screens': './src/screens',
            '@storage': './src/services/storage',
            '@navigation': './src/navigation',
            '@components': './src/components',
            '@utils': './src/utils',
            '@api': './src/api'  // 👈 ADD THIS LINE
          },
        },
      ],
    ],
  };
};
