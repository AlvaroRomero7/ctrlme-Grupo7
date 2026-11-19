# Registro de uso de IA — base compartida y módulo Aprender

Este archivo recoge el uso de IA generativa para crear el prototipo v2.0 (base compartida y módulo Aprender). Es un registro técnico; no sustituye a la declaración responsable de IA que pide el enunciado.

## Sesión del 26/10/2026

- **Herramienta:** Claude Code (aplicación de escritorio, pestaña Code) con el modelo Claude Opus 5.5 de Anthropic.
- **Persona que la utilizó:** Álvaro (grupo 7).
- **Finalidad:** crear la estructura común del prototipo de alta fidelidad v2.0 y el módulo Aprender (HTML, CSS, JavaScript e ilustraciones SVG).

### Mensajes enviados en la sesión

1. «Hola q tal, sera un trabajo de IPO»
2. «No tiene nada q ver, es uno nuevo, Esta en github: https://github.com/AlvaroRomero7/ctrlme-Grupo7/settings», seguido del prompt que se reproduce a continuación.
3. «No quiero q me preguntes, haz lo q tu veas y ya» (respuesta a la propuesta de nombre de rama; la IA eligió `feature/base-aprender`).

### Prompt principal (literal)

```text
Implementa en este repositorio la base compartida de Ctrl+Me y mi módulo «Aprender», como parte del prototipo v2.0 de la práctica 2 de Interacción Persona-Ordenador.

Soy Álvaro, del grupo 7. Mis compañeros desarrollarán Test, Huella y Limpieza. Mi alcance es:
A. Dejar preparada la estructura y el diseño común.
B. Implementar completamente Aprender en PC y móvil.

No te limites a proponer un plan: realiza la implementación y compruébala.

1. DOCUMENTOS DE PARTIDA Y REGLAS

Lee los documentos adjuntos:
- MemoriaCtrlMeGrupo7.pdf: memoria de la práctica 1.
- Enunciado de la práctica 2: Usabilidad y Accesibilidad.

La v2.0 debe evolucionar desde la v1.0 y sus requisitos, no ser una aplicación nueva sin relación con el trabajo anterior.

Consulta especialmente:
- Apartado 6: necesidades obtenidas de los participantes.
- Apartado 7: requisitos funcionales y no funcionales.
- Apartado 8: prototipos anteriores y cobertura pendiente.

Si una captura antigua contradice un requisito explícito, implementa el requisito y registra la diferencia como una modificación del prototipo. No afirmes que esa mejora ya existía.

No inventes resultados de entrevistas, pruebas con usuarios, métricas ni aprobaciones del equipo docente.

2. ALCANCE Y TECNOLOGÍA

Usa HTML, CSS y JavaScript sin frameworks, backend ni proceso de compilación. El proyecto debe ejecutarse con un servidor estático local.

- Un mismo proyecto con distribuciones adaptadas a PC y móvil.
- Recursos locales siempre que sea razonable.
- Sin registro, inicio de sesión, perfiles ni servicios de seguimiento.
- Sin datos personales reales.
- No añadir funciones ajenas a los requisitos.
- Inspeccionar primero el repositorio y conservar el trabajo existente.
- No sobrescribir las implementaciones que ya puedan haber hecho los compañeros.

3. BASE GENERAL QUE DEJO PREPARADA PARA TODOS

Organiza los archivos para permitir trabajo separado por módulos. Si el repositorio está vacío, utiliza una estructura equivalente a:

index.html
test.html
huella.html
limpieza.html
aprender.html
assets/css/comun.css
assets/css/aprender.css
assets/js/comun.js
assets/js/aprender.js
assets/img/
README.md
docs/registro-ia.md

Puedes adaptar la estructura a la que exista, sin imponer una reorganización innecesaria.

Deja preparados:
- Inicio con una presentación breve y accesos a los módulos.
- Navegación común en todas las páginas.
- Estilos y componentes reutilizables.
- Estructura adaptable a PC y móvil.
- Páginas base para Test, Huella y Limpieza, únicamente si todavía no existen.

Las páginas pendientes deben decir claramente «Módulo pendiente de desarrollo» y permitir navegar. No añadas botones que aparenten ejecutar funciones inexistentes.

No implementes RF02–RF06: corresponden a los otros módulos.
No marques RF01 como totalmente cubierto por la aplicación mientras los módulos sigan pendientes: la base solo proporciona sus accesos.

No asignes los otros módulos a nombres concretos; los compañeros todavía deben elegirlos.

4. REQUISITOS DE LA MEMORIA QUE DEBES IMPLEMENTAR

Mantén estos identificadores originales:

RF07:
Aprender permite buscar por palabras, filtrar por tema, elegir una píldora y abrir una explicación breve con un ejemplo aplicable.

RF08:
El contenido inicial incluye:
- Visibilidad de la información.
- Protección de cuentas.
- Datos que evitar compartir con IA.
- Suplantación.
- Uso indebido de contenido personal.

RF09:
Las píldoras ofrecen texto e imágenes.
Si se incluye contenido audiovisual, se identifica su formato y se proporciona una alternativa textual.
Para mantener el alcance sencillo, no es necesario añadir vídeo o audio.

RF10:
Aprender se puede consultar sin completar el test.
No bloquear contenidos ni pedir respuestas previas.
No presentar recomendaciones como personalizadas si no existen respuestas que las justifiquen.

Requisitos no funcionales aplicables:
- RNF01: explicar términos de privacidad e IA en lenguaje sencillo cuando aparezcan.
- RNF03: conservar los mismos nombres y significados en PC y móvil, adaptando la distribución.
- RNF04: no depender únicamente del color para interpretar estados o indicadores.
- RNF05: no solicitar contraseñas reales ni presentar ejemplos como información detectada del usuario.
- RNF06: acciones con nombres descriptivos, texto y controles legibles y forma visible de volver al listado.

La necesidad N-E01 justifica facilitar la búsqueda de contenido relevante.
La necesidad N-E05 justifica mejorar lectura y localización de acciones en PC y móvil.

Los comportamientos adicionales que se indican a continuación son decisiones de implementación de v2.0; no los atribuyas como citas literales de la memoria.

5. DISEÑO COMÚN

Mantén la identidad blanca y morada de Ctrl+Me, mejorando su legibilidad.

Paleta:
- Principal: #5B21B6.
- Fondo: #F8FAFC.
- Superficies: #FFFFFF.
- Texto principal: #0F172A.
- Texto secundario: #475569.
- Confirmaciones: #166534.
- Errores: #B91C1C.

Usa estos colores como base, comprobando las combinaciones reales y sus estados.

- Arial con alternativas sans-serif.
- Texto base de 1rem, sin reducir el tamaño predeterminado del navegador.
- Interlineado cómodo, aproximadamente 1,5.
- Títulos con jerarquía clara.
- Bordes redondeados de 8–12 px.
- Sombras discretas.
- Botones principales morados con texto blanco.
- Controles secundarios con límites visibles.
- Sin degradados ni animaciones innecesarias.

Navegación:
Inicio, Test, Huella, Limpieza y Aprender.

Conservar «Limpieza» de manera consistente en esta base. La memoria menciona un posible cambio de nombre, pero no lo apliques unilateralmente.

PC:
Menú lateral y contenido principal a la derecha. Tarjetas en dos columnas cuando el ancho permita una lectura cómoda.

Móvil:
Una columna y navegación inferior con iconos y etiquetas. Si al ampliar texto o reducir el ancho no cabe correctamente, adapta la navegación sin recortar nombres.

La navegación fija no debe ocultar contenido ni elementos con foco.
Distingue la página actual mediante color y otro indicador visible.
Utiliza aria-current="page" en el enlace correspondiente.

6. APRENDER: CONTENIDOS Y RECORRIDOS

Implementa cinco píldoras iniciales, suficientes para cubrir RF08:

1. «Controla quién ve tus publicaciones»
   Tema: Privacidad.

2. «Protege tus cuentas»
   Tema: Cuentas.

3. «Cuida tus datos al usar IA»
   Tema: Inteligencia artificial.

4. «Reconoce una suplantación de identidad»
   Tema: Suplantación y contenido personal.

5. «Qué hacer si usan tus fotos o vídeos sin permiso»
   Tema: Suplantación y contenido personal.

No es obligatorio añadir una sexta píldora sobre eliminación de cuentas: esa función se desarrollará principalmente en Limpieza.

Cada píldora debe incluir:
- Título.
- Categoría.
- Descripción breve.
- Tiempo de lectura identificado como estimado.
- Texto educativo breve, útil y en lenguaje sencillo.
- Pasos o recomendaciones organizadas.
- Al menos un ejemplo aplicable.
- Una imagen o ilustración informativa que ayude a entender ese ejemplo.
- Texto alternativo o explicación equivalente adecuada.

Un icono decorativo en una tarjeta no basta para cubrir el requisito de ejemplos visuales. Puedes crear ilustraciones SVG locales, como una publicación ficticia con su audiencia o un mensaje ficticio con señales de suplantación. No incrustes todo el contenido en imágenes.

Los ejemplos deben ser ficticios y no incluir personas identificables.
No inventes estadísticas, garantías de seguridad ni instrucciones de menús actuales de plataformas que no hayas verificado.
Evita afirmaciones jurídicas categóricas.
Si añades fuentes externas, utiliza referencias verificadas y pertinentes; no inventes enlaces.

LISTADO
- Encabezado «Aprender».
- Introducción «Guías breves para cuidar tu privacidad».
- Tarjetas con categoría, título, descripción, duración estimada y acceso a la guía.
- Enlaces con nombres que permitan distinguir qué guía abren.

BÚSQUEDA
- Etiqueta visible «Buscar contenidos».
- Botón «Buscar».
- Envío con Enter.
- Buscar por título y descripción.
- Ignorar diferencias de mayúsculas y tildes.

FILTROS
- Todos.
- Privacidad.
- Cuentas.
- Inteligencia artificial.
- Suplantación y contenido personal.

Los filtros deben combinarse con la búsqueda.
Usa botones con un estado accesible apropiado, por ejemplo aria-pressed.
La selección debe verse mediante una marca además del color.
Permite restablecer búsqueda y filtros.

RESULTADOS
- Mostrar el número de guías encontradas.
- Comunicar los cambios mediante una región de estado accesible.
- Si no hay resultados, mostrar una explicación y la acción «Mostrar todas las guías».
- Conservar disponibles los controles de búsqueda y filtros.

DETALLE
- Abrir el contenido completo de la píldora en una vista normal, no en un modal.
- Mostrar una acción visible «Volver a las guías».
- Conservar consulta y categoría al volver.
- Gestionar el foco al abrir el contenido y devolverlo al enlace de origen al regresar.
- Hacer coherente el botón Atrás del navegador con el recorrido.
- Permitir acceso a Aprender sin pasar por Test.

7. ACCESIBILIDAD QUE DEBE FUNCIONAR

Implementa accesibilidad en la base y en Aprender:

- Documento en español.
- Estructura semántica y regiones claramente identificadas.
- Un encabezado principal por página o vista.
- Jerarquía lógica de encabezados.
- Enlace «Saltar al contenido».
- Controles HTML nativos siempre que sea posible.
- Botones para acciones y enlaces para navegación.
- Todas las funciones disponibles con teclado.
- Orden de foco lógico y foco visible.
- Sin trampas de teclado.
- Etiquetas visibles y nombres accesibles.
- No usar placeholders como única etiqueta.
- Iconos decorativos ocultos a lectores de pantalla.
- Nombres accesibles coherentes con las etiquetas visibles.
- Información y estados comprensibles sin distinguir colores.
- Contraste mínimo de texto normal de 4,5:1 y de texto grande de 3:1.
- Contraste suficiente en límites y estados necesarios para identificar controles.
- Objetivo de áreas táctiles de al menos 44 × 44 px y separación cómoda.
- Ampliación de texto al 200 % sin pérdida de contenido o funcionalidad.
- Adaptación a 320 px de ancho sin desplazamiento horizontal innecesario.
- Mensajes claros y acciones previsibles.
- Sin reproducción automática, límites de tiempo ni destellos.
- Respetar prefers-reduced-motion si se incorporan transiciones.

No añadas un botón genérico de «accesibilidad» como sustituto de estas medidas.
No afirmes accesibilidad universal ni conformidad completa con WCAG sin evaluación suficiente.

8. DOCUMENTACIÓN TÉCNICA Y LÍMITES

Deja un README con:
- Cómo ejecutar el proyecto.
- Qué incluye la base compartida preparada por Álvaro.
- Qué incluye Aprender.
- Qué archivos corresponden a los módulos pendientes.
- Cómo reutilizar colores y componentes.
- Qué archivos compartidos requieren coordinación entre compañeros.
- Cómo abrir las pantallas para comprobarlas con WAVE y un validador de contraste.

Incluye un registro técnico breve que relacione:
RF07, RF08, RF09, RF10 y los RNF aplicables
→ elementos implementados
→ comprobaciones realizadas o pendientes.

No presentes este registro como memoria académica ni como una evaluación realizada por el alumno.

Guarda literalmente este prompt en docs/registro-ia.md y registra las herramientas realmente utilizadas. No inventes historial de instrucciones o herramientas.

No redactes la memoria de la práctica 2, las conclusiones personales ni las evaluaciones de otros grupos: el enunciado limita la IA a la creación de los prototipos.

No incorpores entrevistas, audios, consentimientos ni respuestas de participantes.

9. VERIFICACIÓN Y ENTREGA

Comprueba con las herramientas disponibles:
- Accesos de la navegación.
- Acceso directo a Aprender sin realizar Test.
- Búsqueda con y sin tildes.
- Combinación de búsqueda y filtros.
- Estado sin resultados.
- Restablecimiento.
- Apertura de las cinco píldoras.
- Presencia de texto y ejemplos visuales en todas ellas.
- Regreso conservando búsqueda, filtro y foco.
- Comportamiento del botón Atrás.
- Uso completo por teclado.
- Presentación en PC y móvil.
- Ampliación, desbordamientos y contenido oculto por navegación fija.
- Contrastes de los colores utilizados.
- Errores de JavaScript, recursos y enlaces rotos.

Realiza comprobaciones proporcionadas al prototipo, sin montar infraestructura innecesaria.

No inventes resultados de WAVE, de lectores de pantalla ni de pruebas con personas. Distingue claramente lo comprobado de lo pendiente.

No publiques ni hagas push sin que lo solicite.

Termina indicando:
A. Base compartida implementada.
B. Funcionalidades de Aprender implementadas.
C. Requisitos cubiertos dentro de mi alcance.
D. Trabajo pendiente de los compañeros.
E. Comprobaciones realizadas y limitaciones.
F. Instrucciones exactas para ejecutar el prototipo.

El resultado debe ser una base común reutilizable y mi módulo Aprender funcional en PC y móvil, coherentes con la memoria anterior y preparados para integrarse en la v2.0.
```

