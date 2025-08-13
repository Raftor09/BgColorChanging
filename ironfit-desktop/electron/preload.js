const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  exportData: (payload) => ipcRenderer.invoke('export-data', payload),
  importData: () => ipcRenderer.invoke('import-data')
});