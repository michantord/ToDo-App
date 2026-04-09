export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// Usamos el objeto global de node para que la data "en memoria"
// no se reinicie cada vez que Next.js hace hot-reload en desarrollo.
declare global {
  var __tasksBase: Task[] | undefined;
}

if (!global.__tasksBase) {
  global.__tasksBase = [
    { id: '1', title: 'Diseñar la base del MVC', completed: true, createdAt: new Date().toISOString() },
    { id: '2', title: 'Configurar el controlador de autenticación', completed: false, createdAt: new Date().toISOString() },
    { id: '3', title: 'Crear estilos atractivos con CSS', completed: false, createdAt: new Date().toISOString() },
  ];
}

export class TaskModel {
  static async getAll(): Promise<Task[]> {
    return global.__tasksBase || [];
  }

  static async getById(id: string): Promise<Task | undefined> {
    return (global.__tasksBase || []).find(t => t.id === id);
  }

  static async create(title: string): Promise<Task> {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    global.__tasksBase = [...(global.__tasksBase || []), newTask];
    return newTask;
  }

  static async update(id: string, updates: Partial<Task>): Promise<Task | null> {
    const index = (global.__tasksBase || []).findIndex(t => t.id === id);
    if (index === -1) return null;

    const task = (global.__tasksBase || [])[index];
    const updatedTask = { ...task, ...updates };
    global.__tasksBase![index] = updatedTask;
    return updatedTask;
  }

  static async delete(id: string): Promise<boolean> {
    const initialLength = (global.__tasksBase || []).length;
    global.__tasksBase = (global.__tasksBase || []).filter(t => t.id !== id);
    return global.__tasksBase.length < initialLength;
  }
}
