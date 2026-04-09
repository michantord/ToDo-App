import Link from 'next/link';
import { getTasksController, createTaskController, toggleTaskController, deleteTaskController } from '@/controllers/taskController';
import { logoutController } from '@/controllers/authController';

export default async function TasksPage() {
  const tasks = await getTasksController();

  return (
    <div className="container">
      <header className="flex-between">
        <h1>Edición de Tareas (CRUD)</h1>
        <form action={logoutController}>
          <button type="submit" style={{ backgroundColor: '#6c757d' }}>Cerrar Sesión</button>
        </form>
      </header>

      <section style={{ marginTop: '20px' }}>
        <h2>Agregar Tarea</h2>
        <form action={createTaskController} style={{ display: 'flex', gap: '10px' }}>
          <input type="text" name="title" placeholder="Escribe la tarea..." required style={{ margin: 0, flex: 1 }} />
          <button type="submit">Guardar</button>
        </form>
      </section>

      <section>
        <h2>Tus Tareas</h2>
        <ul className="task-list">
          {tasks.length === 0 && <li>No tienes tareas pendientes.</li>}
          {tasks.map(task => {
            const toggleAction = toggleTaskController.bind(null, task.id, !task.completed);
            const deleteAction = deleteTaskController.bind(null, task.id);

            return (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <span>{task.title}</span>
                <div style={{ display: 'flex' }}>
                  <form action={toggleAction}>
                    <button type="submit">
                      {task.completed ? 'Desmarcar' : 'Completar'}
                    </button>
                  </form>
                  <form action={deleteAction}>
                    <button type="submit" className="delete-btn">
                      Eliminar
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Link href="/" className="button-link" style={{ backgroundColor: '#17a2b8' }}>
        Volver al Inicio
      </Link>
    </div>
  );
}
