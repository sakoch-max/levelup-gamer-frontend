import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validarCorreoInstitucional, loginBackend } from '../services/apiService';

export default function Login({ onLogin }) {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validarCorreoInstitucional(correo)) {
      setError('Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com');
      return;
    }
    try {
      const data = await loginBackend(correo, password);
      onLogin({ nombre: data.nombre, correo: data.correo, rol: data.rol });
      navigate(data.rol === 'ADMIN' ? '/admin' : '/');
    } catch {
      setError('Credenciales inválidas o backend apagado (usa admin@duoc.cl / 12345)');
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: '460px' }}>
      <div className="card bg-dark text-light border-secondary p-4">
        <h3 className="fw-bold text-center mb-3">Iniciar Sesión</h3>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input type="email" className="form-control" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="admin@duoc.cl" />
          </div>
          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="12345" />
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold">Ingresar</button>
        </form>
      </div>
    </div>
  );
}