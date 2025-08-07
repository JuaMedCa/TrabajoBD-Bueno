import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ onLogin }) {
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:4000/auth/login', { correo, contraseña });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('rol', res.data.rol);
      // Dentro de try del handleLogin:
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('rol', res.data.rol);
    localStorage.setItem('nombre', res.data.nombre); // 👈 Guardamos el nombre
onLogin(res.data.rol);

      onLogin(res.data.rol);
    } catch (err) {
      setError('Credenciales inválidas');
    }
  };

  return (
    <div className="container mt-5 text-white">
      <h2 >Iniciar sesión</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleLogin}>
        <input className="form-control mb-2" type="email" placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
        <input className="form-control mb-2" type="password" placeholder="Contraseña" value={contraseña} onChange={(e) => setContraseña(e.target.value)} required />
        <button className="btn btn-primary" type="submit">Entrar</button>
      </form>
    </div>
  );
}
