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
