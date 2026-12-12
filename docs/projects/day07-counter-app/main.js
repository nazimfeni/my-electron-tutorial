const { app, BrowserWindow } = require('electron');
const path = require('node:path');

function createWindow() {
  const win = new BrowserWindow({
    width: 360,
    height: 460,
    resizable: false,
    show: false,                 // show only after the first paint
    backgroundColor: '#00463c',  // same colour as the page
    title: 'Counter',
    autoHideMenuBar: true
  });

  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  // macOS: re-create a window when the dock icon is clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Windows & Linux: quit when every window is closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
