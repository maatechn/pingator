const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

const { launchPermited } = require('./init.js');
const { pingWorker, refreshHosts } = require('./checker.js');
const Store = require('./storage.js');

const store = new Store();

function createWindow() {

  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, '../bridge.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));

  ipcMain.on('window-minimize', () => mainWindow.minimize());
  ipcMain.on('window-maximize', () => {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  });
  ipcMain.on('window-close', () => mainWindow.close());

  mainWindow.webContents.on('did-finish-load', () => {
    if (launchPermited()) {
      setTimeout(() => {
          mainWindow.webContents.send('launch-permited', true);
      }, 1000);
    }
  });

  ipcMain.handle('get-all-hosts', async () => {
    return store.getAllHosts();
  });

  ipcMain.handle('create-host', async (event, data) => {
    const result = store.createHost(data);
    refreshHosts();
    return result;
  });

  ipcMain.handle('delete-host', async (event, data) => {
    const result = store.deleteHost(data);
    refreshHosts();
    return result;
  });

  pingWorker(mainWindow);

}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
