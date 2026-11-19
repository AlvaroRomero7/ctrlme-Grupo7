# Registro técnico de cambios v2.0 → v3.0

Registro técnico para que el equipo pueda redactar los apartados 9 y 10 de la memoria. Describe el trabajo hecho en el código y las pruebas ejecutadas de verdad. No es texto de la memoria ni sustituye a WAVE ni a pruebas con personas.

- **Punto de partida (v2.0):** etiqueta git `v2.0` (commit `59a4230`: estado de `main` al empezar esta sesión, con el PR #3 del Test incluido). También se entrega `ctrlme-v2.0.zip` para comparar.
- **Versión nueva:** rama `feature/v3`.
- **Requisitos:** se usan los identificadores U01–U03 (tabla 7) y A01–A07 (tabla 8) de la plantilla de la memoria de la práctica 2 con su significado original. Las mejoras sin identificador en la memoria llevan un código provisional **P01, P02…** con su origen. La memoria todavía no tiene requisitos V (validadores), así que no se ha creado ninguno.
- **Fecha de las pruebas:** 19/11/2026, en local (`python -m http.server`), con el navegador integrado de Claude Code (Chromium) y Google Chrome sin interfaz.

## 1. Estado de los módulos al empezar

| Módulo | Estado en v2.0 (comprobado en el código) |
|---|---|
| Test | **Implementado** (`test.js`, PR #3): 10 preguntas, puntuación 0/1/2 con opción «no se aplica» en las preguntas 4–7, validación, progreso, revisión, edición, guardado en `localStorage` (`ctrlme.test-habitos.v1`) y consejos con enlace a Aprender. Se conservan las preguntas, la puntuación y la clave. |
| Huella | Implementado: crear, editar, cancelar, eliminar y filtrar por categoría (`ctrlme_huella_v1`). Sin búsqueda. |
| Limpieza | Implementado: búsqueda, situaciones combinables, detalle con pasos, ejemplo y enlaces oficiales. |
| Aprender | Implementado: búsqueda, filtros, 5 guías con ilustraciones y glosario, español e inglés y preferencias. |
| Idiomas | El inglés solo cubre Inicio y Aprender. Test, Huella y Limpieza solo están en español. |

## 2. Cambios por requisito

### U01 · Inicio recargado / no saber por dónde empezar

- **Comentario de origen:** tabla 7, U01.
- **Antes (v2.0):** cuatro tarjetas con botón principal morado cada una (ninguna acción destacada), texto de presentación con dos avisos y frases repetidas («puedes abrir los módulos en el orden…»). La tarjeta de Huella decía «Permitirá…» aunque el módulo ya funcionaba.
- **Cambio:**
  - Bloque «Recomendado para empezar · Haz el test de hábitos digitales», con un único botón principal.
  - El texto del botón se adapta a lo guardado en este navegador: «Empezar el test», «Continuar el test» o «Ver mis resultados del test» (`inicio.js` solo lee la clave del Test).
  - Debajo, «O elige cualquier módulo» con las cuatro tarjetas y botón secundario, de modo que se puede entrar en cualquier módulo.
  - Presentación reducida a una frase y un solo aviso: «Herramienta educativa, sin registro» y «Lo que escribes se guarda solo en este navegador».
  - Estado real de cada módulo con icono y texto «Disponible». En inglés se añade «Only available in Spanish» en Test, Huella y Limpieza.
- **Archivos y pantallas:** `index.html`, `assets/js/inicio.js` (nuevo), `assets/js/comun.js` (textos en inglés de Inicio), `assets/css/comun.css` (apartado 9). Pantalla Inicio, web y móvil.
- **Justificación:** facilidad de aprendizaje (predicción): una acción destacada indica por dónde empezar y la jerarquía visual se simplifica. Se mantiene la iniciativa del usuario (flexibilidad).
- **Prueba y resultado:** comprobado en el navegador que el botón cambia según el estado guardado del Test (sin datos, a medias y con resultados). Sin desbordamiento a 320, 375, 768 y 1280 px. Capturas `01`, `02`, `16` y `21`.
- **Límites:** no se ha probado con personas si la nueva distribución resuelve la duda de por dónde empezar.

### U02 · Volver al lugar de origen desde una guía

- **Comentario de origen:** tabla 7, U02 («al volver de una píldora abierta desde test se vuelve a Aprender en vez de al test»).
- **Antes:** los consejos del Test enlazaban a `aprender.html?guia=…` y la guía solo ofrecía «Volver a las guías» (al listado de Aprender).
- **Cambio:**
  - El Test enlaza a `aprender.html?guia=<id>&origen=test`.
  - Aprender solo admite orígenes de una lista cerrada (`ORIGENES = { test: … }`). Cualquier otro valor de `origen`, como una URL externa, se ignora y se muestra el regreso habitual.
  - Con `origen=test`, la guía muestra «Volver a mis resultados del test» (arriba y abajo), además de «Ver todas las guías».
  - Si se llegó desde el Test, se vuelve con el historial (conserva el estado y la posición). Si no, se abre `test.html#consejo-<guía>`.
  - Al volver, el Test lleva el foco al consejo desde el que se abrió la guía o, si esa guía ya no está entre los consejos, al título «Tu resultado».
  - Desde el listado de Aprender se mantiene «Volver a las guías», conservando búsqueda y filtro.
  - Con un enlace directo sin origen, el destino es el listado de Aprender.
- **Archivos:** `assets/js/test.js`, `assets/js/aprender.js`, `assets/css/aprender.css`. Pantallas: resultados del Test y detalle de guía.
- **Justificación:** facilidad de aprendizaje (consistencia y predicción): la etiqueta indica el destino y el regreso lleva al punto de partida real. Robustez: no se pierde el resultado.
- **Prueba y resultado (clics reales en el navegador):**
  - Resultados → «Ver la guía de protección de cuentas» → «Volver a mis resultados del test»: vuelve a `test.html` con el resultado intacto.
  - Con «Ver cómo reconocer mensajes falsos», el foco vuelve a ese enlace.
  - Entrada directa a `?guia=ia&origen=test` → abre `test.html` con el resultado y el foco en «Tu resultado».
  - `?origen=https://ejemplo.example` → se ignora y solo se ofrece «Volver a las guías».
  - Atrás y Adelante del navegador: listado ↔ guía con foco en el título y en el enlace de origen.
- **Límites:** solo el Test abre guías concretas. Si en el futuro lo hacen otros módulos, hay que añadirlos a `ORIGENES`.

### U03 · El cuestionario puede resultar lineal

- **Comentario de origen:** tabla 7, U03. El texto del requisito está cortado en la plantilla («…sin perder las respuestas ya rea») y le falta el «Elemento de interacción». **Duda:** se ha interpretado como «saltar a una pregunta sin perder las respuestas ya realizadas»; conviene completarlo en la memoria.
- **Antes (comprobado):** solo se podía avanzar o retroceder de una en una. La revisión ya permitía «Modificar respuesta N», pero solo al llegar al final. En la revisión, «Ver mis resultados» no hacía nada si faltaban respuestas.
- **Cambio:**
  - En cada pregunta, bloque «Ir a una pregunta» con 10 botones numerados. Las respondidas llevan ✓ y la actual tiene un borde más grueso, subrayado y `aria-current="step"`. Cada botón tiene un nombre accesible: «Pregunta 4, Privacidad: sin responder».
  - Botón «Revisar todas mis respuestas» disponible en cualquier momento.
  - En la revisión, aviso «Te faltan N preguntas por responder» con botones «Responder la pregunta N».
  - Si se pide el resultado sin terminar, aparece el mensaje «Todavía no puedes ver el resultado: faltan las preguntas …» y el foco va al aviso.
  - La validación de «Siguiente», las preguntas, la puntuación y la clave de guardado no cambian.
- **Archivos:** `assets/js/test.js`, `assets/css/test.css`. Pantallas: pregunta y revisión.
- **Justificación:** flexibilidad (iniciativa del diálogo y multihilo). Robustez (prevención y recuperación de errores, capacidad de observación).
- **Prueba y resultado:**
  - Saltar de la 1 a la 6 conserva la respuesta 1.
  - Al responder, el mapa marca ✓ sin cambiar de pantalla.
  - Revisión con 8 pendientes → aviso con 8 botones; «Ver mis resultados» → mensaje y foco en el aviso.
  - Con teclado: Enter en «7» → pregunta 7 con el foco en el enunciado; Espacio elige una opción.

### A01 · Etiquetas verdes «Disponible» con poco contraste

- **Comentario de origen:** tabla 8, A01.
- **Contraste medido en v2.0** (antes de cambiar nada): `#166534` sobre `#DCFCE7` = **6,49:1** en el tema claro; sin fallos en el oscuro (cálculo WCAG 2.x con `docs/pruebas/auditoria-contraste.js`). **No se reproduce el fallo** de contraste mínimo AA en las combinaciones medidas; puede que el comentario se refiera a su aspecto (verde claro, letra pequeña) o a otra pantalla.
- **Cambio:** se sustituye la etiqueta verde por el texto «Disponible» en el color de texto principal, en negrita y con un icono de verificación (`.estado-modulo`), que no depende del color. Está en `index.html` y `assets/css/comun.css`.
- **Prueba:** auditoría de contraste de Inicio en los temas claro, oscuro y según el dispositivo (oscuro): 0 fallos.

### A02 · Textos secundarios grises con poco contraste

- **Comentario de origen:** tabla 8, A02 («textos informativos del Test y otras pantallas»).
- **Medido en v2.0:**
  - Temas claro y oscuro: los textos secundarios del Test cumplían (por ejemplo, `#475569` sobre `#FFFFFF` = 7,58:1).
  - **Fallo real en Huella con el tema «Según el dispositivo» y el sistema en oscuro:** `#475569` sobre `#0F172A` = **2,36:1** en la introducción y el consejo final, y texto `#F1F5F9` sobre tarjetas `#FFFFFF` = **1,10:1** (títulos, etiquetas del formulario, elementos). Huella usaba colores fijos y un bloque oscuro propio que solo cubría el tema «Oscuro».
- **Cambio:** `assets/css/huella.css` reescrito con las variables de `comun.css` (sin colores fijos ni bloque oscuro propio).
- **Prueba:** auditoría de Huella en claro, oscuro y según el dispositivo (oscuro): 0 fallos de texto. Capturas `11`, `12`, `13` y `17`.

### A03 · No todos los elementos son accesibles con teclado / foco visible

- **Comentario de origen:** tabla 8, A03.
- **Medido en v2.0:** todos los controles son nativos (`button`, `a`, `input`) y alcanzables con Tab. **Fallo real:** en Huella con el tema oscuro, el contorno de foco era `#5B21B6` fijo: **1,63:1** sobre las tarjetas y **1,99:1** sobre el fondo (mínimo 3:1).
- **Cambio:**
  - Huella usa el foco común (`--color-principal`, que en oscuro es `#C4B5FD`).
  - Nuevos controles nativos: mapa del Test, buscador de Huella, «Quitar búsqueda y filtros» e índice «En esta guía» (este salta a la sección y le da el foco sin añadir entradas al historial).
  - Los botones «Editar» y «Eliminar» de Huella tienen nombre accesible con el elemento («Editar «Perfil…»»).
- **Prueba:**
  - Auditoría de foco (se copian las reglas `:focus-visible` y se mide el contorno de cada control): 0 fallos en todas las páginas y temas.
  - Teclado real: panel de preferencias (Enter abre, Tab entra, Escape cierra y devuelve el foco al botón) y mapa del Test. Sin trampas de foco en los recorridos probados.
- **Límites:** no se ha recorrido con teclado cada estado de cada módulo; Huella se probó con eventos programados.

### A04 · Paleta morados/amarillos/otros sin criterio claro; no depender solo del color

- **Comentario de origen:** tabla 8, A04.
- **Antes:**
  - El resultado del Test se coloreaba con un matiz continuo rojo→amarillo→verde (`hsl`) distinto del resto de la interfaz.
  - Las prioridades usaban rojo `#B91C1C`, amarillo intenso `#FDE047` y verde con texto blanco.
  - Huella tenía su propio morado y blanco fijos.
- **Cambio:**
  - El resultado y las prioridades usan los mismos tres colores semánticos de toda la interfaz (error, aviso y confirmación, en su versión suave con borde), válidos en los dos temas.
  - La prioridad se indica además con texto y con ●●● / ●●○ / ●○○.
  - El resultado conserva la cifra y la etiqueta textual.
  - Huella usa la paleta común (botón principal compartido).
- **Archivos:** `assets/js/test.js`, `assets/css/test.css`, `assets/css/huella.css`.
- **Prueba:** auditoría de los resultados del Test en los tres temas: 0 fallos. Capturas `06` y `18`.

### A05 · Faltan ayudas para personas con discapacidad sensorial o cognitiva

- **Comentario de origen:** tabla 8, A05 (instrucciones del Test y contenidos de las guías).
- **Cambio:**
  - **Test:** bloque «Cómo funciona» antes de empezar, que explica que las 10 preguntas son obligatorias, que en las preguntas 4–7 hay opción «no me pasa», que se puede saltar entre preguntas y que habrá revisión.
  - **Guías de Aprender y Limpieza:** índice «En esta guía» con enlaces a cada sección.
  - **Limpieza:** «Resumen» como lista de definiciones (Tipo de acción, Qué hacer, Por qué, Cuándo hacerlo) y número de pasos antes de la lista. Más separación entre pasos y elementos de lista.
- **Justificación:** apoyo a la memoria y a la atención (saber qué se pide, cuánto falta y dónde está cada parte).
- **Prueba:** comprobado que el índice salta y da el foco a la sección sin cambiar la dirección. No se ha probado con personas.

### A06 · Funcionamiento con tecnologías de apoyo sin comprobar

- **Comentario de origen:** tabla 8, A06.
- **Cambio:**
  - Nombres accesibles distintos en las acciones repetidas de Huella.
  - Mapa del Test con estado en el nombre y `aria-current`.
  - Avisos de estado sin duplicar: en Huella se quitó `aria-live` del listado completo y del total, y el recuento y los mensajes se anuncian por `role="status"`.
  - En Aprender, la referencia `aria-labelledby` de la vista de guía se añade solo cuando existe el título (antes apuntaba a un id inexistente en el listado).
- **Prueba (script en el navegador, 13 vistas × 2 idiomas):** un `h1` por vista, sin saltos de nivel, sin `id` duplicados, 0 botones o enlaces sin nombre, 0 campos sin etiqueta, 0 SVG no ocultos, 0 imágenes sin `alt` y 0 referencias ARIA rotas.
- **Límites:** **no se ha probado con lectores de pantalla** (NVDA, VoiceOver, TalkBack). Sigue pendiente.

### A07 · Faltan alternativas como vídeos con subtítulos

- **Comentario de origen:** tabla 8, A07.
- **Decisión:** **no implementado.** No hay vídeos ni audios reales del grupo con subtítulos y transcripción. No se han simulado reproductores ni recursos inexistentes. Las guías mantienen texto, ilustraciones SVG con `alt` y pie descriptivo.
- **Pendiente:** si el grupo graba vídeos reales, añadirlos con subtítulos, transcripción, controles nativos, sin reproducción automática e indicando su formato (RF09 de la práctica 1).

### Mejoras sin identificador en la memoria (códigos provisionales)

| ID | Origen | Antes | Cambio | Archivos | Prueba |
|---|---|---|---|---|---|
| **P01** | Encargo de v3 (Huella: buscar y restablecer) | Solo filtro por categoría. Sin recuento. | Búsqueda por nombre y detalles (sin mayúsculas ni tildes) combinable con el filtro. Recuento en `role="status"` («1 elemento encontrado para «excursion»»). Estado sin coincidencias con «Mostrar todos los elementos». «Restablecer búsqueda y filtros». Marca ✓ en el filtro activo. | `huella.html`, `huella.js`, `huella.css` | Búsqueda en detalles sin tilde, en nombre, búsqueda + filtro sin resultados, «Mostrar todos» (foco al título del listado): correcto. |
| **P02** | Encargo de v3 (Huella: borrado y foco) | `confirm` genérico. Tras eliminar, el foco se perdía (botón eliminado). | Confirmación: «¿Eliminar «X» de tu huella? Se borrará de este navegador y no se puede deshacer.» (no hay función Deshacer). Foco tras eliminar → título del siguiente elemento (o anterior, o título del listado). Tras guardar una edición → título del elemento editado. Tras cancelar → elemento que se editaba. Mensajes con el nombre del elemento. Desplazamiento suave solo si no se pide movimiento reducido. | `huella.js` | Editar, guardar, eliminar y cancelar comprobados (foco y mensajes). La clave `ctrlme_huella_v1` no cambia y los registros existentes se cargan. |
| **P03** | Encargo de v3 (Huella: almacenamiento) | Solo «se guardan en este navegador». | Explica que los registros se pierden al borrar los datos del sitio en el navegador (p. ej., «cookies y datos de sitios»), en ventanas privadas o al cambiar de navegador o dispositivo. No se menciona la caché. **No se ha añadido exportación ni importación.** | `huella.html` | Revisión del texto. |
| **P04** | Encargo de v3 (Aprender: filtros visibles) | Los filtros activos solo se veían en los botones. | Recuadro «Filtros activos: tema «…» y búsqueda «…».» junto a los resultados, con «Quitar búsqueda y filtros» (el foco pasa al encabezado «Guías»). Al volver de una guía con criterios activos se anuncia el recuento. En inglés también. | `aprender.html`, `aprender.js`, `comun.css` | Búsqueda «datos» + tema IA → recuadro visible. Abrir guía + Atrás → criterios y recuento conservados. Quitar → recuadro oculto. |
| **P05** | Encargo de v3 (Limpieza: contexto) | La búsqueda y las situaciones se conservaban en el historial, pero no en la dirección (se perdían al recargar o abrir en otra pestaña). | `?q=…&sit=a,b` en la dirección del listado y del detalle. «Volver a las recomendaciones» y Atrás los conservan. | `limpieza.js` | `?q=cuenta&sit=cuentas` → detalle → índice → Atrás: criterios y foco en el enlace de origen. |
| **P06** | Encargo de v3 (Limpieza: contenidos largos en móvil) | Bloque «Tipo de acción / Acción / Motivo / Prioridad» en párrafos seguidos. | «Resumen» en lista de definiciones (dos columnas desde 48em), índice «En esta guía», número de pasos y más separación. **No se ordena por tiempo:** no hay estimaciones justificables y no se mezcla tiempo de lectura con el de una acción externa. | `limpieza.js`, `limpieza.css` | Vista a 375 y 1280 px. Capturas `14` y `15`. |
| **P07** | Auditoría propia (texto ampliado) | Con «Muy grande» (150 %) a 320–768 px, la barra inferior seguía con las medidas del texto normal: etiquetas recortadas y un hueco de 58 px para una barra de 85 px (contenido tapado). El ajuste dependía de `requestAnimationFrame`. | El ajuste de la navegación se ejecuta también de forma síncrona al aplicar el tamaño del texto, al cargar y al cambiar preferencias. | `comun.js` | 84 combinaciones (3 tamaños × 4 anchos × 7 pantallas): 0 desbordamientos, 0 etiquetas recortadas, 0 casos de barra que tape contenido. |
| **P08** | Auditoría propia (texto ampliado) | A 320 px con «Muy grande»: buscador de Huella con 347 px de ancho y «Recomendaciones» (h2 de Limpieza) 3 px más ancho que la pantalla. | Columna de herramientas de Huella con `minmax(0,1fr)`. Los encabezados parten palabras largas (`overflow-wrap`, `hyphens`). | `huella.css`, `comun.css` | Incluido en las 84 combinaciones anteriores. |
| **P09** | Auditoría propia (tema oscuro) | Al cargar con el tema oscuro, enlaces y botones pasaban 0,15 s por los colores claros (transición). En la auditoría aparecían con texto `#0F172A` sobre `#1E293B` (1,22:1). | Las transiciones se activan después de aplicar el tema (clase `.listo`). | `comun.css`, `comun.js`, `test.css` | La auditoría en oscuro ya no lo detecta. |
| **P10** | Coherencia | Pie «Prototipo v2.0». | Pie «Prototipo v3.0» (también en inglés). | 5 HTML, `comun.js` | Revisión visual. |

## 3. Pruebas ejecutadas (19/11/2026)

| Prueba | Herramienta | Resultado |
|---|---|---|
| Contraste de texto, límites de campos y foco: 8 pantallas × temas claro y oscuro, más 6 pantallas con el tema según el dispositivo (oscuro) y las pantallas de pregunta y revisión del Test en los tres temas | `docs/pruebas/auditoria-contraste.js` (cálculo WCAG 2.x en el navegador) | **v2.0:** fallos reales en Huella (texto 1,10:1 y 2,36:1 con tema del dispositivo; foco 1,63–1,99:1 en oscuro). **v3.0:** 0 fallos, salvo la advertencia justificada de abajo. |
| Desbordamiento horizontal, etiquetas de navegación recortadas y barra fija que tape contenido | Script en el navegador (iframes de 320, 375, 768 y 1280 px; texto normal, grande y muy grande) | v3.0: 84/84 combinaciones correctas. |
| Estructura y nombres accesibles (13 vistas × español e inglés) | Script en el navegador | v3.0: sin fallos (ver A06). `lang="en"` solo en Inicio y Aprender con el inglés elegido; el resto mantiene `lang="es"`. |
| Enlaces y recursos | Script (`fetch` de 42 recursos locales) | 0 rotos. Los 6 enlaces externos son los de la v2.0 y no se han vuelto a verificar. |
| Errores de JavaScript | Escucha de `error` en las 26 vistas anteriores. `node --check` de todos los JS | 0 errores. |
| Recorridos funcionales | Navegador integrado (clics y teclado reales en Test, preferencias y U02; eventos programados en Huella, Limpieza y Aprender) | Correctos. Detalle en cada requisito. |
| Conservación de datos | Recarga con datos previos del Test y de Huella | Las claves `ctrlme.test-habitos.v1` y `ctrlme_huella_v1` no cambian y los datos se cargan. |

**Advertencia justificada:** en Limpieza, la casilla de una situación no elegida contiene una ✓ transparente. La auditoría la marca como «texto de contraste 1:1», pero es intencionado: el recuadro de la casilla es visible (borde `currentColor`) y la ✓ se ve al seleccionarla. WAVE podría marcarlo igual; si es así, conviene justificarlo en la memoria.

## 4. Pendiente

- **WAVE:** **no se ha ejecutado** en esta sesión: no se puede instalar la extensión en el navegador integrado y la web de WAVE no llega a `127.0.0.1`. Las instrucciones están en el README. Los resultados (requisitos V01…) los debe obtener el equipo.
- **Validador de contraste externo** (p. ej., Colour Contrast Analyser o WebAIM): pendiente. Las cifras de este registro son cálculos propios con la fórmula de WCAG 2.x, no de un validador externo.
- Pruebas con lectores de pantalla y con personas usuarias.
- A07 (vídeos con subtítulos): sin recursos reales.
- U03: completar el texto y el «Elemento de interacción» en la tabla 7.
- Traducción al inglés de Test, Huella y Limpieza: **no hecha**. La interfaz avisa de que solo están en español.
- Huella: exportación voluntaria, no implementada.
- Los textos en inglés nuevos de Inicio son de la IA y deben revisarse.
