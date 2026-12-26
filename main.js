const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');

let win;

function createWindow() {
  const { screen } = require('electron');
  win = new BrowserWindow({
    width: 620,
    height: Math.min(900, screen.getPrimaryDisplay().workAreaSize.height),
    minWidth: 380,
    minHeight: 480,
  });
  win.loadFile('index.html');
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    // Excel / PDF / backup: ask where to save, keeping the day-and-date file name
    session.defaultSession.on('will-download', (_event, item) => {
      item.setSaveDialogOptions({
        defaultPath: path.join(app.getPath('downloads'), item.getFilename()),
      });
    });
    createWindow();
  });

  app.on('window-all-closed', () => app.quit());
}
