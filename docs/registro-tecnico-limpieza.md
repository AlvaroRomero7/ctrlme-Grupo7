# Registro técnico — módulo Limpieza (v2.0)

Registro de trazabilidad del prototipo. No es la memoria de la práctica 2 ni una evaluación con personas.

La memoria de la práctica 1 define RF05 y RF06 y las necesidades N-E01, N-E04 y N-E05. Los recorridos, los filtros por situaciones, el detalle y la gestión del foco son decisiones de implementación de la v2.0, no citas literales de la memoria.

## Requisitos y elementos implementados

| Requisito | Elementos implementados | Estado de comprobación |
|---|---|---|
| RF05 | Cinco recomendaciones basadas en situaciones que la persona elige en la página. Las tarjetas muestran un título breve y una indicación; al abrir una guía se explican la acción, el motivo y la prioridad propuesta. Sin selección se muestran las recomendaciones generales; una o varias selecciones filtran la lista. La selección no se guarda ni se envía. | Comprobado con un arnés JavaScript de DOM simulado: cinco recomendaciones, contenido breve del listado, filtros, búsqueda, combinación y estado vacío. Revisión visual pendiente. |
| RF06 | Cada recomendación abre un detalle normal con tipo de acción, pasos ordenados, ejemplo ficticio y enlaces a ayuda oficial. Se distinguen cierre de cuenta, retirada de publicación y solicitud de eliminación de datos; se explica que los cambios se hacen en el servicio. | Comprobados en el arnés el detalle, ayuda, acceso directo, historial Atrás, retorno visible, conservación del filtro y foco. Prueba en navegador real pendiente. |
| RNF01 | Las instrucciones de cada guía explican en contexto términos como audiencia, retirada de publicaciones, solicitud de eliminación, aplicaciones conectadas e historial de actividad. | El glosario inicial se retiró tras revisar la organización del módulo; explicación contextual inspeccionada, comprensión con personas usuarias pendiente. |
| RNF03 | El mismo HTML y los mismos nombres en PC y móvil; la distribución cambia con CSS. | Estructura compartida inspeccionada; revisión visual a varios anchos pendiente. |
| RNF04 | La situación activa usa color, borde, marca visible y aria-pressed. Las prioridades, acciones y avisos también se identifican mediante texto. | Estado y marca comprobados en el arnés; pares de color calculados localmente; revisión visual y contraste externo pendientes. |
| RNF05 | No hay campos de contraseña. Los ejemplos están marcados como ficticios; la página avisa de que no consulta cuentas ni guarda las selecciones. | Inspección del contenido y código realizada; no se usan datos reales. |
| RNF06 | Búsqueda etiquetada, controles con nombres descriptivos, enlaces a guías con su título, acción visible «Volver a las recomendaciones», foco al detalle y retorno al enlace de origen. | Foco e historial comprobados en arnés simulado; navegación completa con teclado en navegador real pendiente. |
| N-E01 | Búsqueda por palabras, filtro por situaciones declaradas, recuento de resultados, estado vacío y acción para mostrar todas las recomendaciones. | Búsqueda, filtro combinado, recuento, estado vacío y restablecimiento comprobados con el arnés. |
| N-E04 | Pasos sencillos y ejemplos para anticipar el alcance de cada acción; los tipos de acción aparecen separados. | Revisión de contenido realizada; evaluación con personas usuarias pendiente. |
| N-E05 | Jerarquía de títulos, texto de al menos 1rem, controles de al menos 44px y diseños adaptados a PC y móvil. | Comprobación estática de CSS y dimensiones; zoom, desbordamiento y foco en navegador pendiente. |
| RF01 | La navegación y la página Inicio proporcionan acceso a los módulos. | Parcial: Test y Huella siguen pendientes; la base ofrece acceso, no una implementación funcional de todos los módulos. |

## Fuentes externas revisadas

Se comprobaron páginas oficiales de Google y X el 3 de noviembre de 2026 para validar que los enlaces de ayuda existen y corresponden al tema de cada guía. Las instrucciones de la aplicación se mantienen generales porque las páginas de ayuda y sus controles pueden cambiar. Los enlaces de servicio son ejemplos, no una recomendación de usar esas plataformas.

## Cambios respecto al prototipo v1.0

La memoria de la práctica 1 (apartado 8.4) registra para Limpieza un listado móvil y cobertura parcial de RF05–RF06; señala que faltaban la versión PC y la guía abierta. La v2.0 añade una distribución adaptable, búsqueda y filtros, detalles con pasos y ejemplos, enlaces externos, distinción explícita entre tipos de acción y retorno visible. Son cambios de esta versión; no se atribuyen a las capturas anteriores.

## Comprobaciones realizadas en esta sesión (3/11/2026)

- **JavaScript:** `node --check assets/js/limpieza.js` terminó sin errores de sintaxis.
- **Recorrido funcional simulado:** un pequeño arnés Node.js con DOM simulado comprobó las cinco tarjetas, búsqueda en mayúsculas y sin tilde, búsqueda combinada con situaciones seleccionadas, estado sin resultados, restablecimiento, apertura y acceso directo a un detalle, tipo de acción, pasos, ejemplo, enlace oficial, foco al título, botón Atrás, retorno visible y conservación del filtro y del foco. Esta prueba verifica la lógica generada, no sustituye una prueba en un navegador real.
- **Estructura HTML estática:** las cinco páginas tienen `lang="es"`, un `h1`, un único `aria-current="page"`, identificadores únicos, imágenes con `alt` y referencias locales existentes.
- **Contraste:** cálculo local de 19 pares de color usados en texto, estados y límites. Todos los pares calculados superan 4,5:1 para texto normal; los límites de controles superan 3:1. Ejemplos: texto principal/fondo 17,06:1; texto secundario/fondo 7,24:1; morado/blanco 8,98:1; borde de control/superficie 4,76:1. No se ejecutó un validador externo.
- **Ayuda externa:** se abrieron páginas oficiales de Google y X para verificar que los enlaces incluidos corresponden al cierre de cuenta, privacidad, eliminación de actividad, publicaciones y datos de cuenta.
- **Servidor local:** el servidor estático se pudo iniciar, pero la solicitud HTTP local quedó bloqueada por los permisos de red del entorno. La ventana de Chrome ya abierta tampoco se pudo usar: el control del navegador se detuvo al no poder confirmar con seguridad su dirección actual.

## Pendiente

- Revisión visual y funcional en un navegador real a 320 px, 375 px y PC; zoom real al 200 %; teclado completo; consola y solicitudes HTTP de recursos.
- WAVE, validador externo de contraste, validador HTML, lectores de pantalla y evaluación con personas usuarias. No se afirma haberlos ejecutado.
- Revisión del contenido por el equipo.


