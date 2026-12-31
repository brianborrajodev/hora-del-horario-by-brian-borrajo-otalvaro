# AGENTS.md — Hora del Horario

## Visión del proyecto
**Hora del Horario** será una **aplicación de escritorio** para organizar la rutina diaria de forma simple y visual. La app permitirá planificar horarios, recibir recordatorios y llevar un control de lo realizado durante el día actual.

El objetivo es ofrecer una experiencia local, rápida y confiable: la información del usuario se guarda en su propio equipo y las funciones principales deben funcionar sin depender de servicios externos.

## Objetivo del producto
Ayudar al usuario a:
- Estructurar su semana con un horario claro.
- Recordar tareas importantes en el momento exacto.
- Marcar y revisar lo que ya completó durante el día en curso.

## Funcionalidades principales

### 1. Horarios (planificación semanal)
- Crear y editar un horario semanal (días y franjas/horas).
- Permitir agregar, modificar y eliminar actividades en cada bloque.
- Ajustar la cantidad de horas/franjas del horario según la necesidad del usuario.
- Mantener una interfaz clara, tipo tabla, fácil de leer y editar.

### 2. Almacenamiento local
- Toda la información debe persistir **localmente** en el dispositivo del usuario.
- El horario, las tareas, su configuración de hora y el estado del checklist deben conservarse entre sesiones.
- No se debe perder información al cerrar y volver a abrir la aplicación.
- Cualquier cambio relevante debe guardarse de forma automática o con un flujo de guardado explícito y confiable.
- No enviar datos personales a servidores externos.

### 3. Notificaciones de tareas
- El usuario podrá configurar tareas con una **hora específica**.
- La aplicación debe mostrar una **notificación** cuando llegue la hora configurada para una tarea (ej.: “Tarea X”).
- Las notificaciones deben incluir al menos el nombre de la tarea y la hora programada.
- El sistema de notificaciones debe respetar la hora local del equipo.
- Al reabrir la app, las tareas programadas deben seguir vigentes según los datos guardados localmente.

### 4. Checklist del día actual
- Incluir una sección de **checklist** para las cosas hechas durante el día.
- El checklist debe estar asociado al **día en curso** (la fecha actual del usuario al usar la aplicación).
- El usuario podrá:
  - agregar ítems,
  - marcarlos como completados,
  - desmarcarlos,
  - eliminar ítems si es necesario.
- Al cambiar de día, la vista debe corresponder al nuevo día actual (sin mezclar el progreso de días distintos).
- El progreso del día debe quedar guardado localmente.

## Stack y arquitectura
- **Tipo de app:** Escritorio (Electron).
- **Frontend:** React + TypeScript.
- **Bundler/tooling:** electron-vite.
- **Estructura principal:**
  - `src/main/`: proceso principal de Electron (ventana, ciclo de vida, integraciones nativas).
  - `src/preload/`: puente seguro entre main y renderer.
  - `src/renderer/`: interfaz de usuario (React).

### Guía de implementación
- Mantener la separación de responsabilidades entre `main`, `preload` y `renderer`.
- La lógica de UI vive en `renderer`; las capacidades nativas de escritorio (por ejemplo, notificaciones del sistema o acceso a APIs de Electron) deben exponerse de forma segura a través de `preload`.
- Preferir persistencia local simple y robusta. Si se usa `localStorage`, definir claves y estructuras claras; si se migra a almacenamiento en archivo, hacerlo mediante APIs expuestas desde `main/preload`.
- Evitar acoplar la UI directamente a detalles de plataforma cuando pueda abstraerse.

## Modelo de datos (referencia)
Adaptar según evolucione el proyecto, pero mantener estructuras claras y versionables:

- **Horario:** días, franjas horarias y actividad por celda/bloque.
- **Tarea programada:** `id`, `titulo`, `hora`, `dias`/`fecha` (según diseño), `activa`, `notificadaEn` (opcional).
- **Checklist diario:** `fecha` (YYYY-MM-DD local), lista de ítems con `id`, `texto`, `completado`.

Si cambia la forma de los datos guardados, incluir migración o compatibilidad con datos anteriores cuando sea posible.

## Reglas de UX y comportamiento
- Idioma principal de la interfaz: **español**.
- **Pantalla completa:** todas las páginas/vistas de la aplicación deben ocupar la pantalla completa, sin márgenes exteriores ni áreas vacías alrededor. El contenedor raíz debe llenar todo el ancho y alto disponibles (`100vw` / `100vh` o `100%` de la ventana) y el contenido debe adaptarse al redimensionado. La splash screen conserva su tamaño fijo de diseño y no forma parte de esta regla.
- Interfaz simple, legible y rápida de usar.
- La fecha y hora de referencia son siempre las del **equipo local** del usuario.
- Las acciones de marcar/desmarcar checklist deben reflejarse de inmediato.
- Las notificaciones deben ser útiles y no duplicarse innecesariamente para la misma tarea/hora.
- Conservar la consistencia visual y de interacción con las pantallas existentes.

## Comandos de desarrollo
- Instalar dependencias: `npm install`
- Desarrollo: `npm run dev`
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- Build Windows: `npm run build:win`

## Documentación y ADRs
- Los ADRs (Architecture Decision Records) adicionales **estarán y se crearán en `/docs`**.
- Cada decisión técnica o de producto relevante (persistencia, notificaciones, modelo de datos, empaquetado, etc.) debe documentarse como un ADR en esa carpeta.
- Antes de tomar decisiones grandes, revisar los ADRs existentes en `/docs` (si los hay) para mantener coherencia.

### Diseños visuales de referencia (`/docs/designs`)
Nombres actuales de los archivos SVG (usar siempre estos al referenciarlos):
- `docs/designs/splash-screen-design.svg` — pantalla de carga (de aquí se derivan `resources/splash-art.svg` y `resources/splash-wheel.svg`).
- `docs/designs/home-page-design.svg` — página de inicio.
- `docs/designs/the-schedule-page-initial-design.svg` — vista inicial del horario.
- `docs/designs/saved-schedules-page-design.svg` — horarios guardados.
- `docs/designs/settings-page-design.svg` — configuración.

## Convenciones para agentes
- Antes de cambiar código, revisar los archivos relacionados para mantener el estilo y la estructura existentes.
- No eliminar ni sobrescribir trabajo del usuario sin verificar.
- Preferir cambios pequeños, claros y coherentes con la arquitectura Electron + React.
- Al agregar persistencia local, documentar la clave/formato y contemplar compatibilidad con datos previos.
- Al implementar notificaciones, validar el caso de tareas programadas, reinicio de la app y evitación de duplicados.
- Al implementar el checklist diario, usar la fecha local actual como referencia y evitar mezclar días.
- Ejecutar `npm run typecheck` (y lint cuando aplique) después de cambios relevantes.
