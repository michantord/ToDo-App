import React from 'react';
import Link from 'next/link';
import { loginController } from '@/controllers/authController';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) {
  const { error } = await searchParams;

  return (
    <main className="container">
      <h1>Iniciar Sesión</h1>
      <p>Por favor ingresa para poder editar las tareas.</p>

      {error && (
        <div style={{ color: 'white', backgroundColor: '#dc3545', padding: '10px', marginBottom: '15px', borderRadius: '4px' }}>
          Usuario o contraseña incorrectos.
        </div>
      )}

      <form action={loginController}>
        <div>
          <label htmlFor="username">Usuario:</label>
          <input type="text" name="username" id="username" placeholder="Michelle" required />
        </div>
        
        <div>
          <label htmlFor="password">Contraseña:</label>
          <input type="password" name="password" id="password" required />
        </div>

        <button type="submit" style={{ width: '100%', padding: '10px' }}>Ingresar</button>
      </form>
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <Link href="/">Volver al listado de tareas</Link>
      </div>
    </main>
  );
}
