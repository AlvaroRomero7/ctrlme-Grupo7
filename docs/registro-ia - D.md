# Registro de uso de IA — módulo Limpieza

Este archivo recoge el uso de IA generativa para crear el prototipo v2.0 (base compartida y módulo Aprender). Es un registro técnico; no sustituye a la declaración responsable de IA que pide el enunciado.

## Sesión del 3/11/2026 — Daniel, grupo 7

- **Herramienta generativa:** Codex, en este chat.
- **Finalidad:** adaptar la base compartida existente y desarrollar Limpieza para el prototipo web v2.0.
- **Archivos de partida:** ZIP del repositorio y los dos PDF indicados por la persona usuaria.
- **Nota sobre el historial previo:** se conserva el registro anterior que venía en el ZIP; no se ha auditado ni reutilizado como historial de esta sesión.

### Prompt principal recibido (literal)

```text
Te paso un zip con todos los documentos del repositorio.
Implementa en este repositorio la base compartida de Ctrl+Me y mi módulo «Limpieza», como parte del prototipo v2.0 de la práctica 2 de Interacción Persona-Ordenador.

Soy Daniel, del grupo 7. Mis compañeros desarrollarán Test, Huella y Aprender. Mi alcance es:

A. Implementar completamente Aprender en PC y móvil.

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
3. BASE GENERAL QUE YA PREPARADA PARA TODOS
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

Las páginas pendientes deben decir claramente «Módulo pendiente de desarrollo» y permitir navegar. No añadas botones que aparenten ejecutar funciones inexistentes.

No implementes RF02–RF04 y RF07-RF10: corresponden a los otros módulos.

No marques RF01 como totalmente cubierto por la aplicación mientras los módulos sigan pendientes: la base solo proporciona sus accesos.

No asignes los otros módulos a nombres concretos; los compañeros todavía deben elegirlos.
4. REQUISITOS DE LA MEMORIA QUE DEBES IMPLEMENTAR
Mantén estos identificadores originales:

RF05:

Limpieza presentará recomendaciones relacionadas con los hábitos declarados, indicando la acción, el motivo y la prioridad propuesta

RF06:

Cada recomendación abrirá instrucciones paso a paso, un ejemplo y enlaces a ayuda del servicio. Distinguirá cierre de cuenta, retirada de publicaciones y solicitud de borrado; indicará qué acción realiza el usuario fuera de Ctrl+Me.

Requisitos no funcionales aplicables:
- RNF01: explicar términos de privacidad e IA en lenguaje sencillo cuando aparezcan.
- RNF03: conservar los mismos nombres y significados en PC y móvil, adaptando la distribución.
- RNF04: no depender únicamente del color para interpretar estados o indicadores.
- RNF05: no solicitar contraseñas reales ni presentar ejemplos como información detectada del usuario.
- RNF06: acciones con nombres descriptivos, texto y controles legibles y forma visible de volver al listado.
La necesidad N-E01 justifica facilitar la búsqueda de contenido relevante.

La necesidad N-E04 justifica revisar o retirar información con claridad, evitando errores sobre las consecuencias de cada acción.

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
6. LIMPIEZA: CONTENIDOS Y RECORRIDOS

Implementa cinco apartados iniciales: eliminar cuentas antiguas, gestionar tu privacidad, limpiar datos y herramientas útiles.

Cada apartado debe incluir:
- Título.
- Descripción breve.

Los ejemplos deben ser ficticios y no incluir personas identificables.

No inventes estadísticas, garantías de seguridad ni instrucciones de menús actuales de plataformas que no hayas verificado.

Evita afirmaciones jurídicas categóricas.

Si añades fuentes externas, utiliza referencias verificadas y pertinentes; no inventes enlaces.

Usa botones con un estado accesible apropiado, por ejemplo aria-pressed.

La selección debe verse mediante una marca además del color.

Permite restablecer búsqueda y filtros.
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

RF05, RF06 y los RNF aplicables

→ elementos implementados

→ comprobaciones realizadas o pendientes.

No presentes este registro como memoria académica ni como una evaluación realizada por el alumno.

Guarda literalmente este prompt en docs/registro-ia.md y registra las herramientas realmente utilizadas. No inventes historial de instrucciones o herramientas.

No redactes la memoria de la práctica 2, las conclusiones personales ni las evaluaciones de otros grupos: el enunciado limita la IA a la creación de los prototipos.

No incorpores entrevistas, audios, consentimientos ni respuestas de participantes.
9. VERIFICACIÓN Y ENTREGA
Comprueba con las herramientas disponibles:
- Accesos de la navegación.
- Búsqueda con y sin tildes.
- Combinación de búsqueda y filtros.
- Estado sin resultados.
- Restablecimiento.
- Presencia de texto
- Regreso conservando búsqueda, filtro y foco.
- Comportamiento del botón Atrás.
- Uso completo por teclado.
- Presentación en PC y móvil.
- Ampliación, desbordamientos y contenido oculto por navegación fija.
- Contrastes de los colores utilizados.
- Errores de JavaScript, recursos y enlaces rotos.
Realiza comprobaciones proporcionadas al prototipo, sin montar infraestructura innecesaria.

No inventes resultados de WAVE, de lectores de pantalla ni de pruebas con personas. Distingue claramente lo comprobado de lo pendiente.

Termina indicando:
A. Base compartida implementada.
B. Funcionalidades de Limpiar implementadas.
C. Requisitos cubiertos dentro de mi alcance.
D. Trabajo pendiente de los compañeros.
E. Comprobaciones realizadas y limitaciones.
F. Instrucciones exactas para ejecutar el prototipo.

El resultado debe ser una base común reutilizable y mi módulo Aprender funcional en PC y móvil, coherentes con la memoria anterior y preparados para integrarse en la v2.0.
```

### Herramientas usadas realmente en esta sesión

- **Codex:** análisis de instrucciones, implementación y documentación del prototipo.
- **Herramienta de dependencias del entorno Codex:** localizar las rutas de Python y Node.js incluidas con la sesión.
- **PowerShell:** listar el ZIP; extraerlo con `Expand-Archive`; copiar sus archivos al espacio de trabajo sin sobrescribir rutas existentes; actualizar HTML, CSS, JavaScript y documentación; iniciar el servidor estático.
- **Python incluido en el entorno y pypdf:** extraer el texto de los dos PDF y localizar los apartados 6, 7 y 8 de la memoria y las restricciones pertinentes del enunciado. Se intentó importar PyMuPDF para renderizar una página, pero no estaba instalado; no se renderizaron páginas.
- **Node.js incluido en el entorno:** comprobar la sintaxis de `assets/js/limpieza.js`, ejecutar un arnés temporal con DOM simulado para revisar búsqueda, filtros, detalle, historial y foco, y calcular internamente relaciones de contraste.
- **Búsqueda y lectura web:** comprobar páginas oficiales de ayuda de Google y X enlazadas desde Limpieza.
- **Computer Use (`@oai/sky`):** se enumeraron aplicaciones y se intentó obtener una vista de Chrome. La herramienta detuvo el control antes de navegar porque no pudo confirmar con seguridad la URL de la pestaña existente. No se realizaron cambios en Chrome.

No se ejecutaron WAVE, un validador externo de contraste o HTML, lectores de pantalla ni pruebas con personas. La solicitud HTTP a localhost fue bloqueada por las restricciones de red del entorno. No se usó Git, no se publicó ni se hizo push.

### Nota de interpretación de alcance

Este prompt se conserva tal como se recibió. La implementación siguió el alcance específico de Limpieza y Aprender se conservó sin cambios.
