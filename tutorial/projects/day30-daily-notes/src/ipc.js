const { app, ipcMain, dialog, BrowserWindow, Notification, Menu } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const db = require('./db');
const { showMainWindow } = require('./windows');

const shown = new Set();   // keep notifications alive until closed

// only our own file:// pages may call us (day 24)
function isTrusted(event) {
  try {
    return new URL(event.senderFrame.url).protocol === 'file:';
  } catch {
    return false;
  }
}

function handle(channel, fn) {
  ipcMain.handle(channel, (event, ...args) => {
    if (!isTrusted(event)) throw new Error('Untrusted sender');
    return fn(event, ...args);
  });
}

function toId(value) {
  const id = Number(value);
  if (!Number.isInteger(id)) throw new Error('Bad id');
  return id;
}

module.exports = function registerIpc() {
  handle('notes:list', (_e, query) => db.list(query));
  handle('notes:get', (_e, id) => db.get(toId(id)));
  handle('notes:add', () => db.add());
  handle('notes:update', (_e, id, title, body) => db.update(toId(id), title, body));

  handle('notes:delete', async (event, id) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    const { response } = await dialog.showMessageBox(win, {
      type: 'warning',
      buttons: ['Delete', 'Cancel'],
      defaultId: 1,
      cancelId: 1,
      message: 'Delete this note?',
      detail: 'This cannot be undone.'
    });
    if (response !== 0) return false;
    await db.remove(toId(id));
    return true;
  });

  handle('notes:export', async (event, id) => {
    const note = db.get(toId(id));
    if (!note) return false;
    const win = BrowserWindow.fromWebContents(event.sender);
    const safeName = (note.title || 'note').replace(/[^\w\- ]+/g, '').trim() || 'note';
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      defaultPath: path.join(app.getPath('documents'), safeName + '.md'),
      filters: [{ name: 'Markdown', extensions: ['md'] }]
    });
    if (canceled) return false;
    await fs.writeFile(filePath, '# ' + (note.title || 'Untitled') + '\n\n' + note.body, 'utf8');
    return true;
  });

  handle('remind', (_e, text, minutes) => {
    const mins = Math.min(Math.max(Math.round(Number(minutes)) || 1, 1), 24 * 60);
    setTimeout(() => {
      if (!Notification.isSupported()) return;
      const n = new Notification({
        title: 'Daily Notes reminder',
        body: String(text).slice(0, 200) || 'Time to look at your note'
      });
      shown.add(n);
      n.on('click', () => showMainWindow());
      n.on('close', () => shown.delete(n));
      n.show();
    }, mins * 60 * 1000);
    return mins;
  });

  ipcMain.on('context-menu', (event) => {
    Menu.buildFromTemplate([
      { role: 'cut' }, { role: 'copy' }, { role: 'paste' },
      { type: 'separator' },
      { role: 'selectAll' }
    ]).popup({ window: BrowserWindow.fromWebContents(event.sender) });
  });
};
