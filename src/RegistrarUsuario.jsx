import React, { useState } from 'react';
import axios from 'axios';

export default function RegistrarUsuario() {
  const [form, setForm] = useState({ nombre: '', correo: '', contraseña: '', rol: 'empleado' });
  const [mensaje, setMensaje] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/auth/registro', form);
      setMensaje('Usuario creado correctamente');
    } catch {
      setMensaje('Error al crear el usuario');
    }
  };

  return (
    <div className="container mt-5 text-white">
      <h3>Registrar nuevo usuario</h3>
      {mensaje && <div className="alert alert-info">{mensaje}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" name="nombre" placeholder="Nombre" onChange={handleChange} required />
        <input className="form-control mb-2" type="email" name="correo" placeholder="Correo" onChange={handleChange} required />
        <input className="form-control mb-2" type="password" name="contraseña" placeholder="Contraseña" onChange={handleChange} required />
        <select className="form-select mb-2" name="rol" onChange={handleChange}>
          <option value="empleado">Empleado</option>
          <option value="encargado">Encargado</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-success">Registrar</button>
      </form>
    </div>
  );
}
