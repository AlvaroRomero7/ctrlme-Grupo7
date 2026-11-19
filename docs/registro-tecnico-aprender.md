# Registro técnico — base compartida y módulo Aprender (v2.0)

Registro técnico de implementación: relaciona cada requisito con lo que hay en el código y con su comprobación. No es la memoria de la práctica 2 ni una evaluación de usabilidad o accesibilidad con personas.

Los identificadores RF y RNF y las necesidades N-E proceden de la memoria de la práctica 1 (apartados 6.7, 7.1 y 7.2). El resto de comportamientos (vista de detalle, historial, foco, navegación apilada, etc.) son **decisiones de implementación de la v2.0**, no citas de la memoria.

## 1. Requisitos → elementos implementados → comprobaciones

| Requisito | Elementos implementados | Comprobado (26/10/2026) | Pendiente |
|---|---|---|---|
| **RF01** (acceso a los módulos) | Navegación común con Inicio, Test, Huella, Limpieza y Aprender en las 5 páginas; tarjetas de acceso en Inicio. | Los 5 enlaces de la navegación abren su página y marcan `aria-current="page"`. | **Parcial:** la base solo da los accesos. Test, Huella y Limpieza siguen pendientes. |
| **RF07** (buscar, filtrar, elegir, abrir) | `aprender.html` y `assets/js/aprender.js`: búsqueda con etiqueta visible «Buscar contenidos», botón «Buscar» y Enter, sobre título y descripción y sin distinguir mayúsculas ni tildes. Filtros con `aria-pressed` que se combinan con la búsqueda. Botón «Restablecer búsqueda y filtros». Estado sin resultados con «Mostrar todas las guías». Detalle en una vista normal, con dirección propia `?guia=`. | «contrasenas» y «CONTRASEÑAS» → «Protege tus cuentas». «suplantación» + Inteligencia artificial → 0 resultados con mensaje y botón. «Mostrar todas las guías» → 5 guías y el foco va al encabezado «Guías». «fotos» + Suplantación → 1 resultado. Restablecer → 5 guías y «Todos» pulsado. | — |
| **RF08** (contenidos iniciales) | 5 píldoras: visibilidad (Privacidad), protección de cuentas (Cuentas), datos con IA (Inteligencia artificial), suplantación y uso indebido de fotos o vídeos (Suplantación y contenido personal). | Se abrieron las 5 y todas tienen título, tema, descripción, lectura estimada, texto, pasos, ejemplo, ilustración, texto alternativo, pie descriptivo y palabras clave. | Revisión del contenido por el equipo. |
| **RF09** (texto e imágenes) | Cada guía tiene texto y una ilustración SVG local y ficticia (`assets/img/aprender-*.svg`) con `alt` y un `figcaption` que describe la imagen. Se indica «Formato: texto con ilustración». No hay vídeo ni audio. | Las 5 imágenes cargan (`naturalWidth > 0`); `alt` y pie no vacíos. | Si se añade vídeo o audio, indicar su formato y dar una alternativa textual. |
| **RF10** (sin completar el test) | Aprender no lee ni pide respuestas del test. El texto «Puedes leer cualquier guía sin hacer el test. Son consejos generales, no recomendaciones basadas en tus respuestas.» | Acceso directo a `aprender.html` y a `aprender.html?guia=ia&tema=ia` sin pasar por Test. | — |
| **RNF01** (términos en lenguaje sencillo) | Los términos se explican en el propio texto (audiencia, filtración, gestor de contraseñas, verificación en dos pasos, IA…) y en la sección «Palabras clave» de cada guía. | Revisión del contenido generado. | Revisión de comprensión con personas usuarias (no realizada). |
| **RNF03** (mismos nombres en PC y móvil) | Un único HTML por página: mismos textos y nombres; solo cambia la distribución por CSS. | Vistas revisadas a 1280 px (dos columnas de tarjetas), 375 px y 320 px. | — |
| **RNF04** (no solo color) | Página actual: color + barra lateral o superior + `aria-current`. Filtro activo: color + marca ✓ + negrita + `aria-pressed`. Etiquetas y avisos con texto. Ilustraciones con «Evita»/«Mejor así», números y textos. | Revisión visual. | Revisión con WAVE y en escala de grises. |
| **RNF05** (sin contraseñas reales, ejemplos no detectados) | No hay campos de contraseña. Los ejemplos se marcan como ficticios, con dominios `ejemplo.es`/`.example`. Aviso «Ctrl+Me no consulta tus cuentas ni muestra datos detectados sobre ti» en cada guía. | Revisión del código. | — |
| **RNF06** (acciones descriptivas, legibilidad, volver) | Enlaces «Leer la guía «título»» (nombre accesible con el título); «Volver a las guías» arriba y abajo del detalle; texto base 1rem e interlineado 1,5; controles de al menos 44 px. | Teclado: Enter abre la guía y el foco va al título; «Volver a las guías» devuelve el foco al enlace de origen y conserva `q` y `tema`. El botón Atrás del navegador hace lo mismo y Adelante vuelve a abrir la guía. | — |
| **N-E01** / **N-E05** | Búsqueda y filtros (N-E01); jerarquía, tamaño de texto, contraste y botones grandes en PC y móvil (N-E05). | Ver filas anteriores. | Validación con personas usuarias. |

