# ctrlme-Grupo7
Prototipo web y móvil de Ctrl+Me — IPO, grupo 7

Prototipo de alta fidelidad **v3.0** de Ctrl+Me para la práctica 2 (Usabilidad y Accesibilidad) de Interacción Persona-Ordenador. Está hecho con HTML, CSS y JavaScript, sin frameworks, sin *backend* y sin proceso de compilación. Una misma página se adapta a PC y a móvil.

- **v3.0**: mejoras de las evaluaciones de los compañeros (U01–U03, A01–A07), cierre con U08 (finalización de guías y Test), A07 (resúmenes visuales «De un vistazo») y las incidencias de WAVE de v2.0 (W01–W06), además de una auditoría propia. Todo está explicado en [`docs/registro-cambios-v3.md`](docs/registro-cambios-v3.md).
- **v2.0** se conserva en la etiqueta git `v2.0` (`git checkout v2.0`) y en `ctrlme-v2.0.zip`.

Los cuatro módulos (Test, Huella, Limpieza y Aprender) están implementados. Inicio y Aprender están en español e inglés; Test, Huella y Limpieza solo en español, y la interfaz lo indica.

## Cómo ejecutarlo

Hace falta un servidor estático local; abrir los archivos con doble clic (`file://`) no es suficiente para probarlo bien. Desde la carpeta del repositorio:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Después, abre <http://127.0.0.1:8000/> en el navegador. Si `python` no funciona, prueba con `py -m http.server 8000` (Windows) o `python3 -m http.server 8000` (macOS y Linux). También vale cualquier otro servidor estático, como la extensión Live Server de VS Code.

## Estructura

```text
index.html                 Inicio (base compartida)
test.html                  Test de hábitos digitales
huella.html                Mi huella digital
limpieza.html              Limpieza
aprender.html              Aprender
assets/css/comun.css       Estilos comunes (compartido)
assets/css/<módulo>.css    Estilos de cada módulo
assets/js/comun.js         JavaScript común: navegación, preferencias, idioma (compartido)
assets/js/inicio.js        Acción recomendada de Inicio según el progreso del Test (v3.0)
assets/js/<módulo>.js      Lógica de cada módulo
assets/img/                Logotipo e ilustraciones SVG de Aprender (es y en)
docs/registro-cambios-v3.md        Cambios v2.0 → v3.0, pruebas y pendientes
docs/capturas-v3/                  Capturas reales de v3.0 (web y móvil) y estados que capturar a mano
docs/pruebas/auditoria-contraste.js  Auditoría de contraste para la consola (no sustituye a WAVE)
docs/pruebas/capturas.mjs            Genera las capturas con Chrome sin interfaz
docs/registro-ia.md                Registro de uso de IA (prompts literales y herramientas)
docs/registro-tecnico-aprender.md  Requisitos de Aprender → implementación → comprobaciones
docs/registro-tecnico-limpieza.md  Registro técnico de Limpieza
```

Datos que se guardan en el navegador (`localStorage`), sin servidor: `ctrlme.test-habitos.v1` (Test), `ctrlme_huella_v1` (Huella) y `ctrlme-aprender-leidas` (guías marcadas como leídas, desde el cierre de v3.0) y `ctrlme-idioma`, `ctrlme-texto` y `ctrlme-tema` (preferencias). **No cambiéis estas claves:** se perderían los datos guardados.

## Base compartida (preparada por Álvaro)

- **Inicio:** presentación breve, aviso de que no hay registro y tarjetas de acceso a los cuatro módulos, con su estado («Pendiente de desarrollo» o «Disponible»).
- **Navegación común** en todas las páginas: Inicio, Test, Huella, Limpieza y Aprender.
  - **PC (≥ 60em, unos 960 px):** menú lateral y contenido a la derecha.
  - **Móvil:** una columna y barra inferior fija con iconos y etiquetas. El cuerpo reserva el alto de la barra para que no tape contenido ni foco.
  - Si las etiquetas no caben (texto ampliado o pantalla muy estrecha), `comun.js` pasa la navegación a una lista apilada y sin recortes.
  - La página actual se marca con color, una barra y `aria-current="page"`.
