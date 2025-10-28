import React from 'react';

export default function TarjetaPerfil({est}){
  if(!est) return null;
  let materias = [];
  try{ materias = JSON.parse(est.materias || '[]'); }catch(e){ materias = []; }
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-2xl font-semibold">{est.nombre}</h3>
      <div className="text-sm text-gray-600">Documento: {est.documento || '—'} • Grado: {est.grado || '—'}</div>
      <p className="mt-2"><strong>Promedio:</strong> {est.promedio ?? '—'}</p>
      <p className="mt-2">{est.resumenAcademico || 'No hay resumen académico.'}</p>
      <div className="mt-4">
        <h4 className="font-semibold">Materias</h4>
        <ul className="list-disc ml-5">
          {materias.map((m, i) => (
            <li key={i}>{m.nombre} — Nota: {m.nota} {m.recomendacion ? `(${m.recomendacion})` : ''}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
