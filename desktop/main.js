// Maldonado Audiovisual para Windows (Electron): la misma pantalla que la APK
const { app, BrowserWindow, shell } = require('electron');
process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true';
const path = require('path');

function crear() {
  const win = new BrowserWindow({
    width: 1200, height: 860, minWidth: 420, minHeight: 600,
    title: 'Maldonado Audiovisual', backgroundColor: '#f3f6fa', autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: false,   // contenido local y de confianza
      nodeIntegration: false,
      sandbox: false,
    },
  });
  win.setMenuBarVisibility(false);
  // enlaces externos se abren en el navegador
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
}

// una sola ventana a la vez
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
  app.whenReady().then(crear);
}
app.on('window-all-closed', () => app.quit());
