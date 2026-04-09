'use server'

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginController(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  // Credenciales requeridas por el usuario
  if (username === 'Michelle' && password === '1471288') {
    const cookieStore = await cookies();
    // Simulamos un JWT guardando algo en la cookie
    cookieStore.set('session', 'mock-jwt-token-valido', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 semana
      path: '/'
    });
    // Redirigir a la vista de tareas después de login exitoso
    redirect('/tasks');
  } else {
    // Si falla, regresamos al login
    redirect('/login?error=1');
  }
}

export async function logoutController() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  redirect('/login');
}
