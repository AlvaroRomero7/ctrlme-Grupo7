# Capturas del prototipo v3.0

Capturas **reales** generadas (y regeneradas en el cierre de v3.0) el 19/11/2026 con `docs/pruebas/capturas.mjs`: Google Chrome sin interfaz sobre el servidor local. Cada estado se prepara con datos ficticios en el almacenamiento local de un perfil temporal y con clics sobre la propia interfaz. Las capturas muestran lo que se ve en pantalla.

- `web/`: 1280 × 900 px.
- `movil/`: 375 × 812 px (emulación móvil, densidad 2).

Para regenerarlas, con el servidor en marcha:

```bash
node docs/pruebas/capturas.mjs
```

## Estados capturados

| Archivo | Pantalla y estado | Requisito que ilustra |
|---|---|---|
| `01-inicio` | Inicio sin datos: acción recomendada «Empezar el test» | U01, A01 |
| `02-inicio-test-empezado` | Inicio con el Test a medias: «Continuar el test» | U01 |
| `03-test-bienvenida` | Test, antes de empezar: «Cómo funciona» y preguntas obligatorias | A05 |
| `04-test-pregunta-mapa` | Pregunta 4 (en móvil se ve la parte superior; el mapa está debajo, en web se ve más) | U03 |
| `05-test-revision-pendientes` | Revisión con preguntas pendientes y mensaje al pedir el resultado | U03 |
| `06-test-resultados` | Resultado con «Has completado el test», colores semánticos y prioridades con texto y ●●● | A04, U08 |
| `07-aprender-listado` | Listado de guías | — |
| `08-aprender-filtros-activos` | «Filtros activos» y «Quitar búsqueda y filtros» | P04 |
| `09-aprender-sin-resultados` | Sin resultados y «Mostrar todas las guías» | — |
| `10-aprender-guia-desde-test` | Guía abierta desde el Test: «Volver a mis resultados del test» e índice | U02, A05 |
| `11-huella-con-datos` | Huella: búsqueda, filtros y recuento | P01 |
| `12-huella-busqueda` | Búsqueda «excursion» (sin tilde) con 1 resultado | P01 |
| `13-huella-sin-coincidencias` | Búsqueda + filtro sin coincidencias | P01 |
| `14-limpieza-listado-situacion` | Situación elegida (dirección `?sit=cuentas`) | P05, W01 |
| `15-limpieza-detalle` | Detalle con «Resumen» e índice | P06, A05 |
| `16-inicio-tema-oscuro` | Inicio, tema oscuro | A02 |
| `17-huella-tema-oscuro` | Huella, tema oscuro | A02, A03 |
| `18-test-resultados-tema-oscuro` | Resultados del Test, tema oscuro | A04 |
| `19-aprender-ingles` | Aprender en inglés | Idiomas |
| `20-aprender-texto-muy-grande` | Texto «Muy grande»: navegación apilada en móvil | P07 |
| `21-preferencias-abiertas` | Panel de preferencias abierto | W02 |
| `22-aprender-guia-sin-leer` | Final de una guía con «Marcar como leída» (antes) | U08 |
| `23-aprender-guia-leida` | Misma guía tras pulsar: «Has completado esta guía» (después) | U08 |
| `24-aprender-de-un-vistazo` | Resumen visual «De un vistazo» de una guía | A07 |
| `25-aprender-listado-guia-leida` | Tarjeta del listado con «✓ Leída» | U08 |
| `26-limpieza-de-un-vistazo` | «De un vistazo: dónde haces cada paso» en una recomendación | A07 |
| `27-limpieza-filtros-sin-elegir` | Filtros de situación: casillas vacías sin seleccionar | W01 |
| `28-limpieza-filtros-elegidos` | Dos situaciones elegidas con ✓ | W01 |
| `29-test-completado` | Resultados tras completar la revisión (el foco está en el mensaje) | U08 |
| `30-foco-marcar-como-leida` | Foco visible (teclado) en «Marcar como leída» | A06 |
| `31-foco-filtro-limpieza` | Foco visible en un filtro de Limpieza no seleccionado | W01, A03 |
| `32-foco-mapa-test` | Foco visible en un botón del mapa de preguntas | A03, U03 |
| `33-foco-filtro-huella-oscuro` | Foco visible en un filtro de Huella, tema oscuro | A03 |
| `34-foco-fase-limpieza` | Foco visible en el enlace de una fase de «De un vistazo» | A07, A03 |

En las capturas `30` a `34`, el foco se obtiene pulsando la tecla Tab de verdad (evento de teclado de Chrome). En la `29`, el foco está en el mensaje de finalización, pero no se dibuja el contorno porque se llegó con clics (el contorno de los elementos que reciben el foco por programa solo se muestra al usar el teclado).

## Estados que conviene capturar a mano

Estos estados necesitan interacción que el script no reproduce, o mostrar el foco, que las capturas automáticas no enseñan:

1. **Lector de pantalla:** el recorrido de `docs/registro-cambios-v3.md` (apartado 6, A06) no se ha hecho; si se hace, capturar o grabar los anuncios.
2. **Test → guía → vuelta (U02):** resultados del Test con el foco visible en el consejo desde el que se abrió la guía, tras pulsar «Volver a mis resultados del test».
3. **Foco de teclado en el índice «En esta guía»** y en «Volver a mis resultados del test» (los demás focos están en las capturas `30` a `34`).
4. **Huella: confirmación de borrado** (diálogo «¿Eliminar «…» de tu huella? … no se puede deshacer») y estado posterior con el mensaje y el foco en el siguiente elemento.
5. **Huella: edición en curso** («Guardar cambios», «Cancelar edición» y mensaje «Estás editando…»).
6. **Test: pregunta en móvil desplazada hasta «Ir a una pregunta»**, con alguna pregunta respondida (✓) y la actual marcada.
7. **Tema «Según el dispositivo»** con el sistema en modo oscuro (Huella era el caso que fallaba en v2.0).
8. **Resultados de WAVE y de CCA de v3.0** de cada pantalla (apartado 9 de la memoria), una vez ejecutados. La lista de pantallas está en `docs/registro-cambios-v3.md`, apartado 8.
9. **Comparación v2.0 / v3.0** de Inicio, resultados del Test y Huella en oscuro: abrir `ctrlme-v2.0.zip` o la etiqueta `v2.0` (`git checkout v2.0`) y capturar las mismas pantallas.
