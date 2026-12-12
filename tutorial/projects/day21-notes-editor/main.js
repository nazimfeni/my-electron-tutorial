const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

let win = null;
let currentPath = null;  // file on disk, or null for "Untitled"
let dirty = false;       // unsaved changes?

function updateTitle() {
  const name = currentPath ? path.basename(currentPath) : 'Untitled';
  win.setTitle((dirty ? '● ' : '') + name + ' — Notes Editor');
  if (process.platform === 'darwin') win.setDocumentEdited(dirty);
}

// write to a temp file, then rename: a crash can never leave half a file
async function atomicWrite(file, text) {
  const tmp = file + '.tmp';
  await fs.writeFile(tmp, text, 'utf8');
  await fs.rename(tmp, file);
  app.addRecentDocument(file);
}

async function okToDiscard() {
  if (!dirty) return true;
  const { response } = await dialog.showMessageBox(win, {
    type: 'warning',
    buttons: ['Discard changes', 'Cancel'],
    defaultId: 1,
    cancelId: 1,
    message: 'You have unsaved changes. Discard them?'
  });
  return response === 0;
}

ipcMain.handle('file:new', async () => {
  if (!(await okToDiscard())) return false;
  currentPath = null;
  dirty = false;
  updateTitle();
  return true;
});

ipcMain.handle('file:open', async () => {
  if (!(await okToDiscard())) return null;
  const { canceled, filePaths } = await dialog.showOpenDialog(win, {
    properties: ['openFile'],
    filters: [{ name: 'Text', extensions: ['txt', 'md'] }]
  });
  if (canceled) return null;
  currentPath = filePaths[0];
  const text = await fs.readFile(currentPath, 'utf8');
  dirty = false;
  updateTitle();
  return { path: currentPath, text };
});

ipcMain.handle('file:save', async (_event, text, saveAs) => {
  if (!currentPath || saveAs) {
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      defaultPath: currentPath || path.join(app.getPath('documents'), 'note.md'),
      filters: [
        { name: 'Markdown', extensions: ['md'] },
        { name: 'Text', extensions: ['txt'] }
      ]
    });
    if (canceled) return null;
    currentPath = filePath;
  }
  await atomicWrite(currentPath, String(text));
  dirty = false;
  updateTitle();
  return currentPath;
});

ipcMain.on('file:dirty', (_event, value) => {
  dirty = Boolean(value);
  updateTitle();
});

ipcMain.on('app:close-now', () => {
  dirty = false;
  win.close();
});

ipcMain.on('context-menu', (event) => {
  Menu.buildFromTemplate([
    { role: 'cut' }, { role: 'copy' }, { role: 'paste' },
    { type: 'separator' },
    { role: 'selectAll' }
  ]).popup({ window: BrowserWindow.fromWebContents(event.sender) });
});

function buildMenu() {
  const send = (action) => () => win.webContents.send('menu', action);
  const isMac = process.platform === 'darwin';
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(isMac ? [{ role: 'appMenu' }] : []),
    { label: 'File', submenu: [
      { label: 'New', accelerator: 'CmdOrCtrl+N', click: send('new') },
      { label: 'Open…', accelerator: 'CmdOrCtrl+O', click: send('open') },
      { label: 'Save', accelerator: 'CmdOrCtrl+S', click: send('save') },
      { label: 'Save As…', accelerator: 'CmdOrCtrl+Shift+S', click: send('save-as') },
      { type: 'separator' },
      isMac ? { role: 'close' } : { role: 'quit' }
    ] },
    { role: 'editMenu' },
    { role: 'viewMenu' }
  ]));
}

function createWindow() {
  win = new BrowserWindow({
    width: 900,
    height: 640,
    show: false,
    backgroundColor: '#ffffff',
    webPreferences: { preload: path.join(__dirname, 'preload.js') }
  });

  // ask before closing with unsaved work
  win.on('close', (e) => {
    if (!dirty) return;
    // sync is fine here: "close" must decide immediately
    const choice = dialog.showMessageBoxSync(win, {
      type: 'question',
      message: 'Save changes before closing?',
      buttons: ['Save', "Don't save", 'Cancel'],
      defaultId: 0,
      cancelId: 2
    });
    if (choice === 2) e.preventDefault();
    if (choice === 0) {
      e.preventDefault();
      win.webContents.send('save-then-close');
    }
  });

  win.on('closed', () => { win = null; });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'index.html'));
  updateTitle();
}

app.whenReady().then(() => {
  buildMenu();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