### Ampliación del 3/11/2026: internacionalización y personalización

Se añaden para cubrir dos aspectos de la rúbrica de evaluación entre iguales del enunciado de la práctica 2: la internacionalización (indicador «Accesibilidad») y la personalización (indicador «Flexibilidad»). Son **decisiones de implementación de la v2.0**, no requisitos RF/RNF de la memoria de la práctica 1.

| Aspecto | Elementos implementados | Comprobado (3/11/2026) | Pendiente |
|---|---|---|---|
| **Internacionalización** (Aprender e Inicio) | Selector Español/English en «Preferencias». `lang` del documento cambia a `en`; nombres de idioma marcados con su `lang`. Traducidos: navegación, «Saltar al contenido», pie, Inicio, interfaz de Aprender, las 5 guías, `alt`, pies de imagen y las 5 ilustraciones (`aprender-*-en.svg`). Búsqueda sobre el idioma mostrado. Enlaces externos en español con `hreflang="es"` y aviso «Website in Spanish». Cambio de idioma sin recargar y sin perder el foco. | Cambio ES→EN y EN→ES en listado y en guía; `lang`, título del documento, navegación, tarjetas, recuento de resultados, sin resultados y guía en inglés; «passwords» → 1 guía; imágenes en inglés cargan; volver al listado devuelve el foco a la tarjeta; preferencia conservada en Inicio. | Revisión del inglés por el equipo. Test, Huella y Limpieza no se traducen (el panel lo avisa y mantienen `lang="es"`). |
| **Personalización** (todas las páginas) | Tamaño del texto (100 %, 125 %, 150 %) y tema (Claro, Oscuro, Según el dispositivo). Guardado en `localStorage`; si no está disponible, se aplica solo en la página abierta. Paleta oscura con las mismas variables; nueva variable `--color-sobre-principal` para el texto sobre morado (sustituye a `#FFFFFF` en `comun.css`, `aprender.css` y una línea de `limpieza.css`). | 150 % aplicado; fondo oscuro aplicado y conservado al pasar a Limpieza; «Según el dispositivo» sigue al sistema oscuro. Contraste del tema oscuro (fórmula WCAG): texto/fondo 16,30:1; texto secundario/superficie 9,85:1; enlaces/fondo 9,67:1; texto de botón principal 8,66:1; bordes de controles/superficie 5,71:1; etiquetas y errores ≥ 6,49:1. | WAVE y validador de contraste externo en tema oscuro. |
| **Panel de preferencias** | Botón «Preferencias» con `aria-expanded` y `aria-controls`; panel no modal con `fieldset`/`legend` y botones de opción nativos; «Cerrar preferencias» y Escape devuelven el foco al botón. En móvil, junto al logotipo; en PC, bajo el logotipo en el menú lateral. | Escape cierra y devuelve el foco. 70 pulsaciones de Tab en móvil (375 px) con el panel abierto, en los dos idiomas: ningún elemento con foco queda tapado por la barra inferior. | Lectores de pantalla. |

**Comprobación automática con axe-core 4.x** (no es WAVE): 260 vistas (las 5 páginas, las 5 guías y el estado sin resultados; español e inglés; tema claro y oscuro; 1280, 375 y 320 px; texto al 125 % y 150 %; con el panel abierto en Aprender y Limpieza), reglas WCAG 2.0, 2.1 y 2.2 A/AA y buenas prácticas: **0 incidencias**. Ninguna vista con desplazamiento horizontal, sin errores de JavaScript ni recursos rotos. Se repitieron las 45 pruebas de recorrido del 3/11 (búsqueda, filtros, detalle, Atrás/Adelante, foco) con los mismos resultados.

## 2. Modificaciones respecto a las capturas del prototipo v1.0

