import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ cantidadCarrito, usuario, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary px-3">
      <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
        <i className="bi bi-controller text-info fs-4"></i>
        <span>LEVELUP <span className="text-info">GAMER</span></span>
      </Link>
      <div className="collapse navbar-collapse show">
        <ul className="navbar-nav me-auto gap-2">
          <li className="nav-item"><Link className="nav-link" to="/">Catálogo</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/admin">Panel Admin</Link></li>
        </ul>
        <div className="d-flex align-items-center gap-2">
          <Link className="btn btn-success btn-sm" to="/carrito">
            <i className="bi bi-cart4"></i> Carrito ({cantidadCarrito})
          </Link>
          {usuario ? (
            <button type="button" className="btn btn-outline-danger btn-sm" onClick={onLogout}>
              Salir ({usuario.nombre})
            </button>
          ) : (
            <Link className="btn btn-outline-info btn-sm" to="/login">Iniciar Sesión</Link>
          )}
        </div>
      </div>
    </nav>
  );
}