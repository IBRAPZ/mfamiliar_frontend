import api from './api';

export async function login(correo, contraseña){
  const resp = await api.post('/usuarios/login', { correo, contraseña });
  return resp.data;
}

export async function crearUsuario(payload){
  const resp = await api.post('/usuarios', payload);
  return resp.data;
}

export async function obtenerUsuarios(){
  const resp = await api.get('/usuarios');
  return resp.data;
}

export async function obtenerUsuarioPorId(id){
  const resp = await api.get('/usuarios/' + id);
  return resp.data;
}
