import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Registro from '../pages/Registro';
import Perfil from '../pages/Perfil';
import Resumen from '../pages/Resumen';

export default function Rutas(){ return (
  <Routes>
    <Route path='/' element={<Login/>} />
    <Route path='/registro' element={<Registro/>} />
    <Route path='/perfil' element={<Perfil/>} />
    <Route path='/resumen' element={<Resumen/>} />
  </Routes>
); }
