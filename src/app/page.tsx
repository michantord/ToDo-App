import Link from 'next/link';
import { getTasksController } from '@/controllers/taskController';

export default async function HomePage() {
  const tasks = await getTasksController();

  return (
    <main className="container">
      <h1>Lista de Tareas (Vista Pública)</h1>
      <p>Bienvenido. Aquí puedes ver las tareas actuales.</p>
      
      <ul className="task-list">
        {tasks.length === 0 && <li>No hay tareas.</li>}
        {tasks.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <span>{task.title} {task.completed ? '(Completada)' : ''}</span>
          </li>
        ))}
      </ul>

      <Link href="/tasks" className="button-link">
        Editar tareas
      </Link>
    </main>
  );
}
