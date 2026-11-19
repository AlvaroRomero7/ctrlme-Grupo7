// =============================================================================
// Ctrl+Me · Capturas reales de pantallas y estados (web y móvil)
// Requisitos: Node 22 o superior y Google Chrome instalado. Sin dependencias.
// Uso (con el servidor local en marcha en http://127.0.0.1:8000):
//   node docs/pruebas/capturas.mjs [carpeta-de-salida] [ruta-de-chrome]
// Por defecto guarda en docs/capturas-v3/{web,movil}. Se captura lo que se ve
// en pantalla (no la página completa: así la barra inferior fija y el menú
// lateral aparecen donde los ve la persona usuaria). Si un estado indica
// «ver», se desplaza antes hasta ese elemento. Cada estado se prepara
// con datos ficticios en el almacenamiento local de un perfil temporal de
// Chrome y con clics sobre la propia interfaz: no se dibuja nada a mano.
// =============================================================================
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = 'http://127.0.0.1:8000/';
const SALIDA = process.argv[2] || 'docs/capturas-v3';
const CHROME = process.argv[3] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PUERTO = 9333;

const espera = ms => new Promise(r => setTimeout(r, ms));

// Datos ficticios para los estados que dependen de lo guardado en el navegador
const TEST_RESULTADOS = { version: 1, respuestas: [2, 0, 1, 1, 0, 2, 1, 0, 1, 2], paso: 9, pantalla: 'resultados' };
const TEST_A_MEDIAS = { version: 1, respuestas: [2, 0, 1, null, null, 2, null, null, null, null], paso: 3, pantalla: 'pregunta' };
const HUELLA = [
  { id: 'e1', nombre: 'Perfil de red social (ejemplo)', categoria: 'sociales', visibilidad: 'Público', detalles: 'Fotos antiguas de una excursión' },
  { id: 'e2', nombre: 'Currículum en una web de empleo (ejemplo)', categoria: 'profesionales', visibilidad: 'Público', detalles: 'Estudios y experiencia' },
  { id: 'e3', nombre: 'Correo de contacto (ejemplo)', categoria: 'personales', visibilidad: 'Contactos', detalles: '' }
];

