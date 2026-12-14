# Plan de pruebas del MVP PetCare

## Pruebas técnicas a ejecutar

| Caso | Procedimiento | Resultado esperado |
|---|---|---|
| PT-01 | Crear mascota con nombre y especie válidos | Aparece en lista y selector de reservas. |
| PT-02 | Crear cita con todos los campos válidos y fecha futura | Se registra, muestra confirmación y aparece en Mis citas. |
| PT-03 | Recargar la página tras PT-02 | La cita registrada sigue visible. |
| PT-04 | Intentar crear la misma cita para la misma mascota/fecha/hora | No guarda duplicado; muestra aviso. |
| PT-05 | Seleccionar una fecha y hora anteriores al momento actual | No guarda; muestra advertencia. |
| PT-06 | Cancelar una cita registrada y recargar | Se muestra como cancelada y no cuenta como activa. |
| PT-07 | Abrir en pantalla móvil | Se adapta sin desplazamiento horizontal. |
| PT-08 | Ir a Urgencias desde cualquier sección | El acceso está visible y no exige autenticación. |
| PT-09 | Guardar nombre de mascota con caracteres especiales | Se visualiza como texto, sin ejecutar código. |

**Importante:** los resultados técnicos deben registrarse después de realizar la prueba. Estos casos no implican que usuarios finales ya hayan probado el MVP.

## Plantilla de prueba con usuarios reales

| Usuario | Tarea | ¿La completó sin ayuda? | Dificultad observada | Mejora aplicada |
|---|---|---|---|---|
| Daniel | Registrar reserva | Pendiente | Pendiente | Pendiente |
| Liliana | Consultar cita guardada | Pendiente | Pendiente | Pendiente |
| Martha | Cancelar cita | Pendiente | Pendiente | Pendiente |

## Trazabilidad del MVP

- HU: Como tutor de mascota, quiero seleccionar una mascota y reservar un servicio veterinario para gestionar mis citas en un solo lugar.
- Criterios de aceptación: elección de mascota/servicio/fecha/hora; validaciones; guardado persistente; visualización en listado; cancelación.
- Herramientas: HTML, CSS, JavaScript, `localStorage`.
- Limitaciones: no hay clínicas ni horarios verificados, autenticación o backend de producción.

## Verificación técnica automatizada inicial

Se realizaron comprobaciones mediante Chromium y Playwright sobre el HTML, CSS y JavaScript, cargados en un entorno de prueba aislado. Debido a las restricciones de navegación del entorno de ejecución, `localStorage` se sustituyó durante el test por una implementación de prueba con la misma API. Por ello la prueba verifica **la lógica de guardado y rehidratación**, pero no reemplaza la validación posterior del sitio publicado con almacenamiento real.

| Caso | Resultado de la verificación inicial |
|---|---|
| PT-01 | Pasó: alta de mascota y actualización del selector. |
| PT-02 | Pasó: creación de solicitud y confirmación. |
| PT-03 | Pasó en simulación de recarga: restauración desde almacenamiento emulado. |
| PT-04 | Pasó: rechazo de duplicado para misma mascota/fecha/hora. |
| PT-05 | Pasó: rechazo de fecha y hora pasadas. |
| PT-06 | Pasó en simulación: cancelación y mantenimiento del estado. |
| PT-07 | Pasó: vista de 375 px sin desbordamiento horizontal. |
| PT-08 | Pasó: acceso de urgencias visible tanto en escritorio como en móvil. |
| PT-09 | Pasó: nombre con caracteres de HTML se presenta escapado, sin crear etiquetas script. |

Evidencias visuales generadas: `evidencias/01_inicio.png`, `evidencias/02_reserva_registrada.png`, `evidencias/03_movil.png`. **Estas capturas provienen de una prueba técnica, no de pruebas con usuarios reales.**

**Próximo control:** al publicar en GitHub Pages, ejecutar en un navegador real PT-02 → recargar → PT-03; y PT-06 → recargar para confirmar persistencia real.
