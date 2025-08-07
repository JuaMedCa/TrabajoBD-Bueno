import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Login from './Login';
import Layout from './Layout';
import Home from './Home';
import AutosForm from './autos';
import Clientes from './clientes';
import RentasForm from './rentas';
import ReparacionesForm from './reparaciones';
import DevolucionesForm from './devoluciones';
import ListaAutosDisponibles from './ListaAutosDisponibles';
import AutosMasRentados from './AutosMasRentados';
import RegistrarUsuario from './RegistrarUsuario'; // solo para admin

export default function App() {
  const [rol, setRol] = useState(localStorage.getItem('rol') || '');

  if (!rol) return <Login onLogin={setRol} />;

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        {/* Todos los roles */}
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/rentas" element={<RentasForm />} />
        <Route path="/devoluciones" element={<DevolucionesForm />} />
        <Route path="/autos-disponibles" element={<ListaAutosDisponibles />} />
        <Route path="/mas-rentados" element={<AutosMasRentados />} />

        {/* Encargado y admin */}
        {(rol === 'encargado' || rol === 'admin') && (
          <>
            <Route path="/autos" element={<AutosForm />} />
            <Route path="/reparaciones" element={<ReparacionesForm />} />
          </>
        )}

        {/* Solo admin */}
        {rol === 'admin' && <Route path="/registrar-usuario" element={<RegistrarUsuario />} />}
      </Route>
    </Routes>
  );
}
