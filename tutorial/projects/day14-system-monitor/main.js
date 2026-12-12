const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const os = require('node:os');

function createWindow() {
  const win = new BrowserWindow({
    width: 520,
    height: 560,
    show: false,
    backgroundColor: '#0c1a16',
    title: 'System Monitor',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'index.html'));
}

// two-way IPC: the renderer asks, main answers with plain data
ipcMain.handle('stats', () => {
  const total = os.totalmem();
  const free = os.freemem();
  const cpus = os.cpus();
  return {
    host: os.hostname(),
    platform: os.platform() + ' ' + os.arch(),
    cpuModel: cpus[0] ? cpus[0].model.trim() : 'unknown',
    cpuCount: cpus.length,
    usedPct: Math.round((1 - free / total) * 100),
    usedGB: ((total - free) / 1024 ** 3).toFixed(1),
    totalGB: (total / 1024 ** 3).toFixed(1),
    uptimeH: (os.uptime() / 3600).toFixed(1)
  };
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
