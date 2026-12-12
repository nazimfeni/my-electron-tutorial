const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  newFile: () => ipcRenderer.invoke('file:new'),
  openFile: () => ipcRenderer.invoke('file:open'),
  saveFile: (text, saveAs) => ipcRenderer.invoke('file:save', text, saveAs),
  setDirty: (value) => ipcRenderer.send('file:dirty', value),
  closeNow: () => ipcRenderer.send('app:close-now'),
  onMenu: (callback) => ipcRenderer.on('menu', (_event, action) => callback(action)),
  onSaveThenClose: (callback) => ipcRenderer.on('save-then-close', () => callback())
});

// right-click anywhere: ask main for a native context menu
window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  ipcRenderer.send('context-menu');
});