### Herramientas que usó la IA durante la sesión

| Herramienta | Uso |
|---|---|
| `git` | Clonar el repositorio y crear la rama `feature/base-aprender`. No se hizo *push*. |
| `pdftotext` | Extraer el texto de `MemoriaCtrlMeGrupo7.pdf` (apartados 6, 7 y 8). |
| Lector de PDF de Claude Code | Leer el enunciado `2627-P2-PracticaContinua-UsabilidadAccesibilidad.pdf`. |
| `unzip` | Extraer las capturas del prototipo v1.0 del archivo `MemoriaCtrlMeGrupo7.docx` para consultar su diseño (no se han añadido al repositorio). |
| Node.js | Generar las tres páginas pendientes a partir de la cabecera común y calcular las relaciones de contraste. Los scripts eran temporales y no forman parte del repositorio. |
| Python (`http.server`) | Servidor estático local para las pruebas. |
| WebFetch | Comprobar los dos enlaces externos usados en las guías: Tu Ayuda en Ciberseguridad de INCIBE (017) y el Canal prioritario de la AEPD. |
| Navegador integrado de la aplicación | Pruebas funcionales, de teclado, de vista en PC y móvil (375 px y 320 px), de texto ampliado y de enlaces o recursos rotos. |

No se usaron otras herramientas de IA en esta sesión. No se han ejecutado WAVE ni lectores de pantalla.

