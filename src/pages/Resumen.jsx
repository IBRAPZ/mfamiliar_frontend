import React, { useEffect, useState } from "react";
import { obtenerUsuarioPorId } from "../api/usuarios";
import TarjetaPerfil from "../components/TarjetaPerfil";
import AlertRendimiento from "../components/AlertRendimiento";

export default function Resumen() {
  const [estudiante, setEstudiante] = useState(null);

  useEffect(() => {
    const estudianteId = localStorage.getItem("estudianteId");
    if (estudianteId) {
      obtenerUsuarioPorId(estudianteId)
        .then(setEstudiante)
        .catch(console.error);
    }
  }, []);

  if (!estudiante) return <p>Cargando estudiante...</p>;

  return (
    <div>
      <h2 className="text-2xl mb-4">Resumen Académico</h2>
      <TarjetaPerfil est={estudiante} />
      <div className="mt-3">
        <AlertRendimiento est={estudiante} />
      </div>
    </div>
  );
}