// Cada estado: nombre de archivo, ruta, almacenamiento previo y acciones
const ESTADOS = [
  { id: '01-inicio', url: 'index.html' },
  { id: '02-inicio-test-empezado', url: 'index.html', datos: { 'ctrlme.test-habitos.v1': TEST_A_MEDIAS } },
  { id: '03-test-bienvenida', url: 'test.html' },
  { id: '04-test-pregunta-mapa', url: 'test.html', datos: { 'ctrlme.test-habitos.v1': TEST_A_MEDIAS }, acciones: ['[data-accion="empezar"]'], ver: '.test__cabecera' },
  { id: '05-test-revision-pendientes', url: 'test.html', datos: { 'ctrlme.test-habitos.v1': TEST_A_MEDIAS }, acciones: ['[data-accion="empezar"]', '[data-accion="revisar"]', '[data-accion="resultados"]'], ver: '#test-vista h2' },
  { id: '06-test-resultados', url: 'test.html', datos: { 'ctrlme.test-habitos.v1': TEST_RESULTADOS } },
  { id: '07-aprender-listado', url: 'aprender.html' },
  { id: '08-aprender-filtros-activos', url: 'aprender.html?q=datos&tema=ia', ver: '#titulo-resultados' },
  { id: '09-aprender-sin-resultados', url: 'aprender.html?q=xyz', ver: '#titulo-resultados' },
  { id: '10-aprender-guia-desde-test', url: 'aprender.html?guia=cuentas&origen=test' },
  { id: '11-huella-con-datos', url: 'huella.html', datos: { ctrlme_huella_v1: HUELLA }, ver: '#titulo-detalles' },
  { id: '12-huella-busqueda', url: 'huella.html', datos: { ctrlme_huella_v1: HUELLA }, script: "document.getElementById('huella-buscar').value='excursion';document.getElementById('huella-busqueda').requestSubmit();", ver: '#huella-estado' },
  { id: '13-huella-sin-coincidencias', url: 'huella.html', datos: { ctrlme_huella_v1: HUELLA }, script: "document.getElementById('huella-buscar').value='curriculum';document.getElementById('huella-busqueda').requestSubmit();document.querySelector('[data-filtro=\"sociales\"]').click();", ver: '#huella-estado' },
  { id: '14-limpieza-listado-situacion', url: 'limpieza.html?sit=cuentas', ver: '.limpieza__situaciones' },
  { id: '15-limpieza-detalle', url: 'limpieza.html?guia=cuentas' },
  { id: '16-inicio-tema-oscuro', url: 'index.html', datos: { 'ctrlme-tema': 'oscuro' } },
  { id: '17-huella-tema-oscuro', url: 'huella.html', datos: { 'ctrlme-tema': 'oscuro', ctrlme_huella_v1: HUELLA }, ver: '#titulo-detalles' },
  { id: '18-test-resultados-tema-oscuro', url: 'test.html', datos: { 'ctrlme-tema': 'oscuro', 'ctrlme.test-habitos.v1': TEST_RESULTADOS } },
  { id: '19-aprender-ingles', url: 'aprender.html', datos: { 'ctrlme-idioma': 'en' } },
  { id: '20-aprender-texto-muy-grande', url: 'aprender.html', datos: { 'ctrlme-texto': 'muy-grande' } },
  { id: '21-preferencias-abiertas', url: 'index.html', acciones: ['#boton-preferencias'] },
  // Cierre de v3.0 (A07, U08, W01 y foco)
  { id: '22-aprender-guia-sin-leer', url: 'aprender.html?guia=cuentas', ver: '.guia__lectura' },
  { id: '23-aprender-guia-leida', url: 'aprender.html?guia=cuentas', acciones: ['[data-leida]'], ver: '.guia__lectura' },
  { id: '24-aprender-de-un-vistazo', url: 'aprender.html?guia=suplantacion', ver: '#guia-vistazo' },
  { id: '25-aprender-listado-guia-leida', url: 'aprender.html', datos: { 'ctrlme-aprender-leidas': ['cuentas'] }, ver: '#titulo-resultados' },
  { id: '26-limpieza-de-un-vistazo', url: 'limpieza.html?guia=cuentas', ver: '#titulo-vistazo' },
  { id: '27-limpieza-filtros-sin-elegir', url: 'limpieza.html', ver: '.limpieza__situaciones' },
  { id: '28-limpieza-filtros-elegidos', url: 'limpieza.html?sit=cuentas,datos', ver: '.limpieza__situaciones' },
  { id: '29-test-completado', url: 'test.html', datos: { 'ctrlme.test-habitos.v1': { version: 1, respuestas: [2, 0, 1, 1, 0, 2, 1, 0, 1, 2], paso: 9, pantalla: 'pregunta' } }, acciones: ['[data-accion="empezar"]', '[data-accion="revisar"]', '[data-accion="resultados"]'], mantenerFoco: true },
  { id: '30-foco-marcar-como-leida', url: 'aprender.html?guia=ia', foco: '[data-leida]' },
  { id: '31-foco-filtro-limpieza', url: 'limpieza.html?sit=cuentas', foco: '.filtro-limpieza[data-situacion="privacidad"]' },
  { id: '32-foco-mapa-test', url: 'test.html', datos: { 'ctrlme.test-habitos.v1': TEST_A_MEDIAS }, acciones: ['[data-accion="empezar"]'], foco: '.test__mapa-boton[data-ir="5"]' },
  { id: '33-foco-filtro-huella-oscuro', url: 'huella.html', datos: { 'ctrlme-tema': 'oscuro', ctrlme_huella_v1: HUELLA }, foco: '.huella__filtro[data-filtro="sociales"]' },
  { id: '34-foco-fase-limpieza', url: 'limpieza.html?guia=datos', foco: '.vistazo__texto' }
];

const DISPOSITIVOS = [
  { carpeta: 'web', width: 1280, height: 900, mobile: false, deviceScaleFactor: 1 },
  { carpeta: 'movil', width: 375, height: 812, mobile: true, deviceScaleFactor: 2 }
];

