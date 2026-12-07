const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('windowControls', {
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close')
});

contextBridge.exposeInMainWorld('api', {
  onPush: (callback) => {
    ipcRenderer.on('launch-permited', (event, result) => callback(result));
  },
  onDataUpdate: (callback) => {
    ipcRenderer.on('data-update', (event, data) => callback(data));
  },
  getAllHosts: () => ipcRenderer.invoke('get-all-hosts'),
  createHost: (data) => ipcRenderer.invoke('create-host', data),
  deleteHost: (data) => ipcRenderer.invoke('delete-host', data)
});
