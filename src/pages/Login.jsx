import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login, obtenerUsuarioPorId } from "../api/usuarios";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(correo, contraseña);
      localStorage.setItem("usuarioId", user.id);
      localStorage.setItem("role", user.rol);

      if (user.rol === "Familiar") {
        // Obtener estudiante asociado
        const estudiante = await obtenerUsuarioPorId(user.usuarioAsociadoId);
        localStorage.setItem("estudianteId", estudiante.id);
      }

      navigate("/resumen");
    } catch (err) {
      console.error(err);
      setError("Credenciales inválidas o error servidor");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl mb-4">Iniciar sesión</h2>
        <form onSubmit={submit} className="space-y-3">
          <input
            className="w-full p-2 border rounded"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
          <input
            className="w-full p-2 border rounded"
            type="password"
            placeholder="Contraseña"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            required
          />
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded">
            Ingresar
          </button>
          {error && <p className="text-red-600">{error}</p>}
        </form>
      </div>
    </div>
  );
}
