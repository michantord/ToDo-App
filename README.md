# ToDo App - Proyecto MVC con Next.js

Para esta tarea construí un ToDo App pero con la peculiaridad de que tu ves mis tareas pero si quieres editaralas, necesitarías credenciales. Utilicé Next.js, React y TypeScript.

## Descripción

Es una aplicación de Lista de Tareas (To-Do List) básica que presenta dos partes principales:
1. **Página de Inicio (Pública):** Muestra todas las tareas guardadas del servidor en modo sólo-lectura.
2. **Sección de Edición (Ruta Protegida ` /tasks `):** Es donde se hacen todas las operaciones del **CRUD** (Crear Tareas, Marcar como completadas y Eliminar Tareas). A esta sección no se puede entrar sin inciar sesión antes.

## Estructura MVC en el código

Organicé los carpetas para adaptar la estructura natural de la web en el esquema Controlador-Modelo-Vista:

- **Modelo (`src/models/TaskModel.ts`):** Definí las clases y las funciones para buscar, guardar, editar y borrar de la "Base de Datos en Memoria". Totalmente separadado del diseño web.
- **Vista (`src/app/`):** Construí las interfaces de usuario de React (las páginas de `/login`, el index, los botones) usando en su mayoría HTML y una hoja de estilos muy sencilla (`globals.css`).
- **Controlador (`src/controllers/` y `src/proxy.ts`):** Los puentes. Las interacciones con los botones en el cliente se comunican con los controladores (`authController`, `taskController`) los cuales hacen validaciones antes de pedirle cambios al Modelo y avisan a la Vista que debe repintarse. Y el proxy se asegura que si no estás logeado, te regrese.

## ¿Cómo correr el proyecto localmente?

Si quieres probar la aplicación, asegúrate de tener descargado Node.js.

1. Abre tu terminal en la ruta de este proyecto.
2. Descarga las dependencias con:
   ```bash
   npm install
   ```
3. Ejecuta el servidor local:
   ```bash
   npm run dev
   ```
4. Abre tu navegador y ve a `http://localhost:3000`

## Credenciales para Editar

Para poder entrar al botón de "Editar Tareas" o visitar las rutas que están protegidas, usa estos accesos en el Login:

- **Usuario:** Michelle
- **Contraseña:** 1471288
