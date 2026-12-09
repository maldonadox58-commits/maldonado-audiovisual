// Puente para Windows: mismo API que la APK (NativeFiles)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { clipboard, shell } = require('electron');

function carpeta() {
  const dir = path.join(os.homedir(), 'Documents', 'Maldonado Audiovisual');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

window.NativeFiles = {
  desktop: true,
  saveFile(nombre, b64) {
    try { const f = path.join(carpeta(), nombre); fs.writeFileSync(f, Buffer.from(b64, 'base64')); return f; }
    catch (e) { return ''; }
  },
  shareFile(ruta) { shell.openPath(ruta); },
  shareWhatsApp(ruta) { shell.showItemInFolder(ruta); },  // en la PC: muestra el PDF para arrastrarlo a WhatsApp          // abre el PDF en el visor de Windows
  shareText(texto) { clipboard.writeText(texto); },    // en la PC se copia para pegarlo en WhatsApp Web
  copy(texto) { clipboard.writeText(texto); },
  openUrl(url) { shell.openExternal(url); },
  print() { window.print(); },
  platform() { return 'windows'; },
};
