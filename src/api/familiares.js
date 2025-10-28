import api from './api';
export async function obtenerFamiliares(){ const r = await api.get('/familiares'); return r.data; }
export async function crearFamiliar(f){ const r = await api.post('/familiares', f); return r.data; }
