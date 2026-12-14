# PetCare — MVP funcional de reservas veterinarias

Proyecto académico individual de **Análisis y Diseño de Sistemas** (Ingeniería de Software, IBERO). Continuación de las Actividades 1 y 2. **Versión 1.0 — Unidad 3**.

## Funcionalidad principal operativa

El usuario puede:
1. Registrar mascotas (nombre, especie y edad opcional).
2. Seleccionar una mascota, un servicio, una fecha y una hora.
3. Guardar una **solicitud de cita de demostración**.
4. Consultar reservas registradas, incluso al recargar la página.
5. Cancelar una solicitud guardada.

**Persistencia:** el navegador guarda mascotas y reservas en `localStorage`; cumple el criterio de manejo/persistencia de datos en un MVP académico sin backend. La información no se comparte entre usuarios o dispositivos y puede desaparecer al limpiar los datos del navegador.

**Validaciones:** campos obligatorios, mascota existente, fecha y hora futuras, bloqueo de solicitudes duplicadas para la misma mascota a igual fecha/hora, control de errores del almacenamiento. Las tarjetas de servicio llevan directamente al formulario con la opción preseleccionada.

## Demostración y limitaciones

**No es un sistema de reservas real.** Las reservas no se envían a clínicas, no son turnos confirmados y los centros indicados son ficticios. La sección Especialistas es orientativa y **no afirma tener disponibilidad real**. Urgencias permanece visible, ofrece información general y un enlace externo de búsqueda; PetCare no atiende emergencias.

No implementa autenticación, historiales clínicos reales, carrito/pagos, backend, sincronización en la nube ni conexión a bases de datos. No introduzcas datos clínicos ni información personal sensible en el prototipo.

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la interfaz |
| CSS3 | UI Kit, adaptabilidad, accesibilidad y diseño responsive |
| JavaScript | Eventos, validaciones, actualización de vistas y lógica de reservas |
| `localStorage` | Persistencia básica de mascotas y solicitudes en el navegador |

No usa bibliotecas externas ni requiere instalación de dependencias.

## Ejecutar el proyecto

1. Descarga/clona el repositorio.
2. Abre `index.html` en Chrome, Firefox, Edge o un navegador moderno.
3. En **Mis mascotas**, agrega una mascota de prueba o usa las dos precargadas: Luna y Max.
4. En **Citas y reservas**, selecciona mascota, servicio, fecha y hora futuras y pulsa **Guardar solicitud de cita**.
5. Comprueba que aparece la confirmación y que la solicitud se muestra en **Mis citas registradas**.
6. Recarga la página. La reserva debe continuar allí.
7. Pulsa **Cancelar cita** y confirma. El estado debe cambiar a **Cancelada** y persistir tras recargar.

También se puede publicar como sitio estático con **GitHub Pages**: Settings → Pages → Deploy from a branch → main / (root) → Save. Verifica el enlace generado antes de compartirlo.

## Estructura

```text
PetCare-MVP/
├── index.html     # Interfaz principal
├── styles.css     # Estilos, UI Kit y responsive
├── app.js         # Lógica, validaciones y persistencia
├── README.md      # Documentación del repositorio
├── PRUEBAS.md     # Casos de prueba para registrar resultados
└── .gitignore
```

## Relación con Design Thinking

- **Urgencias:** acceso destacado, sin login, atendiendo a necesidad crítica de acceso rápido.
- **Martha:** menos pasos, textos legibles e instrucciones simples para usuarios con dificultades de navegación.
- **Liliana:** especialistas por especie, con aviso claro de que disponibilidad real aún no está conectada.
- **Daniel:** colores y jerarquía visual coherentes con el prototipo anterior.

## Control de versiones

Se propone mantener el primer commit de la Actividad 2 y añadir otro commit: `feat: MVP funcional de reservas con localStorage`. Este repositorio sirve como evidencia del proceso y debe conservar ambos estados en el historial.

## Próximas tareas

- Probar el **MVP funcional** con usuarios objetivo; **no reutilizar** automáticamente las respuestas obtenidas en pruebas del prototipo visual.
- Actualizar User Flow y Customer Journey según el funcionamiento real.
- Preparar manual de usuario, retrospectiva, backlog, vídeo explicativo y documentación consolidada.
- Considerar un backend y almacenamiento central en fases futuras, si se requiere un sistema real multiusuario.

**Autoría:** proyecto universitario individual.

## Evidencias visuales y pruebas

- `evidencias/01_inicio.png`: vista de inicio en escritorio.
- `evidencias/02_reserva_registrada.png`: listado de reservas tras crear una solicitud.
- `evidencias/03_movil.png`: navegación de inicio en pantalla móvil.
- `PRUEBAS.md`: casos de prueba y resultados de verificación técnica inicial, con sus limitaciones declaradas.
