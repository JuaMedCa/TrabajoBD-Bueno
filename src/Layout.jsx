import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const rol = localStorage.getItem('rol');
  const nombre = localStorage.getItem('nombre'); // 👈 Leer nombre

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('rol');
    localStorage.removeItem('nombre'); // 👈 Limpiar nombre también
    navigate('/');
    window.location.reload();
  };

  return (
    <>
      {/* Navbar fijo */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <span role="img" aria-label="car" className="me-2">🚗</span>
            <span className="fw-bold">Renta de Autos</span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">

              {/* Enlaces comunes */}
              <li className="nav-item"><Link className="nav-link" to="/clientes">Clientes</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/rentas">Rentas</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/devoluciones">Devoluciones</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/autos-disponibles">Autos Disponibles</Link></li>

              {/* Encargado y Admin */}
              {(rol === 'encargado' || rol === 'admin') && (
                <>
                  <li className="nav-item"><Link className="nav-link" to="/autos">Autos</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/reparaciones">Reparaciones</Link></li>
                </>
              )}

              {/* Solo Admin */}
              {rol === 'admin' && (
                <>
                  <li className="nav-item"><Link className="nav-link" to="/mas-rentados">Autos Más Rentados</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/registrar-usuario">Registrar Usuario</Link></li>
                </>
              )}

              <li className="nav-item ms-3">
                <span className="nav-link disabled text-white">👤 {nombre}</span>
              </li>

              {/* Cerrar sesión */}
              <li className="nav-item">
                <button className="btn btn-danger ms-3" onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Contenido principal */}
      <div className="main-content" style={{ paddingTop: '70px', flex: 1 }}>
        <Outlet />
      </div>

      {/* Footer */}
      <footer className="footer bg-dark text-white text-center py-3">
        <div className="container">
          <span>© 2025 Renta de Autos. Todos los derechos reservados.</span>
        </div>
      </footer>
    </>
  );
}
