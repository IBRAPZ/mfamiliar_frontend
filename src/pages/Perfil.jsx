import React,{useEffect,useState} from 'react';
import { obtenerFamiliares } from '../api/familiares';
import { obtenerUsuarioPorId } from '../api/usuarios';
import TarjetaPerfil from '../components/TarjetaPerfil';
import AlertRendimiento from '../components/AlertRendimiento';

export default function Perfil(){
  const [familiares,setFamiliares]=useState([]);
  const [est,setEst]=useState(null);

  useEffect(()=>{
    async function load(){
      try{
        const fs = await obtenerFamiliares();
        setFamiliares(fs);
        const uid = localStorage.getItem('usuarioId');
        if(uid){
          const u = await obtenerUsuarioPorId(uid);
          setEst(u);
        }
      }catch(e){ console.error(e); }
    }
    load();
  },[]);

  return (
    <div>
      <h2 className="text-2xl mb-4">Perfil Familiar</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {familiares.map(f=>(
          <div key={f.id} className="p-4 bg-white rounded shadow">
            <strong>{f.nombre}</strong>
            <div className="text-sm text-gray-600">{f.parentesco}</div>
            <div className="text-sm">{f.correo}</div>
          </div>
        ))}
      </div>
      {est && <div className="mt-6"><TarjetaPerfil est={est} /><div className="mt-3"><AlertRendimiento est={est} /></div></div>}
    </div>
  )
}