- **Accesibilidad de base:** `lang="es"`, enlace «Saltar al contenido», regiones `header`, `nav`, `main` y `footer`, foco visible, iconos decorativos con `aria-hidden` y respeto de `prefers-reduced-motion` y del modo de alto contraste.
- **Preferencias** (botón «Preferencias» en la cabecera de todas las páginas, lo crea `comun.js`):
  - **Idioma:** Español o English. Solo se traducen las páginas que lo declaran con `<html lang="es" data-idiomas="es en">` (ahora Inicio y Aprender). En las demás el panel avisa de que la página solo está en español y la página mantiene `lang="es"`.
  - **Tamaño del texto:** Normal, Grande (125 %) o Muy grande (150 %), en porcentaje para respetar el tamaño del navegador.
  - **Tema:** Claro, Oscuro o Según el dispositivo (`prefers-color-scheme`).
  - Se aplican al momento, se guardan en el navegador (`localStorage`) y valen para todas las páginas. Es un panel desplegable (no modal) con `aria-expanded`; Escape o «Cerrar preferencias» lo cierran y devuelven el foco al botón.
- **Inicio (v3.0, U01):** bloque «Recomendado para empezar» con un único botón principal («Empezar el test», «Continuar el test» o «Ver mis resultados del test», según lo guardado) y debajo las cuatro tarjetas con su estado («Disponible», con icono).
- **Componentes v3.0** (`comun.css`, apartado 9): índice `.indice-guia` («En esta guía»), recuadro `.criterios-activos` y estado `.estado-modulo`.

## Módulo Aprender

- Listado «Aprender – Guías breves para cuidar tu privacidad» con 5 guías: visibilidad, cuentas, IA, suplantación y fotos o vídeos sin permiso.
- **Búsqueda** «Buscar contenidos» con botón «Buscar» y Enter, por título y descripción, sin distinguir mayúsculas ni tildes.
- **Filtros** Todos, Privacidad, Cuentas, Inteligencia artificial y Suplantación y contenido personal (`aria-pressed` y marca ✓), combinables con la búsqueda.
- Botón **«Restablecer búsqueda y filtros»**, recuento de resultados en una región `role="status"` y estado sin resultados con **«Mostrar todas las guías»**.
- **Detalle** en la misma página (no es un modal), con dirección propia: `aprender.html?guia=<id>&q=<consulta>&tema=<tema>`.
  - Al abrir una guía, el foco va a su título.
  - «Volver a las guías» y el botón Atrás del navegador vuelven al listado con la misma búsqueda y el mismo filtro, y devuelven el foco al enlace de origen.
- Cada guía incluye tema, descripción, lectura estimada, formato, explicación, pasos, ejemplo con ilustración SVG ficticia (`alt` y pie descriptivo), palabras clave y, cuando procede, dónde pedir ayuda (INCIBE 017 y el Canal prioritario de la AEPD).
- Se puede usar sin hacer el test y no muestra recomendaciones personalizadas.
- **En español y en inglés:** interfaz, las 5 guías, textos alternativos, pies de imagen e ilustraciones (`assets/img/aprender-*-en.svg`). La búsqueda funciona sobre el idioma que se muestra. Los enlaces a INCIBE y a la AEPD llevan `hreflang="es"` y en inglés se avisa de que esas webs están en español.

Para añadir o editar guías, modifica el array `GUIAS` de `assets/js/aprender.js` y su traducción en `GUIAS_EN`. Los temas están en `TEMAS` y `TEMAS_EN`, y cada tema necesita su botón de filtro en `aprender.html`.

## Novedades de v3.0 por módulo

