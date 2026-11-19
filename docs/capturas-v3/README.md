# Capturas del prototipo v3.0

Capturas **reales** generadas el 19/11/2026 con `docs/pruebas/capturas.mjs`: Google Chrome sin interfaz sobre el servidor local. Cada estado se prepara con datos ficticios en el almacenamiento local de un perfil temporal y con clics sobre la propia interfaz. Las capturas muestran lo que se ve en pantalla.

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
| `06-test-resultados` | Resultado con colores semánticos y prioridades con texto y ●●● | A04 |
| `07-aprender-listado` | Listado de guías | — |
| `08-aprender-filtros-activos` | «Filtros activos» y «Quitar búsqueda y filtros» | P04 |
| `09-aprender-sin-resultados` | Sin resultados y «Mostrar todas las guías» | — |
| `10-aprender-guia-desde-test` | Guía abierta desde el Test: «Volver a mis resultados del test» e índice | U02, A05 |
| `11-huella-con-datos` | Huella: búsqueda, filtros y recuento | P01 |
| `12-huella-busqueda` | Búsqueda «excursion» (sin tilde) con 1 resultado | P01 |
| `13-huella-sin-coincidencias` | Búsqueda + filtro sin coincidencias | P01 |
| `14-limpieza-listado-situacion` | Situación elegida (dirección `?sit=cuentas`) | P05 |
| `15-limpieza-detalle` | Detalle con «Resumen» e índice | P06, A05 |
| `16-inicio-tema-oscuro` | Inicio, tema oscuro | A02 |
| `17-huella-tema-oscuro` | Huella, tema oscuro | A02, A03 |
| `18-test-resultados-tema-oscuro` | Resultados del Test, tema oscuro | A04 |
| `19-aprender-ingles` | Aprender en inglés | Idiomas |
| `20-aprender-texto-muy-grande` | Texto «Muy grande»: navegación apilada en móvil | P07 |
| `21-preferencias-abiertas` | Panel de preferencias abierto | — |

## Estados que conviene capturar a mano

Estos estados necesitan interacción que el script no reproduce, o mostrar el foco, que las capturas automáticas no enseñan:

1. **Test → guía → vuelta (U02):** resultados del Test con el foco visible en el consejo desde el que se abrió la guía, tras pulsar «Volver a mis resultados del test».
2. **Foco de teclado:** contorno de foco en un botón del mapa del Test, en un filtro de Huella (tema oscuro) y en el índice «En esta guía».
3. **Huella: confirmación de borrado** (diálogo «¿Eliminar «…» de tu huella? … no se puede deshacer») y estado posterior con el mensaje y el foco en el siguiente elemento.
4. **Huella: edición en curso** («Guardar cambios», «Cancelar edición» y mensaje «Estás editando…»).
5. **Test: pregunta en móvil desplazada hasta «Ir a una pregunta»**, con alguna pregunta respondida (✓) y la actual marcada.
6. **Tema «Según el dispositivo»** con el sistema en modo oscuro (Huella era el caso que fallaba en v2.0).
7. **Resultados de WAVE** de cada pantalla (apartado 9 de la memoria), una vez ejecutado.
8. **Comparación v2.0 / v3.0** de Inicio, resultados del Test y Huella en oscuro: abrir `ctrlme-v2.0.zip` o la etiqueta `v2.0` (`git checkout v2.0`) y capturar las mismas pantallas.
