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
- **Revisión adicional en el cierre de v3.0:** ver el apartado 6, «A06».

### A07 · Faltan alternativas como vídeos con subtítulos

- **Comentario de origen:** tabla 8, A07 («incorporar recursos explicativos alternativos, como vídeos con subtítulos, manteniendo la información en texto»; guías de Aprender y Limpieza).
- **Estado en la primera entrega de v3.0:** no implementado (sin vídeos reales). **Completado en el cierre de v3.0:** ver el apartado 6, «A07».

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

**Advertencia de la primera entrega (ya resuelta):** en Limpieza, la casilla de una situación no elegida contenía una ✓ transparente que la auditoría marcaba con contraste 1:1. WAVE la detectó en v2.0 (W01) y se ha corregido en el cierre (apartado 6).

## 4. Pendiente

Ver la lista actualizada al final de este documento (apartado 8).

## 5. Cierre de v3.0: alcance y punto de partida

- **Rama:** `feature/v3-cierre`, creada desde `main` (`0ffd7aa`, que ya incluye la v3.0 del PR #4).
- **Fecha de las comprobaciones:** 19/11/2026.
- **Evidencias de partida:** el equipo aportó resultados de **WAVE** (incidencias W01–W06) y mediciones de **Colour Contrast Analyser (CCA)**, ambos **de la v2.0**. En la sesión no se recibieron las capturas, solo la descripción de cada incidencia y los valores de CCA. Se han usado como origen de los cambios; **no son resultados de la v3.0**.
- **Correspondencia con requisitos V:** la memoria todavía no tiene requisitos V. Las incidencias **W01–W06 no tienen equivalencia** con un V01, V02…; se conservan con su identificador W y la numeración V la decidirá el equipo.
- **U08:** la plantilla de la memoria que se revisó solo tenía U01–U03. U08 se usa con el texto dado en el encargo («aclarar la finalización de una píldora o cuestionario mediante un mensaje o ventana clara»). Conviene añadirlo a la tabla 7.

## 6. Cambios del cierre

### W01 · Limpieza: cinco incidencias de contraste 1:1

- **Problema en v2.0 (WAVE):** cinco avisos de contraste 1:1 en las marcas ✓ de los filtros de situación no seleccionados: era texto con `color: transparent`. No afectaba al texto visible de los filtros.
- **Estado al revisar v3.0:** seguía igual. La auditoría propia también lo detectaba y en la primera entrega se había documentado como advertencia.
- **Cambio:**
  - El `<span class="filtro-limpieza__marca" aria-hidden="true">` ya no contiene «✓»: sin seleccionar es un recuadro vacío (solo borde `currentColor`).
  - La ✓ se genera con `::after` únicamente cuando el botón tiene `aria-pressed="true"`.
  - Se conservan el botón nativo, `aria-pressed`, el borde del control y el foco común.
- **Archivos:** `limpieza.html` (seis botones) y `assets/css/limpieza.css`.
- **Comprobación:**
  - En el navegador: con «Todos», `::after` vale «✓» solo en «Todos» y `none` en los otros cinco. Al pulsar «Quiero saber qué datos conserva un servicio», «✓» aparece solo en ese filtro.
  - Auditoría de contraste: 0 avisos en Limpieza en los temas claro, oscuro y según el dispositivo (antes, 5).
  - Teclado: Tab y Espacio cambian el filtro.
  - Capturas `27`, `28` y `31` (foco).
- **Pendiente:** confirmar con WAVE en v3.0.

### W02 · Aprender/Preferencias: «Broken ARIA reference»

- **Problema en v2.0 (WAVE):** el contenedor vacío de la guía tenía `aria-labelledby="titulo-guia"` cuando ese título no existía.
- **Estado al revisar v3.0:** **ya estaba corregido** en la primera entrega (A06): la referencia se añade al mostrar la guía y se quita al volver al listado. El panel de Preferencias usa `aria-labelledby="boton-preferencias"`, y ese botón existe en todas las páginas.
- **Cambio:** ninguno nuevo.
- **Comprobación (script en el navegador):** 0 referencias `aria-labelledby`, `aria-describedby` o `aria-controls` rotas en:
  - el listado de Aprender, con Preferencias cerrado y abierto;
  - una guía abierta, con Preferencias cerrado y abierto;
  - el regreso al listado;
  - Inicio, Test, Huella, Limpieza (listado y detalle) y una guía con `origen=test`, cada una con Preferencias cerrado y abierto.
- **Pendiente:** confirmar con WAVE en v3.0.

### W03 · Enlaces redundantes

- **Problema en v2.0 (WAVE):** avisos de enlaces redundantes (enlaces contiguos al mismo destino).
- **Estado al revisar v3.0:** no hay iconos y textos en enlaces separados: cada icono va dentro de su enlace. Un script listó los pares de enlaces contiguos con el mismo destino:

| Caso | Decisión | Motivo |
|---|---|---|
| Logotipo «Ctrl+Me» + «Inicio» del menú (todas las páginas) | Se conservan | El logotipo como enlace a Inicio es una convención conocida. «Inicio» forma parte del menú, con `aria-current` y el mismo orden en todas las páginas. Quitar uno rompería la consistencia. |
| Inicio: «Empezar / Continuar / Ver mis resultados del test» + «Ir a Test» | Se conservan | El primero es la acción recomendada (U01) y el segundo pertenece al catálogo de módulos. Tienen funciones y textos distintos. |
| Guía de Aprender: «Aprender» del menú + «Volver a las guías» | Se conservan | «Volver a las guías» conserva la búsqueda y el filtro, y cambia el comportamiento del historial. Además está arriba y abajo de una guía larga. |
| Detalle de Limpieza: «Volver a las recomendaciones» arriba y abajo | Se conservan | Utilidad real en contenidos largos, sobre todo en móvil. |
| Resultados del Test: varios consejos que abren la misma guía | Se conservan | Cada tarjeta de consejo es independiente y su enlace lleva a la guía relacionada con ese consejo. |
| **Huella: enlaces genéricos «Aprender» y «Limpieza» en la nota final**, que repetían el menú | **Cambiados** | Ahora enlazan a la guía «Controla quién ve tus publicaciones» y a la recomendación «Comprueba quién puede ver tus publicaciones», que corresponden al consejo de esa nota. Más útiles y ya no repiten el destino del menú. |

- **Archivos:** `huella.html`.
- **Comprobación:** script en el navegador. Los enlaces de la nota apuntan a `aprender.html?guia=visibilidad` y `limpieza.html?guia=privacidad`, que existen.
- **Pendiente:** WAVE seguirá mostrando como **alertas** (no errores) los casos que se conservan; justificarlos en la memoria con esta tabla.

### W04 · Huella: «Possible heading» en «2 elementos registrados»

- **Función real:** total del resumen de la huella (`<p id="huella-total" class="huella__total">`), no el título de una sección. La sección ya tiene su encabezado «Resumen de mi huella» (`h2`).
- **Estado al revisar v3.0:** en v2.0 tenía `role="status" aria-live="polite"` y se anunciaba a la vez que el mensaje de cada acción. En la primera entrega de v3.0 se quitó la región viva: los cambios se anuncian una sola vez por `#huella-mensaje` y el recuento del listado por `#huella-estado`.
- **Cambio:** ninguno nuevo. Se mantiene como párrafo, sin convertirlo en encabezado.
- **Comprobación:** estructura de encabezados de Huella correcta (`h1` > `h2` > `h3`, sin saltos).
- **Pendiente:** WAVE puede seguir mostrando la **alerta** por el tamaño y la negrita. Es una advertencia justificada.

### W05 · Aprender: «Long alternative text»

- **Problema en v2.0 (WAVE):** textos alternativos largos.
- **Estado al revisar v3.0:** tres `alt` en español (103–109 caracteres) y uno en inglés (107) superaban los 100 caracteres. El pie visible (`figcaption`) ya contenía la descripción detallada.
- **Cambio:** los diez `alt` (5 en español y 5 en inglés) se reducen a la finalidad de la imagen (45–65 caracteres). La explicación extensa sigue en el pie visible y no se repite íntegra en el `alt`.

| Guía | `alt` nuevo (es) |
|---|---|
| Visibilidad | «Publicación ficticia con la audiencia en «Amigos»» |
| Cuentas | «Inicio de sesión ficticio en dos pasos: contraseña y código» |
| IA | «Dos mensajes ficticios a una IA: con datos personales y sin ellos» |
| Suplantación | «SMS ficticio de suplantación con cuatro señales marcadas» |
| Contenido sin permiso | «Esquema de tres pasos ante una foto publicada sin permiso» |

- **Archivos:** `assets/js/aprender.js`.
- **Comprobación:** 0 imágenes sin `alt` y ningún `alt` vacío en las 5 guías × 2 idiomas.
- **Pendiente:** confirmar con WAVE.

### W06 · Elemento `noscript`

- **Estado al revisar v3.0:** Test, Aprender y Limpieza tienen `<noscript>` con una explicación útil (qué no funciona sin JavaScript y que la navegación común sigue disponible; en el Test, además, un enlace a las guías). Huella no lo tenía, aunque sin JavaScript no puede guardar ni mostrar registros.
- **Cambio:** se añade un `<noscript>` a Huella: «Activa JavaScript para usar Huella…».
- **Archivos:** `huella.html`.
- **Decisión:** no se elimina ningún `noscript`. Es una **alerta informativa** de WAVE, no un error.

### Contraste: mediciones de CCA (v2.0) y cálculo actual

**Mediciones aportadas por el equipo (CCA, sobre v2.0).** No las ha repetido la IA.

| Elemento (v2.0) | CCA aportado |
|---|---|
| Aprender, botón Buscar | 9,6:1 |
| Test, texto secundario | **4,2:1** (insuficiente para texto normal) |
| Inicio, etiqueta «Disponible» | 6,5:1 |
| Limpieza, etiqueta de filtro | 12,3:1 |
| Aprender, subtítulo claro | 5,1:1 |
| Aprender, texto oscuro | 16,3:1 |

**Cálculo actual (v3.0, estilos efectivos en el navegador, fórmula WCAG 2.x).** Textos secundarios del Test (`#test-guardado`, `.test__nota`, `.introduccion`):

| Tema | Color / fondo | Relación |
|---|---|---|
| Claro | `#475569` / `#F8FAFC` | 7,24:1 |
| Oscuro | `#CBD5E1` / `#0F172A` | 12,02:1 |
| Según el dispositivo (oscuro) | `#CBD5E1` / `#0F172A` | 12,02:1 |

- **Discrepancia sin resolver:** en la v2.0 esos textos usaban el mismo `--color-texto-secundario` (`#475569` en claro), que da 7,24:1 sobre `#F8FAFC` y 7,58:1 sobre blanco. No se ha encontrado en el código de v2.0 ni de v3.0 ningún texto del Test que dé 4,2:1. El valor más bajo calculado en la v2.0 era la cifra del resultado (`#111827` sobre el color `hsl(0 90% 55%)` de una puntuación 0) con 4,33:1, pero es texto grande de 3rem (mínimo 3:1) y en la v3.0 ya no existe (A04). **Sin la captura de CCA no se puede saber qué elemento ni qué píxeles se midieron.** Hay que volver a medir en la v3.0 con CCA, introduciendo también los valores hexadecimales indicados.
- **Las demás mediciones de CCA** son coherentes con el código: por ejemplo, «Disponible» `#166534`/`#DCFCE7` = 6,49:1 calculado frente a 6,5:1 de CCA.
- **Comprobación general (auditoría propia, no CCA):** texto, límites de campos y contorno de foco en Inicio, Test (bienvenida, pregunta, revisión y resultados), Huella, Limpieza (listado y detalle) y Aprender (listado, sin resultados y guías, también con la guía leída). Resultado: **0 fallos** en los temas claro, oscuro y según el dispositivo (oscuro). Criterios: 4,5:1 texto normal, 3:1 texto grande y 3:1 límites y foco.

### A06 · Tecnologías de apoyo (revisión del cierre)

- **Ya estaba bien en v3.0 (comprobado de nuevo):**
  - Un `h1` por vista y sin saltos de nivel.
  - Todos los campos con `label` y todos los botones y enlaces con nombre.
  - `aria-pressed` en los filtros de Aprender, Huella y Limpieza, `aria-current="step"` en el mapa del Test y `aria-expanded` en Preferencias.
  - Foco al cambiar de pregunta (enunciado), al abrir una guía (título), al volver (enlace de origen), al editar o eliminar en Huella, y al cerrar Preferencias con Escape (botón).
- **Corregido en el cierre:**
  - **Test:** el aviso «Tus respuestas se guardan solo en este navegador» (`role="status"`) se reescribía con cada respuesta y podía volver a anunciarse. Ahora solo cambia si su texto cambia (`assets/js/test.js`, `nota()`).
  - **Aprender (U08):** el botón «Marcar como leída» cambia su texto (no se combina con `aria-pressed`, para no contradecir la etiqueta). El anuncio va a una única región `role="status"`, oculta visualmente.
  - **Test (U08):** el mensaje de finalización recibe el foco al llegar a los resultados, sin otra región viva.
- **Comprobación (script en el navegador):** en 7 pantallas no hay controles invisibles en el orden de tabulación. Los controles que están dentro de contenedores con `hidden` (listado o guía no visibles, Preferencias cerrado) no se pueden enfocar. Teclado real: Tab hasta «Marcar como leída» (contorno `#5B21B6` visible), Enter → «Marcar como no leída» y estado visible.
- **Prueba con lector de pantalla: PENDIENTE.** No se ha tenido acceso a NVDA, VoiceOver ni TalkBack. Revisar atributos ARIA no equivale a esa prueba. Recorrido propuesto (unos 10 minutos con NVDA y Firefox o Chrome):
  1. Inicio: Tab hasta «Empezar el test». Comprobar que se lee el bloque «Recomendado para empezar».
  2. Test: responder una pregunta. Comprobar que se anuncian el enunciado (`legend`), las opciones y el error si se pulsa «Siguiente» sin responder. En «Ir a una pregunta», comprobar «Pregunta 5, Redes sociales: sin responder» y «pregunta actual».
  3. Completar el Test. Al llegar a los resultados debe leerse «Has completado el test…».
  4. Abrir una guía desde un consejo. Comprobar que se lee el título. Volver con «Volver a mis resultados del test»: el foco debe estar en el consejo.
  5. Aprender: buscar «datos» y filtrar «Inteligencia artificial». Debe anunciarse «1 guía encontrada…» y los filtros deben leerse como «pulsado».
  6. En la guía, «Marcar como leída»: debe anunciarse «Has completado esta guía» una sola vez.
  7. Huella: añadir, editar y eliminar un elemento. Comprobar los mensajes, el diálogo de confirmación y dónde queda el foco.
  8. Limpieza: elegir dos situaciones (deben leerse como «pulsado») y abrir una recomendación. Usar «En esta guía» y «De un vistazo».
  9. Preferencias: abrir, cambiar el tema y cerrar con Escape. El foco debe volver al botón.

### A07 · Recursos explicativos alternativos

- **Requisito:** tabla 8, A07. Los vídeos son un ejemplo, no el único formato admisible.
- **Lo que ya existía en v2.0 y se conserva (no es mejora de v3.0):**
  - Aprender: una ilustración SVG ficticia por guía (en español e inglés) con `alt` y pie descriptivo, y el glosario «Palabras clave».
  - Limpieza: un ejemplo ficticio con esquema de tres tarjetas en «Ejemplo».
- **Nuevo en el cierre de v3.0:** **no se han añadido vídeos ni reproductores**.
  - **Aprender: bloque «De un vistazo» / «At a glance»** en las 5 guías.
    - Tres pasos numerados en tarjetas con flechas, situados antes de «Por qué es importante» y enlazados desde el índice «En esta guía».
    - Cada paso resume lo esencial de los pasos de la guía con sus propias recomendaciones; no se añaden afirmaciones nuevas. Por ejemplo, en «Protege tus cuentas»: «Contraseñas distintas · Una para cada cuenta, empezando por el correo», «Segundo paso · Activa la verificación en dos pasos» y «Códigos · No los compartas con nadie».
    - Pie: «Resumen de la guía en tres pasos. El detalle completo está en «Qué puedes hacer»».
    - En español e inglés.
  - **Limpieza: bloque «De un vistazo: dónde haces cada paso»** en las 5 recomendaciones.
    - Agrupa los pasos ya existentes en tres fases (por ejemplo, en «Revisa las cuentas que ya no utilizas»: «Infórmate · Pasos 1, 2 y 3», «Actúa en el servicio · Paso 4» y «Comprueba · Paso 5»).
    - Cada fase enlaza a su primer paso detallado (que recibe el foco) e indica con icono **y texto** si ocurre «En el servicio, fuera de Ctrl+Me» o «Por tu cuenta, antes de actuar».
    - Pie: «Ctrl+Me no realiza ninguno de ellos: tú decides y actúas en cada servicio».
- **Cómo complementa el texto:** da una visión rápida antes de leer los pasos completos (apoyo a la atención y a la memoria) y, en Limpieza, hace visible dónde se realiza cada acción. Es **texto HTML**, no imagen, así que no necesita alternativa aparte. Funciona con lectores de pantalla como lista ordenada, no depende del color (números, flechas y etiquetas) y usa las variables de los dos temas.
- **Archivos:** `assets/js/aprender.js` (datos `vistazo` en `GUIAS` y `GUIAS_EN`, y su presentación), `assets/js/limpieza.js` (datos `fases` y `vistazoHTML`), `assets/css/comun.css` (componente `.vistazo`).
- **Comprobación:**
  - Contenido de las 5 guías y 5 recomendaciones revisado en el navegador.
  - Enlaces de fase → foco en el paso (`#paso-4`) sin cambiar la dirección.
  - 144 combinaciones (320/375/768/1280 px × 3 tamaños de texto, con inglés en Inicio y Aprender) sin desbordamientos.
  - Contraste: 0 fallos en los tres temas.
  - Capturas `24` y `26` (web y móvil).
- **Límites:** las fases de Limpieza son una agrupación hecha en el prototipo. Revisar que el grupo esté de acuerdo con ellas, sobre todo en qué pasos se marcan como «en el servicio».

### U08 · Finalización clara de una píldora o cuestionario

- **Requisito (encargo del cierre):** aclarar la finalización de una píldora o cuestionario mediante un mensaje o ventana clara.
- **Antes (v3.0):** las guías no tenían cierre y el Test pasaba directamente a «Tu resultado».
- **Aprender:**
  - Al final de cada guía hay un botón «Marcar como leída» / «Mark as read».
  - Al pulsarlo aparece «Has completado esta guía» / «You have completed this guide» (con icono y borde) y el botón pasa a «Marcar como no leída».
  - En la cabecera de la guía aparece «Estado: leída» y en la tarjeta del listado «✓ Leída».
  - El cambio se anuncia en una única región `role="status"`.
  - **No se marca al abrir la guía.**
  - Se guarda en `localStorage` con una clave nueva y propia (`ctrlme-aprender-leidas`, lista de identificadores validados), sin tocar las del Test, Huella ni las preferencias. Si no se puede guardar, se recuerda mientras la página está abierta y se avisa.
- **Test:**
  - Al mostrar los resultados, aviso «Has completado el test · Has respondido las 10 preguntas…».
  - Recibe el foco en lugar del título y así se anuncia una vez.
  - `resultados()` comprueba que estén las 10 respuestas: si falta alguna, muestra la revisión y no el éxito.
  - Se conservan la puntuación, la revisión, la edición, el mapa y las respuestas guardadas.
- **Archivos:** `assets/js/aprender.js`, `assets/css/aprender.css`, `assets/js/test.js`, `assets/css/test.css`.
- **Comprobación:**
  - Aprender: antes de pulsar, la clave no existe. Después, `["cuentas"]`, estado visible, anuncio «Has completado esta guía.» y «✓ Leída» en el listado. En inglés: «Mark as unread», «You have completed this guide» y «Status: read». Con teclado: Tab + Enter.
  - Test: revisión completa → «Ver mis resultados» → foco en «Has completado el test». Con datos guardados incompletos marcados como resultados → no aparece el éxito.
  - Regreso guía → Test (U02): el resultado se mantiene y el foco va al consejo de origen.
  - Capturas `22`, `23`, `25`, `29` y `30`.

## 7. Pruebas del cierre (19/11/2026)

| Prueba | Resultado |
|---|---|
| `node --check` de los 6 archivos JS y de `capturas.mjs` | Sin errores |
| Contraste de texto, límites y foco (auditoría propia) en 8 pantallas × claro y oscuro y 7 pantallas con el tema según el dispositivo (oscuro) | 0 fallos (incluidas las casillas de Limpieza, antes 5) |
| Referencias ARIA en 17 estados (con Preferencias abierto y cerrado) | 0 rotas |
| Controles invisibles en el orden de tabulación (7 pantallas) | 0 |
| Desbordamiento, etiquetas recortadas y barra que tape contenido: 320/375/768/1280 px × normal/grande/muy grande, en español (8 pantallas) e inglés (Inicio y Aprender) | 144/144 correctas |
| Regresión funcional: búsqueda y edición de Huella con guardado, mapa del Test, filtros de Aprender y de Limpieza, regreso guía → Test con clics reales, datos guardados | Correcta |
| Teclado real: «Marcar como leída», filtros, Preferencias (en la primera entrega) | Correcto |
| Capturas reales regeneradas (34 web + 34 móvil) | `docs/capturas-v3/` |

## 8. Pendiente (actualizado)

- **Volver a ejecutar WAVE en v3.0:** no está disponible en este entorno. **No hay resultados de WAVE de v3.0.** Pantallas y estados que hay que validar, en los temas claro y oscuro:
  1. Inicio, sin datos y con el Test empezado.
  2. Test: bienvenida, pregunta con mapa, revisión con preguntas pendientes y resultados con «Has completado el test».
  3. Huella con elementos, búsqueda con resultados, búsqueda sin coincidencias y edición en curso.
  4. Limpieza: listado sin situaciones (comprobar que desaparecen los 5 avisos W01), con dos situaciones elegidas y detalle de una recomendación.
  5. Aprender: listado, con filtros activos, sin resultados, guía sin leer, guía leída, guía abierta desde el Test (`?guia=cuentas&origen=test`) y listado en inglés.
  6. Cualquier pantalla con Preferencias abierto (W02).
  Los avisos que deberían quedar, ya justificados: enlaces redundantes conservados (W03), «Possible heading» del total de Huella (W04) y `noscript` (W06).
- **Volver a medir con CCA** en v3.0, en especial el texto secundario del Test (discrepancia con el 4,2:1 de v2.0) y los componentes nuevos («De un vistazo», «Has completado…»).
- **Prueba con lector de pantalla** (recorrido propuesto en A06) y pruebas con personas.
- **U03 y U08:** completar o añadir sus filas en la tabla 7. **W01–W06:** asignar, si procede, los identificadores V del apartado 9.
- Traducción al inglés de Test, Huella y Limpieza: no hecha (la interfaz lo indica). Los textos en inglés nuevos son de la IA y deben revisarse.
- Huella: exportación voluntaria, no implementada.
