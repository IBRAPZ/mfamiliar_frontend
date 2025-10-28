import React from 'react';

export default function AlertRendimiento({est}){
  if(!est) return null;
  const p = est.promedio;
  if(p == null) return null;
  if(p < 2.5) return <div className="p-3 bg-red-50 border border-red-200 rounded">⚠️ Rendimiento crítico: {p}</div>;
  if(p < 3.5) return <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">🔔 Rendimiento bajo: {p}</div>;
  return null;
}