- **Test:** «Cómo funciona» antes de empezar (las 10 preguntas son obligatorias). Mapa «Ir a una pregunta» para saltar sin perder respuestas (U03). Aviso de preguntas pendientes en la revisión. Colores del resultado y de las prioridades unificados con la paleta (A04). Los consejos abren la guía con `&origen=test` y se puede volver a los resultados (U02). Preguntas, puntuación y clave de guardado sin cambios.
- **Huella:** búsqueda por nombre y detalles combinable con el filtro, recuento, «Restablecer búsqueda y filtros», confirmación de borrado clara y gestión del foco tras editar o eliminar. Estilos con las variables comunes: ahora funciona en el tema oscuro y en «Según el dispositivo».
- **Limpieza:** búsqueda y situaciones en la dirección (`?q=…&sit=…`), «Resumen» e índice en el detalle.
- **Aprender:** «Volver a mis resultados del test» cuando la guía se abre desde el Test (solo orígenes admitidos en `ORIGENES`), recuadro de filtros activos e índice en cada guía. En el cierre: «De un vistazo» (resumen en tres pasos) y «Marcar como leída» / «Has completado esta guía» al final de cada guía (U08).
- **Test (cierre):** mensaje «Has completado el test» con el foco al llegar a los resultados (U08).
- **Limpieza (cierre):** «De un vistazo: dónde haces cada paso» en cada recomendación (A07) y casillas de filtro sin texto transparente (W01).

Cada módulo tiene sus propios archivos (`<módulo>.html`, `assets/css/<módulo>.css` y `assets/js/<módulo>.js`). El JS se enlaza con `defer` después de `comun.js`.

### Archivos compartidos: coordinar antes de cambiarlos

- `assets/css/comun.css` y `assets/js/comun.js`.
- **La cabecera y la navegación**, que están copiadas en las 5 páginas HTML: si cambia un nombre, un icono o un enlace, hay que cambiarlo en todas.
- `index.html` (tarjetas de los módulos y acción recomendada) y sus textos en inglés (`TEXTOS_EN` de `comun.js`, claves `inicio.*`).
- Si otro módulo enlaza a una guía de Aprender y debe poder volver a él, añádelo a `ORIGENES` en `aprender.js` (solo rutas internas).
- `assets/img/logo.svg`.

### Colores y componentes reutilizables (`comun.css`)

Variables CSS en `:root`:

| Variable | Valor | Uso |
|---|---|---|
| `--color-principal` | `#5B21B6` | Botones principales, enlaces, foco |
| `--color-principal-suave` | `#EDE9FE` | Fondo de selección o de la página actual |
| `--color-fondo` | `#F8FAFC` | Fondo de la página |
| `--color-superficie` | `#FFFFFF` | Tarjetas y campos |
| `--color-texto` | `#0F172A` | Texto principal |
| `--color-texto-secundario` | `#475569` | Texto secundario |
| `--color-borde-control` | `#64748B` | Límites de controles (≥ 3:1) |
| `--color-confirmacion` | `#166534` | Confirmaciones |
| `--color-error` | `#B91C1C` | Errores |

| `--color-sobre-principal` | `#FFFFFF` | Texto sobre fondo morado (botones, filtro activo). **No uses `#FFFFFF` directamente**: en el tema oscuro esta variable cambia. |

En el tema oscuro todas las variables cambian de valor (están en `comun.css`, apartado 7). Si tu módulo solo usa estas variables, funciona en los dos temas sin hacer nada más.

### Preferencias en vuestros módulos

- **Tamaño del texto y tema:** funcionan solos si usáis `rem` y las variables de color.
- **Traducir un módulo (opcional):** añade `data-idiomas="es en"` a `<html>`, marca los textos fijos con `data-i18n="clave"` (o `data-i18n-attr="aria-label:clave"` para atributos) y registra el inglés desde tu JS con `window.CtrlMe.registrarTextos({ clave: 'English text' })`. Para el contenido que generes con JavaScript, consulta `window.CtrlMe.idioma()` y escucha el evento `ctrlme:idioma` en `document` para volver a pintarlo. Aprender es el ejemplo completo.

Componentes:

