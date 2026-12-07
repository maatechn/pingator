module.exports = {
  packagerConfig: {
    asar: true,
  },
  makers: [
    {
      name: '@reforged/maker-appimage',
      config: {
        options: {
          categories: ['Utility'],
        },
      },
    },
  ],
};