## Sesión del 3/11/2026

- **Herramienta:** Claude (claude.ai, chat con herramientas de código) con el modelo Claude Opus 5.5 de Anthropic.
- **Persona que la utilizó:** integrante del grupo 7 responsable de Aprender (*completar el nombre*).
- **Finalidad:** revisar el prototipo v2.0 de Aprender tras la incorporación de Limpieza y añadir internacionalización (español/inglés) y personalización (tamaño del texto y tema), aspectos que menciona la rúbrica de evaluación de la práctica 2.
- **Archivos aportados:** enunciado de la práctica 2 (PDF), memoria de la práctica 1 (PDF) y ZIP del repositorio.

### Mensajes enviados en la sesión (literales)

1. «tengo q hacer la parte 2, te adjunto la memoria de la parte anterior. Yo no hago ni test nu huella ni limpieza, hago la otra. https://github.com/AlvaroRomero7/ctrlme-Grupo7» (con los dos PDF adjuntos).
2. ZIP del repositorio, sin texto (el repositorio es privado y no se pudo clonar).
3. Respuesta a una pregunta de opciones de la IA sobre qué hacer con Aprender: «Revisar v2.0 para el vídeo».
4. «cumple todas las especificaciones necesarias q pide la practica?»
5. «pues metelo al 100% haciendo lo q pide»

