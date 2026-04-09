'use server'

import { TaskModel } from '@/models/TaskModel';
import { revalidatePath } from 'next/cache';

// Obtener Tareas (Uso en Server Components o directo)
export async function getTasksController() {
  return await TaskModel.getAll();
}

// Controller Action para crear tarea
export async function createTaskController(formData: FormData) {
  const title = formData.get('title') as string;
  
  if (!title || title.trim() === '') {
    return;
  }
  
  await TaskModel.create(title.trim());
  revalidatePath('/tasks'); // Refresca la vista
}

// Controller Action para actualizar estado
export async function toggleTaskController(id: string, completed: boolean) {
  await TaskModel.update(id, { completed });
  revalidatePath('/tasks');
}

// Controller Action para eliminar tarea
export async function deleteTaskController(id: string) {
  await TaskModel.delete(id);
  revalidatePath('/tasks');
}
