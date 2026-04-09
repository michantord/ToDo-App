import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export default async function proxy(request: NextRequest) {
  const session = request.cookies.get('session');
  const pathname = request.nextUrl.pathname;
  
  // Proteger la sección /tasks (solo para autenticados)
  if (pathname.startsWith('/tasks')) {
    if (!session) {
      // Redirigir al login si no tiene sesión
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Si está en login y ya tiene sesión, mandarlo a tasks
  if (pathname === '/login') {
    if (session) {
      return NextResponse.redirect(new URL('/tasks', request.url));
    }
  }

  // La página principal ('/') ahora es accesible para todos
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
