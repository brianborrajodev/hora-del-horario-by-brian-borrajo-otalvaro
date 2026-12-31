# Hora del Horario

**Hora del Horario** es una aplicación de escritorio para organizar la rutina diaria de forma simple y visual. Permite planificar horarios, recibir recordatorios y llevar un control de lo realizado durante el día actual.

> Proyecto construido con Electron, React y TypeScript.

## ¿Qué ofrece la aplicación?

### Horarios semanales
- Crear y editar un horario semanal por días y franjas horarias.
- Agregar, modificar y eliminar actividades en cada bloque.
- Ajustar la cantidad de horas/franjas según la necesidad.
- Visualización clara en formato de tabla.

### Almacenamiento local
- Toda la información se guarda **localmente** en el equipo del usuario.
- El horario, las tareas configuradas y el checklist se conservan entre sesiones.
- No depende de servicios externos ni envía datos personales a servidores.

### Notificaciones de tareas
- Configuración de tareas con una hora específica.
- Notificación al llegar la hora programada (por ejemplo, “Tarea X”).
- Las notificaciones usan la hora local del equipo.
- Las tareas programadas se mantienen al volver a abrir la aplicación.

### Checklist del día actual
- Lista de cosas hechas durante el día en curso.
- Permite agregar ítems, marcarlos como completados, desmarcarlos y eliminarlos.
- El progreso queda asociado a la fecha actual del usuario.
- Al cambiar de día, el checklist corresponde al nuevo día (sin mezclar días anteriores).
- El estado del checklist se guarda localmente.

## Stack tecnológico
- **Escritorio:** Electron
- **UI:** React + TypeScript
- **Tooling:** electron-vite
- **Empaquetado:** electron-builder

## Estructura del proyecto
```txt
src/
  main/       # Proceso principal de Electron
  preload/    # Puente seguro entre main y renderer
  renderer/   # Interfaz React (pantallas y componentes)
docs/         # ADRs y documentación de decisiones (cuando se creen)
```

## Requisitos
- Node.js y npm instalados.

## Instalación
```bash
npm install
```

## Desarrollo
```bash
npm run dev
```

## Comandos útiles
```bash
npm run lint        # Revisión con ESLint
npm run typecheck   # Verificación de tipos (node + web)
npm run format      # Formateo con Prettier
```

## Build
```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux
```

## Documentación
Las decisiones técnicas y de producto (ADRs) se documentarán en la carpeta [`/docs`](./docs).
Los diseños visuales de referencia están en [`docs/designs`](./docs/designs) (`splash-screen-design.svg`, `home-page-design.svg`, `the-schedule-page-initial-design.svg`, `saved-schedules-page-design.svg` y `settings-page-design.svg`).

## Estado del proyecto
La aplicación está en desarrollo. La base actual incluye la estructura de escritorio con Electron + React y la vista de horario; las funcionalidades de notificaciones y checklist diario forman parte del objetivo del producto y se irán incorporando progresivamente.