Diferencias entre las capturas de la memoria (apartado 8, figuras 13 y 14) y la v2.0. Son **cambios introducidos en la v2.0**; las capturas antiguas no los incluían.

| Captura v1.0 | v2.0 | Motivo |
|---|---|---|
| PC con menú horizontal superior. | Menú lateral con el contenido a la derecha. | Decisión de diseño de la v2.0 (distribución de PC). |
| Icono de perfil o usuario en la cabecera. | Eliminado. | No hay registro, inicio de sesión ni perfiles. |
| PC: sección «Recomendado para ti». | Eliminada. | RF10: no presentar recomendaciones como personalizadas sin respuestas que lo justifiquen. |
| Tarjeta Test: «Comprueba tus conocimientos». | «…preguntas breves sobre tus hábitos digitales… No será un examen de conocimientos». | La memoria (8.1) sustituye el test de conocimientos por uno de hábitos. |
| «Mi huella digital» en las tarjetas y «Huella» en la barra. | «Huella» en todas partes. | RNF03: mismos nombres. |
| Aprender: temas Seguridad, Redes sociales, Navegación y Dispositivos; guías sobre cookies, Instagram, etc. | Temas Privacidad, Cuentas, Inteligencia artificial y Suplantación y contenido personal; 5 guías nuevas. | RF08. Además se evita dar instrucciones de menús concretos de plataformas. |
| Buscador con el texto de ejemplo «Buscar contenido…» como única indicación. | Etiqueta visible «Buscar contenidos», texto de ayuda y botón «Buscar». | No usar el *placeholder* como etiqueta. |
| Miniaturas fotográficas en las tarjetas. | Tarjetas de texto; la ilustración informativa está en el detalle. | RF09: imágenes que expliquen el ejemplo, no solo decorativas. |

Se conserva el nombre «Limpieza» (la memoria menciona un posible cambio de nombre, pero no se ha aplicado).

## 3. Comprobaciones realizadas (26/10/2026, navegador integrado de Claude Code y Node.js)

- **Navegación:** los 5 enlaces abren su página; `aria-current` está solo en la actual.
- **Estructura (script en el navegador, 10 vistas):** `lang="es"`, un único `h1` visible por vista, sin saltos de nivel de encabezado, sin `id` duplicados, todas las `img` con `alt`, todos los `svg` decorativos con `aria-hidden`, todos los botones y enlaces con nombre y todos los campos con `label`.
- **Enlaces y recursos:** 20 recursos locales, ninguno roto. Dos enlaces externos (INCIBE y AEPD) revisados con WebFetch el 26/10/2026.
- **Consola:** sin errores de JavaScript en las vistas probadas.
- **Teclado:** «Saltar al contenido» → campo de búsqueda → Enter busca → Tab recorre «Buscar», los filtros, «Restablecer» y las tarjetas → Espacio cambia el filtro → Enter abre la guía → Mayús+Tab y Enter en «Volver a las guías». Sin trampas de teclado. El foco es visible (contorno morado de 3 px).
- **Móvil:** a 375 px y 320 px la barra inferior cabe sin recortar etiquetas y no hay desplazamiento horizontal. Los elementos con foco no quedan bajo la barra fija (el cuerpo reserva su alto).
- **Texto ampliado (simulado con `font-size: 32px` en `html`, 200 %):** la navegación cambia a la versión apilada, sin recortes ni desplazamiento horizontal.
- **Contraste (cálculo WCAG 2.x con Node.js):** 27 pares de colores, todos por encima del mínimo. Por ejemplo, morado/blanco 8,98:1; texto secundario/fondo 7,24:1; bordes de controles/superficie 4,76:1.

## 4. Pendiente (no realizado)

- WAVE y un validador de contraste externo (los exige el enunciado de la práctica 2), también en inglés y en tema oscuro. Se hacen sobre las URL locales indicadas en el README. Las comprobaciones con axe-core no los sustituyen.
- Validación del HTML con el validador del W3C.
- Pruebas con lectores de pantalla (NVDA, VoiceOver, TalkBack) y con zoom real del navegador o del sistema en dispositivos.
- Pruebas con personas usuarias.
- Revisión del contenido de las guías por el equipo.

## v3.0

Los cambios de v3.0 en Aprender (regreso al Test con `origen=test` [U02], recuadro de filtros activos [P04], índice «En esta guía» [A05] y referencia ARIA de la vista de guía [A06]) y sus pruebas están en [`registro-cambios-v3.md`](registro-cambios-v3.md).
