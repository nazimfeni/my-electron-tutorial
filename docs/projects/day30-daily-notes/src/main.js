const { app, BrowserWindow, session } = require('electron');
const db = require('./db');
const registerIpc = require('./ipc');
const { createMainWindow, showMainWindow } = require('./windows');
const { buildMenu, createTray } = require('./menu');

// tests can point the app at a temporary data folder (day 26)
if (process.env.APP_USER_DATA) app.setPath('userData', process.env.APP_USER_DATA);

if (!app.requestSingleInstanceLock()) {
  app.quit();                                    // already running
} else {
  app.on('second-instance', showMainWindow);
  if (process.platform === 'win32') app.setAppUserModelId('com.example.dailynotes');

  app.whenReady().then(() => {
    // refuse camera, microphone, location... we never need them (day 24)
    session.defaultSession.setPermissionRequestHandler((_wc, _perm, callback) => callback(false));

    db.load();
    registerIpc();
    buildMenu();
    createTray();
    createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
