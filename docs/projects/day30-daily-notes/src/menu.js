const { app, dialog, Menu, Tray, nativeImage } = require('electron');
const path = require('node:path');
const { getMainWindow, showMainWindow } = require('./windows');

let tray = null;   // keep a reference or it is garbage-collected

// menu items and the tray send the same actions the buttons use
function send(action) {
  return () => {
    const win = getMainWindow();
    showMainWindow();
    if (win) win.webContents.send('menu', action);
  };
}

function buildMenu() {
  const isMac = process.platform === 'darwin';
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(isMac ? [{ role: 'appMenu' }] : []),
    { label: 'File', submenu: [
      { label: 'New Note', accelerator: 'CmdOrCtrl+N', click: send('new') },
      { label: 'Save', accelerator: 'CmdOrCtrl+S', click: send('save') },
      { label: 'Export as Markdown…', accelerator: 'CmdOrCtrl+E', click: send('export') },
      { type: 'separator' },
      isMac ? { role: 'close' } : { role: 'quit' }
    ] },
    { role: 'editMenu' },
    { role: 'viewMenu' },
    { label: 'Help', submenu: [
      { label: 'About Daily Notes',
        click: () => dialog.showMessageBox({
          message: 'Daily Notes ' + app.getVersion(),
          detail: 'Built during the 30-day Electron course.'
        }) }
    ] }
  ]));
}

function createTray() {
  const icon = nativeImage.createFromPath(path.join(__dirname, '..', 'assets', 'icon.png'));
  if (icon.isEmpty()) return null;               // add assets/icon.png to enable it
  tray = new Tray(icon.resize({ width: 16, height: 16 }));
  tray.setToolTip('Daily Notes');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Show Daily Notes', click: () => showMainWindow() },
    { label: 'New Note', click: send('new') },
    { type: 'separator' },
    { role: 'quit' }
  ]));
  tray.on('click', () => showMainWindow());
  return tray;
}

module.exports = { buildMenu, createTray };