### Herramientas que usó la IA durante la sesión

| Herramienta | Uso |
|---|---|
| `git` | Intento de clonar el repositorio (rechazado por ser privado). Repositorio local temporal solo para ver los cambios; no se hizo *commit* en el repositorio del grupo ni *push*. |
| `unzip` | Extraer el ZIP del repositorio. |
| Python (`http.server`) | Servidor estático local para las pruebas. |
| Playwright con Google Chrome sin interfaz | Recorridos funcionales, teclado, historial, foco, vistas a 1280, 375 y 320 px, texto al 125 % y 150 %, idiomas y temas, capturas para revisión visual. |
| axe-core (paquete npm) | Comprobación automática de accesibilidad (WCAG 2.0–2.2 A/AA y buenas prácticas) en 260 vistas. **No es WAVE.** |
| Node.js | Comprobar la sintaxis de `comun.js` y `aprender.js`. |
| Scripts de Python temporales | Marcar textos para traducción en `index.html` y `aprender.html`, generar las ilustraciones en inglés a partir de las españolas y calcular relaciones de contraste del tema oscuro. No forman parte del repositorio. |

No se han ejecutado WAVE, un validador de contraste externo, el validador del W3C ni lectores de pantalla, ni se han hecho pruebas con personas. Las traducciones al inglés son de la IA y deben revisarse.

### Archivos modificados o creados

- `assets/js/comun.js`: panel de preferencias, guardado de preferencias e infraestructura de traducción (y textos en inglés de la base e Inicio).
- `assets/css/comun.css`: tamaños de texto, tema oscuro, estilos del panel y variable `--color-sobre-principal`.
- `assets/js/aprender.js`, `assets/css/aprender.css`, `aprender.html`: Aprender en inglés.
- `index.html`: Inicio en inglés y texto de la tarjeta de Limpieza en presente («Recomendaciones para…»), porque el módulo ya está disponible.
- `assets/css/limpieza.css`: **una línea** (`color: #FFFFFF` → `var(--color-sobre-principal)` en el filtro activo) para que el filtro de Limpieza sea legible en el tema oscuro. Avisar a su responsable.
- Nuevos: `assets/img/aprender-{visibilidad,cuentas,ia,suplantacion,contenido}-en.svg`.
- `README.md` y `docs/registro-tecnico-aprender.md`: documentación de los cambios y comprobaciones.

## Sesión del 19/11/2026: prototipo v3.0 (continuación de la conversación del 26/10/2026)

- **Herramienta:** Claude Code (aplicación de escritorio, pestaña Code) con el modelo Claude Opus 5.5 de Anthropic. Es la misma conversación que la sesión del 26/10/2026.
- **Persona que la utilizó:** Álvaro (grupo 7).
- **Finalidad:** crear el prototipo v3.0 a partir de v2.0 aplicando los requisitos U01–U03 y A01–A07 de la plantilla de la memoria de la práctica 2.
- **Archivo aportado:** `Memoria_P2.CtrlMe_Grupo7_plantilla.docx (1).pdf` (plantilla de la memoria con las tablas de requisitos).

### Mensajes enviados después de lo registrado el 26/10/2026 (literales)

1. «ya has acabado?»
2. «haz el commit y el push» (la IA hizo el *commit* y el *push* de `feature/base-aprender`).
3. «crea tú el pull request haz todo» (la IA no pudo crearlo: el navegador de la aplicación no tenía sesión en GitHub).
4. «sigues teniendo acceso a github?»
5. Archivo adjunto `Memoria_P2.CtrlMe_Grupo7_plantilla.docx (1).pdf` y el siguiente texto:

```text
Trabaja sobre el proyecto adjunto Ctrl+Me del grupo 7 de Interacción Persona Ordenador de la Universidad Rey Juan Carlos.

OBJETIVO
Crear la versión v3 del prototipo web y móvil a partir de v2, aplicando mejoras justificadas por las evaluaciones de compañeros y los requisitos de la memoria.

Quiero que modifiques el código y entregues el proyecto funcionando. No te limites a dar recomendaciones.

ANTES DE MODIFICAR
1. Lee el código, README, registros técnicos y tablas de requisitos de la memoria.
2. Conserva una copia intacta de v2 o crea una rama para v3.
3. Comprueba qué módulos están implementados y qué mejoras ya existen.
4. No atribuyas al prototipo un fallo solo porque lo diga un comentario: contrástalo.
5. Mantén las tecnologías actuales, la identidad visual morada y la estructura del proyecto. Evita nuevas dependencias si no son necesarias.
6. No inventes resultados de validaciones, pruebas o funcionalidades.

AVISO SOBRE EL TEST
En el último ZIP revisado, test.html era una página provisional con “Módulo pendiente de desarrollo”. Huella, Limpieza y Aprender sí tenían código.

Comprueba el ZIP que recibas ahora:
- Si ya incluye el Test completo, intégralo y conserva sus preguntas, cálculo de resultados y respuestas guardadas.
- Si sigue faltando, no inventes sus preguntas ni su puntuación, ni presentes un cuestionario nuevo como si fuese el de v2.
- Continúa con los demás módulos y deja identificado qué depende de recibir el Test original.
- No declares terminada toda la v3 mientras falte ese módulo.

ALCANCE FUNCIONAL
Ctrl+Me es una herramienta educativa:
- No necesita registro ni inicio de sesión.
- No pide contraseñas.
- No rastrea Internet ni consulta cuentas reales.
- Huella organiza información introducida manualmente.
- Limpieza ofrece instrucciones que el usuario ejecuta en los servicios correspondientes.
- Los datos y preferencias existentes se guardan localmente.

No añadas autenticación, servidores ni funciones de rastreo.

REQUISITOS DE LA MEMORIA
Conserva los identificadores U01, U02, U03 y A01, A02, etc. que aparezcan en el documento adjunto. No les asignes otro significado.
Si una propuesta adicional no tiene identificador, usa uno provisional distinto, como P01, y explica su origen.
Si un requisito está incompleto o es ambiguo, identifica la duda; avanza con el resto.

MEJORAS QUE DEBES REVISAR Y APLICAR

1. INICIO Y CLARIDAD
- Revisar U01: destacar una acción recomendada para empezar, conservando la libertad de entrar en cualquier módulo.
- Simplificar explicaciones repetidas y mantener una jerarquía clara.
- Mostrar la disponibilidad real de cada módulo.
- No presentar un módulo provisional como funcional.
- Mantener visibles las advertencias sobre el propósito educativo y los datos locales.

2. REGRESO DESDE LAS GUÍAS
- Revisar U02: al abrir una guía desde otro módulo, permitir regresar al origen real.
- Si se abrió desde Test, regresar al Test conservando su estado.
- Si se abrió desde Aprender, volver al listado conservando búsqueda y filtros.
- Si se entra por un enlace directo, ofrecer un destino de regreso explícito y razonable.
- La etiqueta debe indicar el destino: “Volver a los resultados”, “Volver a las guías”, etc.
- Evitar enlaces de retorno externos arbitrarios: admitir únicamente rutas internas previstas.
- Respetar Atrás/Adelante del navegador y gestionar el foco.

3. HUELLA
- Añadir búsqueda por nombre y detalles, combinable con los filtros por categoría.
- Ignorar mayúsculas y tildes.
- Mostrar el número de resultados y un mensaje útil cuando no haya coincidencias.
- Incorporar una acción clara para restablecer búsqueda y filtros.
- Mantener crear, editar, cancelar y eliminar registros.
- Mejorar la confirmación de borrado indicando qué se elimina y que no puede deshacerse, salvo que implementes realmente una función Deshacer.
- Tras editar o eliminar, situar el foco en un elemento lógico.
- Explicar que borrar los datos del sitio en el navegador puede eliminar los registros. No confundir “borrar caché” con “borrar almacenamiento del sitio”.
- Si incorporas exportación, que sea voluntaria, local y con aviso de que el archivo puede contener información introducida por el usuario. No añadas importación sin validación.
- No cambies las claves de almacenamiento sin conservar los datos existentes.

4. APRENDER
- Conservar las guías, ejemplos, ilustraciones y glosarios existentes. No duplicar el glosario.
- Mantener búsqueda, filtros, cambio de idioma y preferencias.
- Hacer visibles los filtros activos y la acción de restablecerlos.
- Mantener el contexto al regresar de una guía y anunciar el estado del listado de forma accesible.
- Mejorar la lectura de bloques extensos mediante encabezados, listas y separación.
- No añadir vídeos, medallas o exámenes ficticios solo para aparentar más funcionalidades.
- Si la memoria exige recursos multimedia, comprobar si se aportan recursos reales y accesibles; no simular su existencia.

5. LIMPIEZA
- Mantener búsqueda, filtros, ejemplos, pasos y enlaces oficiales existentes.
- Mejorar la organización de contenidos largos, especialmente en móvil.
- Conservar el contexto al volver al listado.
- Valorar ordenar por tiempo solo si hay estimaciones justificables. Distinguir tiempo de lectura del tiempo de realizar una acción externa.
- No inventar duraciones precisas ni afirmar que la aplicación elimina datos por sí misma.

6. ACCESIBILIDAD
- Revisar los requisitos A de la memoria en los temas claro y oscuro.
- Medir contraste de textos, etiquetas, controles, estados y foco. No cambiar toda la paleta sin comprobar los problemas.
- No transmitir estados únicamente por color: usar texto, iconos o marcas adicionales.
- No crear un “modo daltónico” como sustituto de una interfaz accesible.
- Usar HTML semántico, etiquetas visibles y nombres accesibles.
- Permitir operar con teclado todos los controles.
- Asegurar foco visible, orden lógico y ausencia de trampas.
- Revisar apertura y cierre del panel de preferencias y devolución del foco.
- Anunciar errores, resultados de búsqueda y confirmaciones cuando corresponda, sin avisos redundantes.
- Mantener las alternativas textuales de las ilustraciones y ocultar iconos decorativos a tecnologías de apoyo.
- Respetar preferencias de movimiento reducido.
- Evitar que la navegación inferior tape contenido o controles.
- Comprobar que el contenido siga siendo utilizable con texto ampliado.
- No afirmar compatibilidad con lectores de pantalla sin probarla.

7. IDIOMAS
En la versión anterior el inglés estaba preparado para Inicio y Aprender, no para todo Huella y Limpieza.
- Comprueba el alcance actual.
- Evita prometer que toda la aplicación está traducida si no lo está.
- Si completas traducciones, incluye títulos, formularios, errores, estados, contenido dinámico y nombres accesibles.
- Mantén correcto el atributo lang de la página y de los fragmentos que lo necesiten.
- Conserva la preferencia elegida al navegar.

8. TEST, SI ESTÁ INCLUIDO
- Mantener las preguntas y el sistema de puntuación originales.
- Conservar validación, progreso, revisión y edición de respuestas.
- Revisar U03 contra la implementación: no crear una función que ya exista.
- Explicar antes de comenzar qué preguntas son obligatorias.
- Conservar las respuestas al navegar o recargar cuando esa función ya exista.
- Revisar contraste y etiquetas de resultados.
- Permitir abrir una guía recomendada y volver sin perder el resultado.
- Confirmar acciones que borren respuestas.

WEB Y MÓVIL
- Comprobar al menos anchuras de 320, 375, 768 y 1280 píxeles.
- Evitar desplazamiento horizontal accidental.
- Mantener controles cómodos y separados.
- Adaptar la organización del contenido al espacio disponible.
- No hace falta un botón para “activar móvil”: debe responder al ancho de pantalla.
- Revisar la navegación inferior con texto ampliado.

VALIDACIONES
- Ejecuta las pruebas disponibles y registra qué se ha comprobado realmente.
- Usa WAVE y un validador de contraste si tienes acceso.
- Si no puedes ejecutar WAVE, indícalo expresamente y deja instrucciones concretas para hacerlo. No lo sustituyas por otra herramienta afirmando que se ha usado WAVE.
- Otras herramientas automáticas pueden complementar la revisión, pero no prueban por sí solas accesibilidad completa.
- Comprueba los recorridos afectados por tus cambios y que no se pierdan datos.
- Distingue errores corregidos, advertencias justificadas y comprobaciones pendientes.

DOCUMENTACIÓN TÉCNICA
Genera dentro de docs un registro de cambios que permita al equipo redactar su memoria:
- ID del requisito.
- Comentario o problema de origen.
- Comportamiento anterior.
- Cambio implementado.
- Archivos y pantallas afectados.
- Justificación de usabilidad o accesibilidad.
- Prueba realizada y resultado.
- Pendientes o límites.

Este registro debe describir el trabajo real, no afirmar pruebas no ejecutadas. No redactes por nosotros la memoria evaluable.

Añade una lista de pantallas y estados que conviene capturar para documentar v3. Si puedes generar capturas reales, organízalas por web y móvil; nunca fabriques imágenes de funciones inexistentes.

ENTREGA
- Proyecto modificado y ejecutable.
- ZIP de v3 si el entorno permite generarlo.
- Instrucciones breves para abrirlo.
- Registro técnico de cambios y pruebas.
- Lista clara de pendientes, incluido el Test si no se ha aportado.
- Conservación de la versión v2 para poder compararla.

Empieza inspeccionando los archivos y después implementa las mejoras confirmadas. No te detengas a pedir permiso para ajustes reversibles dentro de este alcance. Si falta un dato imprescindible, avanza con lo independiente y pregunta únicamente por ese bloqueo.
```