- **Botones:** `.boton.boton--principal` (morado con texto blanco) y `.boton.boton--secundario` (borde morado). Usa `<button>` para acciones y `<a class="boton">` para navegar.
- **Tarjetas:** `.tarjeta` y, para la rejilla de una o dos columnas, `ul.rejilla-tarjetas`.
- **Etiquetas:** `.etiqueta`, `.etiqueta--pendiente` y `.etiqueta--disponible`, siempre con texto.
- **Avisos:** `.aviso.aviso--info`, `--pendiente`, `--exito` y `--error`, con icono y `.aviso__titulo` textual.
- **Formularios:** `.campo`, `.campo__etiqueta`, `.campo__ayuda` y `.entrada`. La etiqueta siempre visible; no uses el *placeholder* como etiqueta.
- **Texto solo para lectores de pantalla:** `.solo-lector`.
- **JavaScript:** `window.CtrlMe.normalizarTexto(texto)` (quita tildes y mayúsculas) y `window.CtrlMe.anunciar(region, mensaje)` (anuncia en una región `role="status"`).

## Comprobar con WAVE y un validador de contraste

Para revisar el inglés, el tema oscuro o el texto grande, cámbialos en «Preferencias» antes de activar WAVE en cada URL.

Con el servidor en marcha, abre estas URL en el navegador:

- <http://127.0.0.1:8000/index.html>
- <http://127.0.0.1:8000/test.html>, <http://127.0.0.1:8000/huella.html> y <http://127.0.0.1:8000/limpieza.html>
- <http://127.0.0.1:8000/aprender.html>
- Sin resultados: <http://127.0.0.1:8000/aprender.html?q=xyz>
- Filtros activos: <http://127.0.0.1:8000/aprender.html?q=datos&tema=ia>
- Guía abierta desde el Test: <http://127.0.0.1:8000/aprender.html?guia=cuentas&origen=test>
- Guía leída: abre una guía y pulsa «Marcar como leída» al final (U08).
- Limpieza con dos situaciones: <http://127.0.0.1:8000/limpieza.html?sit=cuentas,datos> (W01)
- Limpieza, detalle: <http://127.0.0.1:8000/limpieza.html?guia=cuentas>
- Estados del Test (bienvenida, pregunta con mapa, revisión, resultados) y de Huella (con datos, búsqueda): se alcanzan usando la propia interfaz; WAVE analiza lo que se está mostrando en ese momento.
- Las guías:
  - <http://127.0.0.1:8000/aprender.html?guia=visibilidad>
  - <http://127.0.0.1:8000/aprender.html?guia=cuentas>
  - <http://127.0.0.1:8000/aprender.html?guia=ia>
  - <http://127.0.0.1:8000/aprender.html?guia=suplantacion>
  - <http://127.0.0.1:8000/aprender.html?guia=contenido>

**WAVE:** la web <https://wave.webaim.org/> no puede acceder a `127.0.0.1`. Usa la **extensión de WAVE** para Chrome, Firefox o Edge y actívala en cada URL. Analiza el contenido que se está mostrando, incluido el generado por JavaScript.

**Contraste:** introduce los pares de la tabla de colores en un validador, por ejemplo el WebAIM Contrast Checker (<https://webaim.org/resources/contrastchecker/>), o usa la pestaña *Contrast* de WAVE. Para probar el móvil, usa el modo de dispositivo de las herramientas de desarrollo (por ejemplo, 375 px y 320 px de ancho).

Revisad cada pantalla en los temas **claro y oscuro** (y en «Según el dispositivo» con el sistema en oscuro).

**Auditoría propia de apoyo (no es WAVE):** con el servidor en marcha, abre la consola de las herramientas de desarrollo en `http://127.0.0.1:8000/index.html`, pega `docs/pruebas/auditoria-contraste.js` y ejecuta `await CtrlMeAuditoria.ejecutar()`. Devuelve los textos, límites de campos y contornos de foco por debajo del mínimo en cada página y tema.

**WAVE y el validador de contraste externo todavía no se han ejecutado** (no estaban disponibles en el entorno en el que se hizo v3.0). Consulta `docs/registro-cambios-v3.md` para ver qué está comprobado y qué falta.
