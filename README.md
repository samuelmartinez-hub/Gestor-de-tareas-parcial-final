# Gestor de tareas

Aplicación web hecha con **React + Vite** que carga una lista de tareas desde una API pública (JSONPlaceholder), permite filtrarlas por estado, cambiar su estado y ver contadores.

## Descripción funcional
- Carga las tareas de forma asíncrona (`fetch` + `async/await`).
- Muestra los estados de la interfaz: **cargando**, **error**, **sin datos** y **datos cargados**.
- Filtra por: Todas, Pendientes, Completadas.
- Permite marcar una tarea como completada o pendiente.
- Muestra contadores: total, pendientes y completadas.
- Botón "Recargar" para volver a pedir los datos.
- Diseño responsive.

## Tecnologías usadas
- React 18
- Vite
- JavaScript (ES6+)
- CSS
- API: https://jsonplaceholder.typicode.com/todos
- Git / GitHub

## Estructura del proyecto
```
src/
├── assets/       estilos.css
├── components/   Contadores, Filtros, ListaTareas, TareaItem, Mensaje
├── services/     tareasService.js (consumo de la API)
├── views/        TareasView.jsx (vista principal, maneja los estados)
├── App.jsx
└── main.jsx
```

## Instalación y ejecución
Requisitos: tener instalado [Node.js](https://nodejs.org) (versión 18 o superior).

```bash
npm install
npm run dev
```
Luego abrir la dirección que aparece en la terminal 
Para generar la versión de producción:
```bash
npm run build
```

## Autores
- Nashely Turizo Villarreal - 0192761
- Samuel Martínez Bayona - 0192703

Asignatura: Desarrollo de Aplicaciones Web.