### Herramientas que usó la IA durante la sesión

| Herramienta | Uso |
|---|---|
| `git` | Descargar `main` actualizado, crear la etiqueta local `v2.0`, la rama `feature/v3` y el *commit* local de v3.0. Generar los ZIP de v2.0 y v3.0 (`git archive`). |
| Lector de PDF de Claude Code | Leer la plantilla de la memoria (tablas 7 y 8: U01–U03 y A01–A07). |
| Python (`http.server`) y scripts temporales de Python | Servidor local. Reemplazos de texto en el código (no forman parte del repositorio). |
| Navegador integrado de la aplicación (Chromium) | Recorridos con clics y teclado, emulación de 320/375/768/1280 px, temas claro/oscuro/del dispositivo y scripts de comprobación (contraste, desbordamiento, estructura, enlaces). |
| `docs/pruebas/auditoria-contraste.js` (creado en esta sesión) | Cálculo WCAG 2.x de contraste de texto, límites de campos y foco. **No es WAVE.** |
| Node.js y Google Chrome sin interfaz | `node --check` de los JS y generación de las capturas reales con `docs/pruebas/capturas.mjs`. |

**No se han ejecutado WAVE, un validador de contraste externo, el validador del W3C ni lectores de pantalla, ni se han hecho pruebas con personas.** Los textos nuevos en inglés de Inicio son de la IA y deben revisarse.

## Sesión del 19/11/2026: cierre de v3.0 (misma conversación)

- **Herramienta:** Claude Code (aplicación de escritorio) con el modelo Claude Opus 5.5 de Anthropic.
- **Persona que la utilizó:** Álvaro (grupo 7).
- **Finalidad:** cerrar A06, A07 y U08 y revisar las incidencias de WAVE (W01–W06) y las mediciones de CCA de v2.0 aportadas por el equipo. En el mensaje no llegaron las capturas de WAVE ni de CCA, solo su descripción en el texto.

### Mensajes enviados (literales)