class Cdp {
  constructor(url) { this.ws = new WebSocket(url); this.id = 0; this.pendientes = new Map(); this.eventos = []; }
  async abrir() {
    await new Promise((ok, mal) => { this.ws.onopen = ok; this.ws.onerror = mal; });
    this.ws.onmessage = m => {
      const d = JSON.parse(m.data);
      if (d.id && this.pendientes.has(d.id)) { const { ok, mal } = this.pendientes.get(d.id); this.pendientes.delete(d.id); d.error ? mal(new Error(d.error.message)) : ok(d.result); }
      else if (d.method) { this.eventos.push(d); }
    };
  }
  enviar(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((ok, mal) => this.pendientes.set(id, { ok, mal }));
  }
  async evaluar(expresion) { return this.enviar('Runtime.evaluate', { expression: expresion, awaitPromise: true }); }
  async cargar(url) {
    this.eventos = [];
    await this.enviar('Page.navigate', { url });
    for (let i = 0; i < 100 && !this.eventos.some(e => e.method === 'Page.loadEventFired'); i++) { await espera(50); }
    await espera(400);
  }
}

async function main() {
  const perfil = mkdtempSync(join(tmpdir(), 'ctrlme-capturas-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PUERTO}`, `--user-data-dir=${perfil}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  try {
    let objetivo = null;
    for (let i = 0; i < 60 && !objetivo; i++) {
      await espera(250);
      try { objetivo = (await (await fetch(`http://127.0.0.1:${PUERTO}/json`)).json()).find(t => t.type === 'page'); } catch { /* aún arrancando */ }
    }
    if (!objetivo) { throw new Error('No se pudo conectar con Chrome.'); }
    const cdp = new Cdp(objetivo.webSocketDebuggerUrl);
    await cdp.abrir();
    await cdp.enviar('Page.enable');
    await cdp.enviar('Runtime.enable');

    for (const disp of DISPOSITIVOS) {
      mkdirSync(join(SALIDA, disp.carpeta), { recursive: true });
      await cdp.enviar('Emulation.setDeviceMetricsOverride', { width: disp.width, height: disp.height, deviceScaleFactor: disp.deviceScaleFactor, mobile: disp.mobile });
      for (const estado of ESTADOS) {
        // Almacenamiento limpio y datos ficticios del estado
        await cdp.cargar(BASE + 'index.html');
        await cdp.evaluar(`localStorage.clear(); sessionStorage.clear(); ${Object.entries(estado.datos || {}).map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)}, ${JSON.stringify(typeof v === 'string' ? v : JSON.stringify(v))});`).join('')}`);
        await cdp.cargar(BASE + estado.url);
        for (const selector of estado.acciones || []) {
          await cdp.evaluar(`(document.querySelector(${JSON.stringify(selector)}) || {click(){}}).click()`);
          await espera(250);
        }
        if (estado.script) { await cdp.evaluar(estado.script); await espera(300); }
        if (estado.foco) {
          // Foco visible real: se envía la tecla Tab desde el elemento anterior
          await cdp.evaluar(`(function () { var el = document.querySelector(${JSON.stringify(estado.foco)}); var todos = Array.prototype.filter.call(document.querySelectorAll('a[href], button, input, select, textarea, summary'), function (e) { return e.getClientRects().length; }); var i = todos.indexOf(el); if (i > 0) { todos[i - 1].focus(); } })()`);
          await cdp.enviar('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
          await cdp.enviar('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
          await espera(150);
          await cdp.evaluar(`document.activeElement.scrollIntoView({ block: 'center' });`);
        } else if (!estado.mantenerFoco) {
          await cdp.evaluar(`document.activeElement && document.activeElement.blur(); window.scrollTo(0, 0); ${estado.ver ? `(document.querySelector(${JSON.stringify(estado.ver)}) || document.body).scrollIntoView({ block: 'start' }); window.scrollBy(0, -16);` : ''}`);
        }
        await espera(200);
        const { data } = await cdp.enviar('Page.captureScreenshot', { format: 'png' });
        writeFileSync(join(SALIDA, disp.carpeta, `${estado.id}.png`), Buffer.from(data, 'base64'));
        console.log(`${disp.carpeta}/${estado.id}.png`);
      }
    }
    await cdp.enviar('Browser.close').catch(() => {});
  } finally {
    chrome.kill();
    await espera(500);
    try { rmSync(perfil, { recursive: true, force: true }); } catch { /* perfil temporal */ }
  }
}

main().catch(error => { console.error(error); process.exit(1); });
