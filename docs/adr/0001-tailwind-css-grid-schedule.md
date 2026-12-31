# ADR 0001: Tailwind y CSS Grid para la vista del horario

- Estado: Aceptado
- Fecha: 2026-12-30

## Contexto

La vista del horario necesita dos grupos visuales que abarquen varias filas: la columna de horas y el área de días con sus actividades. La estructura HTML de una tabla no permite que un único contenedor agrupe de forma natural todos los elementos de una columna.

## Decisión

Se instala Tailwind CSS 4 con su plugin oficial de Vite para el renderer. La planificación semanal se representa con CSS Grid en React: un grupo para las horas y otro para los siete días y sus actividades.

## Consecuencias

- Los contenedores de horas y días pueden abarcar toda su área sin fondos simulados mediante pseudo-elementos.
- El diseño se adapta al ancho disponible sin una barra de desplazamiento horizontal.
- Los encabezados y las celdas se mantienen como componentes React con sus controles editables y guardado local.
- Tailwind queda disponible para las clases de utilidad de la interfaz; los estilos existentes siguen atendiendo los detalles compartidos y estados específicos.
