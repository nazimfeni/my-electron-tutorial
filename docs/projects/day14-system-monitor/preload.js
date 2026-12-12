const { contextBridge, ipcRenderer } = require('electron');

// the page gets exactly one function, nothing else
contextBridge.exposeInMainWorld('api', {
  stats: () => ipcRenderer.invoke('stats')
});
