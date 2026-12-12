module.exports = {
  packagerConfig: {
    asar: true,
    name: 'Daily Notes',
    executableName: 'daily-notes'
    // icon: 'assets/icon'   // add icon.ico / icon.icns / icon.png first (day 29)
  },
  makers: [
    { name: '@electron-forge/maker-squirrel', config: {} },
    { name: '@electron-forge/maker-zip', platforms: ['darwin'] },
    { name: '@electron-forge/maker-deb', config: {} }
  ]
};
