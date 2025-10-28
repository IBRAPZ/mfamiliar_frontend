// src/utils/auth.js
export const isLoggedIn = () => {
  return !!localStorage.getItem('usuarioId'); // Devuelve true si hay sesión
};
