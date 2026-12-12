const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  list: (query) => ipcRenderer.invoke('notes:list', query),
  get: (id) => ipcRenderer.invoke('notes:get', id),
  add: () => ipcRenderer.invoke('notes:add'),
  update: (id, title, body) => ipcRenderer.invoke('notes:update', id, title, body),
  remove: (id) => ipcRenderer.invoke('notes:delete', id),
  exportNote: (id) => ipcRenderer.invoke('notes:export', id),
  remind: (text, minutes) => ipcRenderer.invoke('remind', text, minutes),
  onMenu: (callback) => {
    const listener = (_event, action) => callback(action);
    ipcRenderer.on('menu', listener);
    return () => ipcRenderer.removeListener('menu', listener);
  }
});

window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  ipcRenderer.send('context-menu');
});
