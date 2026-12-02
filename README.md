# Maldonado Audiovisual · Sistema de facturación

Cotizaciones, cobros, clientes y calendario de actividades de **Maldonado Audiovisual**, como aplicación instalable para el teléfono (Android) y la computadora (Windows).

## Descargar

- 📱 **Teléfono:** [Maldonado-Audiovisual.apk](../../releases/latest/download/Maldonado-Audiovisual.apk)
- 💻 **Computadora:** [Maldonado-Audiovisual-Instalador.exe](../../releases/latest/download/Maldonado-Audiovisual-Instalador.exe)

Cada cambio que se sube a este repositorio compila las dos versiones solas (pestaña **Actions**). Para actualizar, instala la nueva encima de la anterior: tus datos se conservan.

## Qué hace

- **Cotizaciones** con servicios, equipamiento y condiciones. Se guardan en PDF, se imprimen o se envían por WhatsApp.
- **Movimientos de dinero**: avances, abonos y pagos finales. El saldo se calcula solo.
- **Calendario** con la fecha y la hora de cada actividad, y la lista de próximas actividades.
- **Clientes** con su total cotizado y saldo.

## Tus datos

Los datos se guardan dentro de la app, en ese teléfono o esa computadora. Este repositorio no guarda ningún dato de clientes.

- **Guardar respaldo** crea un archivo `.json` en Descargas (teléfono) o en Documentos › Maldonado Audiovisual (PC). Envíalo a tu WhatsApp o correo.
- **Restaurar** carga ese archivo, o el texto que copias con "Copiar respaldo" en la página de Claude.

## Estructura

- `app/src/main/assets/www/index.html`: la pantalla del sistema (la misma en Android y Windows).
- `app/`: app Android (WebView + puente para guardar PDF, compartir e imprimir).
- `desktop/`: app de Windows (Electron) con instalador.
- `jspdf.umd.min.js`: [jsPDF](https://github.com/parallax/jsPDF) (MIT), para crear los PDF sin internet.
