import React, { useState } from "react";
import { crearUsuario } from "../api/usuarios";
import { useNavigate } from "react-router-dom";

export default function Registro() {
  const navigate = useNavigate();

  const [formEstudiante, setFormEstudiante] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
    estado: "Activo",
    grado: "",
    promedio: "",
    resumenAcademico: "",
    materias: [],
  });

  const [formFamiliar, setFormFamiliar] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
  });

  const [materias, setMaterias] = useState([{ nombre: "", nota: "" }]);
  const [msg, setMsg] = useState(null);

  const handleMateriaChange = (index, field, value) => {
    const nuevasMaterias = [...materias];
    nuevasMaterias[index][field] = value;
    setMaterias(nuevasMaterias);
  };

  const agregarMateria = () => setMaterias([...materias, { nombre: "", nota: "" }]);
  const eliminarMateria = (index) => setMaterias(materias.filter((_, i) => i !== index));

  const handleChangeEstudiante = (e) => {
    setFormEstudiante({ ...formEstudiante, [e.target.name]: e.target.value });
  };

  const handleChangeFamiliar = (e) => {
    setFormFamiliar({ ...formFamiliar, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      // 1️⃣ Crear familiar primero
      const familiarPayload = { ...formFamiliar, rol: "Familiar", estado: "Activo" };
      const familiarCreado = await crearUsuario(familiarPayload);
      const familiarId = familiarCreado.id; // importante: obtener ID

      // 2️⃣ Crear estudiante con el familiar asociado
      const estudiantePayload = {
        ...formEstudiante,
        rol: "Estudiante",
        estado: "Activo",
        materias: materias.length ? JSON.stringify(materias.filter(m => m.nombre && m.nota)) : "",
        familiar: { id: familiarId }, // asociamos el familiar existente
      };

      await crearUsuario(estudiantePayload);

      setMsg("✅ Estudiante y familiar registrados correctamente");

      // Reset
      setFormEstudiante({
        nombre: "",
        correo: "",
        contraseña: "",
        estado: "Activo",
        grado: "",
        promedio: "",
        resumenAcademico: "",
        materias: [],
      });
      setFormFamiliar({ nombre: "", correo: "", contraseña: "" });
      setMaterias([{ nombre: "", nota: "" }]);

      setTimeout(() => navigate("/"), 1500);

    } catch (err) {
      console.error(err);
      setMsg("❌ Error al crear usuario: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          Registro de Estudiante y Familiar
        </h2>

        <form onSubmit={submit} className="space-y-4">

          {/* 🧑‍🎓 Datos del estudiante */}
          <div className="grid grid-cols-2 gap-3">
            <input className="p-2 border rounded" placeholder="Nombre del estudiante" name="nombre" value={formEstudiante.nombre} onChange={handleChangeEstudiante} required />
            <input className="p-2 border rounded" placeholder="Correo" name="correo" type="email" value={formEstudiante.correo} onChange={handleChangeEstudiante} required />
            <input className="p-2 border rounded" placeholder="Contraseña" name="contraseña" type="password" value={formEstudiante.contraseña} onChange={handleChangeEstudiante} required />
            <input className="p-2 border rounded" placeholder="Grado" name="grado" value={formEstudiante.grado} onChange={handleChangeEstudiante} />
            <input className="p-2 border rounded" placeholder="Promedio" name="promedio" type="number" step="0.1" value={formEstudiante.promedio} onChange={handleChangeEstudiante} />
          </div>

          <textarea className="w-full p-2 border rounded" placeholder="Resumen académico" name="resumenAcademico" value={formEstudiante.resumenAcademico} onChange={handleChangeEstudiante} />

          {/* Materias */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="text-lg font-medium mb-2">Materias</h3>
            {materias.map((m, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input className="flex-1 p-2 border rounded" placeholder="Nombre" value={m.nombre} onChange={e => handleMateriaChange(i, "nombre", e.target.value)} />
                <input className="w-24 p-2 border rounded" placeholder="Nota" type="number" step="0.1" value={m.nota} onChange={e => handleMateriaChange(i, "nota", e.target.value)} />
                <button type="button" onClick={() => eliminarMateria(i)} className="text-red-600">✕</button>
              </div>
            ))}
            <button type="button" onClick={agregarMateria} className="text-blue-600 hover:underline text-sm mt-1">+ Agregar materia</button>
          </div>

          {/* 👨‍👩‍👦 Datos del familiar */}
          <div className="bg-gray-50 p-4 rounded-md mt-4">
            <h3 className="font-semibold mb-2">Datos del familiar</h3>
            <input className="p-2 border rounded mb-2 w-full" placeholder="Nombre del familiar" name="nombre" value={formFamiliar.nombre} onChange={handleChangeFamiliar} />
            <input className="p-2 border rounded mb-2 w-full" placeholder="Correo del familiar" name="correo" value={formFamiliar.correo} onChange={handleChangeFamiliar} />
            <input className="p-2 border rounded mb-2 w-full" placeholder="Contraseña del familiar" name="contraseña" type="password" value={formFamiliar.contraseña} onChange={handleChangeFamiliar} />
          </div>

          <button className="w-full bg-green-600 hover:bg-green-700 text-white p-2 rounded transition" type="submit">Registrar</button>
        </form>

        {msg && <p className="mt-4 text-center text-sm text-gray-700 bg-gray-100 p-2 rounded">{msg}</p>}
      </div>
    </div>
  );
}
