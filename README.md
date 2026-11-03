# ctrlme-Grupo7
Prototipo web y móvil de Ctrl+Me — IPO, grupo 7

Prototipo de alta fidelidad **v2.0** de Ctrl+Me para la práctica 2 (Usabilidad y Accesibilidad) de Interacción Persona-Ordenador. Está hecho con HTML, CSS y JavaScript, sin frameworks, sin *backend* y sin proceso de compilación. Una misma página se adapta a PC y a móvil.

## Cómo ejecutarlo

Hace falta un servidor estático local; abrir los archivos con doble clic (`file://`) no es suficiente para probarlo bien. Desde la carpeta del repositorio:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Después, abre <http://127.0.0.1:8000/> en el navegador. Si `python` no funciona, prueba con `py -m http.server 8000` (Windows) o `python3 -m http.server 8000` (macOS y Linux). También vale cualquier otro servidor estático, como la extensión Live Server de VS Code.

## Estructura

```text
index.html              Inicio (base compartida)
test.html               Página base del módulo Test (pendiente)
huella.html             Página base del módulo Huella (pendiente)
limpieza.html           Página base del módulo Limpieza (pendiente)
aprender.html           Módulo Aprender
assets/css/comun.css    Estilos comunes (compartido)
assets/css/aprender.css Estilos de Aprender
assets/js/comun.js      JavaScript común (compartido)
assets/js/aprender.js   Datos y lógica de Aprender
assets/img/             Logotipo e ilustraciones SVG de Aprender
docs/registro-ia.md                Registro de uso de IA (prompt literal y herramientas)
docs/registro-tecnico-aprender.md  Requisitos → implementación → comprobaciones
```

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
- **Páginas pendientes:** `test.html`, `huella.html` y `limpieza.html` dicen «Módulo pendiente de desarrollo», resumen lo previsto según los RF de la práctica 1 y enlazan a Inicio y a Aprender. No tienen botones que simulen funciones.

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

## Cómo trabajar en los módulos pendientes

Cada módulo trabaja en sus propios archivos:

| Módulo | Página | Estilos (crear) | Lógica (crear) |
|---|---|---|---|
| Test | `test.html` | `assets/css/test.css` | `assets/js/test.js` |
| Huella | `huella.html` | `assets/css/huella.css` | `assets/js/huella.js` |
| Limpieza | `limpieza.html` | `assets/css/limpieza.css` | `assets/js/limpieza.js` |

En cada página pendiente, sustituye el contenido entre los comentarios `INICIO DEL CONTENIDO DEL MÓDULO` y `FIN DEL CONTENIDO DEL MÓDULO` y deja un único `<h1>`. Los comentarios del `<head>` indican dónde enlazar el CSS y el JS del módulo (el JS, con `defer` y después de `comun.js`).

### Archivos compartidos: coordinar antes de cambiarlos

- `assets/css/comun.css` y `assets/js/comun.js`.
- **La cabecera y la navegación**, que están copiadas en las 5 páginas HTML: si cambia un nombre, un icono o un enlace, hay que cambiarlo en todas.
- `index.html` (tarjetas de los módulos): al terminar un módulo, cambia su etiqueta a «Disponible» y su texto, también en inglés (`TEXTOS_EN` de `comun.js`, claves `inicio.*`).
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
- Las guías:
  - <http://127.0.0.1:8000/aprender.html?guia=visibilidad>
  - <http://127.0.0.1:8000/aprender.html?guia=cuentas>
  - <http://127.0.0.1:8000/aprender.html?guia=ia>
  - <http://127.0.0.1:8000/aprender.html?guia=suplantacion>
  - <http://127.0.0.1:8000/aprender.html?guia=contenido>

**WAVE:** la web <https://wave.webaim.org/> no puede acceder a `127.0.0.1`. Usa la **extensión de WAVE** para Chrome, Firefox o Edge y actívala en cada URL. Analiza el contenido que se está mostrando, incluido el generado por JavaScript.

**Contraste:** introduce los pares de la tabla de colores en un validador, por ejemplo el WebAIM Contrast Checker (<https://webaim.org/resources/contrastchecker/>), o usa la pestaña *Contrast* de WAVE. Para probar el móvil, usa el modo de dispositivo de las herramientas de desarrollo (por ejemplo, 375 px y 320 px de ancho).

Estas validaciones todavía **no se han hecho**. Consulta `docs/registro-tecnico-aprender.md` para ver qué está comprobado y qué falta.
