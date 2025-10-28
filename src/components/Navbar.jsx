import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn } from '../utils/auth';

export default function Navbar() {
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem('usuarioId');
    localStorage.removeItem('role');
    nav('/');
  };

  const logged = isLoggedIn();

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
        <div className="text-lg font-semibold">Módulo Familiar</div>
        <div className="space-x-4">
          {logged && (
            <>
              <Link to="/perfil" className="text-blue-600">Perfil</Link>
              <Link to="/resumen" className="text-blue-600">Resumen</Link>
              <button onClick={logout} className="ml-2 px-3 py-1 bg-red-500 text-white rounded">Salir</button>
            </>
          )}
          {!logged && <Link to="/registro" className="text-blue-600">Registrar</Link>}
        </div>
      </div>
    </nav>
  );
}