1. «sube todo» (la IA hizo el *push* de `feature/v3` y de la etiqueta `v2.0`; no pudo crear el *pull request* porque el navegador de la aplicación no tenía sesión en GitHub).
2. El siguiente texto:

```text
Trabaja sobre el repositorio actual de Ctrl+Me, grupo 7, para terminar la versión v3 de la práctica de Interacción Persona-Ordenador de la URJC.

IMPLEMENTA las correcciones y compruébalas. No te limites a proponer un plan. Conserva el diseño, la estructura y las funcionalidades existentes. No rehagas la aplicación ni añadas funciones ajenas a este encargo.

CONTEXTO
La v3 ya incorpora mejoras en Inicio, Test, Huella, Limpieza y Aprender. Lee primero el código y docs/registro-cambios-v3.md para identificar cuáles están resueltas y evitar duplicarlas.

Las evidencias adjuntas de WAVE y Colour Contrast Analyser (CCA) corresponden a v2. No las presentes como resultados de v3. Algunos problemas de v2 pueden estar ya corregidos: verifica su estado actual.

OBJETIVO
Cerrar A06, A07 y U08, revisar las incidencias de los validadores y dejar un registro verificable de los cambios y de cualquier comprobación pendiente.

1. INCIDENCIAS DE WAVE

Usa los identificadores W01–W06 de las evidencias. No los renumeres ni inventes resultados.

W01 — Limpieza: cinco incidencias de contraste 1:1.
Las evidencias sitúan las incidencias en las marcas ✓ de los filtros NO seleccionados, cuyo texto es transparente. No demuestran que el texto visible de los filtros tenga contraste insuficiente.

Revisa el componente:
- Conserva el botón nativo y su estado aria-pressed.
- En el estado no seleccionado, no representes una marca textual usando color transparente: ocúltala realmente o utiliza otra representación decorativa adecuada.
- Al seleccionar, muestra una marca visible, además del estado accesible.
- Mantén visible el límite del control y su foco en ambos temas.
- No ocultes etiquetas ni información necesaria para eliminar avisos.
- Comprueba filtros seleccionados y no seleccionados, con ratón y teclado.

W02 — Aprender/Preferencias: Broken ARIA reference.
En v2, un contenedor vacío u oculto tenía aria-labelledby="titulo-guia" cuando ese título no existía.
- Comprueba si la v3 ya lo corrige.
- Toda referencia ARIA debe apuntar a un identificador existente y apropiado para el estado actual.
- Comprueba listado, guía abierta, regreso al listado y Preferencias abierto desde Aprender.
- No elimines nombres accesibles válidos para silenciar el error.

W03 — Enlaces redundantes.
Inspecciona cada caso:
- Une icono y texto en un mismo enlace si son dos enlaces contiguos innecesarios con el mismo destino.
- Conserva los enlaces repetidos que tengan una utilidad real, por ejemplo volver desde distintos puntos de una guía larga, y justifica su conservación.
- No elimines navegación útil solo para reducir el contador de avisos.

W04 — Huella: Possible heading en “2 elementos registrados”.
Determina su función real. Si es un contador de resultados, mantenlo como información de estado, no lo conviertas en encabezado solo por el aviso.
Asegura encabezados correctos y evita anuncios duplicados del contador.

W05 — Aprender: Long alternative text.
Revisa las ilustraciones:
- Alternativa breve que comunique su finalidad.
- Explicación extensa en texto visible cercano cuando sea necesaria.
- Conserva la información educativa y evita repetir íntegramente el mismo contenido en alt y pie.
- No uses alt vacío en imágenes informativas.

W06 — Noscript element.
Comprueba que ofrece una explicación útil cuando JavaScript está desactivado. La presencia de noscript no es por sí misma un error.
No lo elimines únicamente para evitar el aviso.

2. CONTRASTE — EVIDENCIAS DE CCA

Las mediciones aportadas de v2 indican:
- Aprender, botón Buscar: 9,6:1.
- Test, texto secundario: 4,2:1, señalado como insuficiente para texto regular.
- Inicio, etiqueta Disponible: 6,5:1.
- Limpieza, etiqueta de filtro: 12,3:1.
- Aprender, subtítulo claro: 5,1:1.
- Aprender, texto oscuro: 16,3:1.

Localiza el texto secundario del Test señalado y comprueba sus estilos efectivos en la v3.
Si ya está corregido, documenta los colores actuales y su contraste; si no, corrígelo usando la paleta compartida.

Comprueba texto normal, texto secundario, botones, enlaces, estados y foco en:
- Tema claro.
- Tema oscuro.
- Según el dispositivo con el sistema en oscuro.

Usa como criterios de comprobación 4,5:1 para texto normal, 3:1 para texto grande y 3:1 para indicadores y límites visuales necesarios de controles.

Distingue las mediciones aportadas por el usuario de tus cálculos actuales. Si los colores de las capturas no coinciden con los del código, documenta la discrepancia y comprueba el elemento; no inventes una explicación.

3. A06 — TECNOLOGÍAS DE APOYO

Revisa y corrige:
- HTML semántico y jerarquía de encabezados.
- Etiquetas de campos y nombres accesibles de botones y enlaces.
- Referencias ARIA válidas.
- Estado accesible de filtros, pregunta actual y controles desplegables.
- Navegación completa con teclado y foco visible.
- Gestión del foco al cambiar pregunta, abrir/cerrar Preferencias, abrir/volver de una guía, editar o eliminar registros.
- Mensajes dinámicos anunciados sin duplicación.
- Contenido oculto sin controles enfocables accidentalmente.

Prioriza elementos HTML nativos. No añadas ARIA innecesaria.

Prueba con lector de pantalla si tienes acceso real a uno. Si no, indica expresamente que esa prueba queda pendiente y ofrece un recorrido breve para comprobarla manualmente. No equipares revisar atributos ARIA con haber probado NVDA, VoiceOver o TalkBack.

4. A07 — RECURSOS EXPLICATIVOS ALTERNATIVOS

El requisito dice:
“Incorporar recursos explicativos alternativos, como vídeos con subtítulos, manteniendo la información en texto”, en las guías de Aprender y Limpieza.

Los vídeos son un ejemplo, no el único formato admisible. No inventes vídeos ni reproductores vacíos.

- Revisa las ilustraciones y ejemplos que ya existían en v2.
- Conserva los recursos útiles.
- Añade una mejora concreta respecto a v2 en Aprender y Limpieza: un resumen visual o ejemplo esquemático por pasos que facilite comprender la acción.
- Reutiliza el contenido educativo existente, sin introducir afirmaciones nuevas no justificadas.
- Mantén toda la información disponible en texto.
- No dependas exclusivamente del color.
- Haz los recursos legibles en móvil, con texto ampliado y ambos temas.
- Los gráficos informativos deben tener una alternativa textual adecuada.

Documenta exactamente qué recurso es nuevo, dónde está y cómo complementa el texto. No presentes ilustraciones antiguas como una mejora de v3 ni afirmes que se añadieron vídeos.

5. U08 — FINALIZACIÓN CLARA

El requisito pide aclarar la finalización de una píldora o cuestionario mediante un mensaje o ventana clara.

Aprender:
- Añade al final de cada guía un botón “Marcar como leída”.
- Al pulsarlo, muestra “Has completado esta guía”.
- Refleja claramente el estado completado.
- Anuncia el cambio mediante una región de estado accesible, sin anuncios duplicados.
- No marques automáticamente la guía como leída al abrirla.
- Si guardas este estado, utiliza almacenamiento local sin sobrescribir los datos existentes y gestiona posibles fallos.
- Adapta los textos al inglés donde Aprender ya lo admite.

Test:
- Al finalizar correctamente y mostrar resultados, incluye “Has completado el test”.
- Comunica la finalización de manera accesible, coordinada con el foco de la pantalla de resultados.
- No muestres éxito si faltan respuestas.
- Conserva puntuación, revisión, edición y respuestas guardadas.

No hace falta una ventana emergente.

6. CONSERVAR Y COMPROBAR

No rompas:
- Datos guardados de Test y Huella.
- Mapa de preguntas y revisión.
- Regreso de una guía al Test.
- Búsqueda, filtros y edición de Huella.
- Búsqueda y filtros de Aprender.
- Navegación y filtros de Limpieza.
- Preferencias, tema y tamaño de texto.
- Traducciones existentes.

Comprueba los estados modificados en ordenador y móvil, incluyendo una anchura de 320 px y texto ampliado. Realiza pruebas funcionales centradas en los cambios, además de revisar la sintaxis.

Vuelve a ejecutar WAVE y un validador de contraste si están disponibles. Si no puedes ejecutarlos, no inventes resultados: deja una lista precisa de pantallas y estados que debemos validar.

7. DOCUMENTACIÓN Y CAPTURAS

Actualiza docs/registro-cambios-v3.md con:
- Identificador del requisito o incidencia.
- Problema de v2 y evidencia de origen.
- Estado encontrado al revisar v3.
- Cambio realizado y archivos afectados.
- Comprobación realmente ejecutada y resultado.
- Limitaciones o comprobaciones pendientes.

Relaciona W01–W06 con los requisitos de validadores que ya existan en la documentación. Si aún no tienen equivalencia, indícalo sin inventar una numeración definitiva.

Actualiza las capturas afectadas y añade evidencias de:
- Guía antes y después de marcarla como leída.
- Test completado.
- Nuevos apoyos visuales de Aprender y Limpieza.
- Filtros de Limpieza seleccionados y no seleccionados.
- Foco visible en controles modificados.

Las capturas deben proceder de la aplicación real. No generes imágenes simuladas ni resultados de validación ficticios.

ENTREGA FINAL
Resume:
1. Qué has implementado.
2. Qué estaba ya corregido.
3. Qué has probado realmente.
4. Qué sigue pendiente de comprobación manual.
5. Dónde están el registro y las capturas para incorporarlos a la memoria.

No afirmes “accesibilidad completa” por obtener cero errores automáticos. No hagas despliegues ni publiques cambios sin que se te pida.
```

### Herramientas que usó la IA durante la sesión

| Herramienta | Uso |
|---|---|
| `git` | *Push* de `feature/v3` y de la etiqueta `v2.0` (mensaje 1). En el cierre: rama `feature/v3-cierre` desde `main` y *commit* local, **sin *push***. |
| Navegador integrado de la aplicación (Chromium) | Pruebas funcionales con clics y teclado, scripts de comprobación (ARIA, orden de tabulación, enlaces contiguos, desbordamiento) y emulación de temas. |
| `docs/pruebas/auditoria-contraste.js` | Cálculo WCAG 2.x de contraste. **No es WAVE ni CCA.** |
| Node.js y Google Chrome sin interfaz | `node --check` y regeneración de las capturas reales (`docs/pruebas/capturas.mjs`). |
| Scripts temporales de Python | Reemplazos de texto en el código (no forman parte del repositorio). |

**No se han ejecutado WAVE, CCA ni lectores de pantalla, ni se han hecho pruebas con personas.** Los textos nuevos en inglés de Aprender son de la IA y deben revisarse.
