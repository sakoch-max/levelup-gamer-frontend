import React, { useState } from 'react';
import {
  validarProductoForm,
  crearProductoBackend,
  actualizarProductoBackend,
  eliminarProductoBackend
} from '../services/apiService';

export default function AdminProducts({ productos, setProductos }) {
  const [form, setForm] = useState({
    codigo: '',
    nombre: '',
    categoria: 'Acción',
    precio: '',
    stock: '',
    stockCritico: 5
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const sincronizarLocal = (nuevaLista) => {
    setProductos(nuevaLista);
    localStorage.setItem('react_productos', JSON.stringify(nuevaLista));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');

    if (!validarProductoForm(form)) {
      setError('Revisa los campos: código mín. 3 caracteres, nombre máx. 100, precio >= 0 y stock entero >= 0.');
      return;
    }
    setError('');

    const payload = {
      codigo: form.codigo.trim(),
      nombre: form.nombre.trim(),
      descripcion: form.descripcion || 'Videojuego disponible en LevelUp Gamer.',
      categoria: form.categoria,
      precio: Number(form.precio),
      stock: Number(form.stock),
      stockCritico: Number(form.stockCritico || 5),
      imagen: form.imagen || 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg'
    };

    try {
      if (editId) {
        const actualizado = await actualizarProductoBackend(editId, payload);
        sincronizarLocal(productos.map((p) => (p.id === editId ? actualizado : p)));
        setEditId(null);
        setMensaje('Producto actualizado en Spring Boot.');
      } else {
        const creado = await crearProductoBackend(payload);
        sincronizarLocal([...productos, creado]);
        setMensaje('Producto creado en Spring Boot.');
      }
      setForm({ codigo: '', nombre: '', categoria: 'Acción', precio: '', stock: '', stockCritico: 5 });
    } catch (err) {
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        setError('Acceso denegado (403): inicia sesión con admin@duoc.cl / 12345 para obtener tu token ADMIN.');
        return;
      }
      // Respaldo offline si el backend no está encendido
      if (editId) {
        sincronizarLocal(productos.map((p) => (p.id === editId ? { ...p, ...payload } : p)));
        setEditId(null);
      } else {
        sincronizarLocal([...productos, { ...payload, id: Date.now() }]);
      }
      setForm({ codigo: '', nombre: '', categoria: 'Acción', precio: '', stock: '', stockCritico: 5 });
      setMensaje('Guardado en modo local (backend no detectado).');
    }
  };

  const handleEditar = (prod) => {
    setEditId(prod.id);
    setError('');
    setMensaje('');
    setForm({
      codigo: prod.codigo,
      nombre: prod.nombre,
      categoria: prod.categoria,
      precio: prod.precio,
      stock: prod.stock,
      stockCritico: prod.stockCritico ?? 5,
      descripcion: prod.descripcion,
      imagen: prod.imagen
    });
  };

  const handleEliminar = async (id) => {
    setError('');
    setMensaje('');
    try {
      await eliminarProductoBackend(id);
      sincronizarLocal(productos.filter((p) => p.id !== id));
      setMensaje('Producto eliminado del backend.');
    } catch (err) {
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        setError('Acceso denegado (403): inicia sesión como ADMIN para eliminar.');
        return;
      }
      sincronizarLocal(productos.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="container my-4 text-light">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold mb-0">Panel Admin: Gestión de Productos</h2>
        {editId && (
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => {
              setEditId(null);
              setForm({ codigo: '', nombre: '', categoria: 'Acción', precio: '', stock: '', stockCritico: 5 });
            }}
          >
            Cancelar edición
          </button>
        )}
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}
      {mensaje && <div className="alert alert-success py-2">{mensaje}</div>}

      <form onSubmit={handleSubmit} className="card bg-dark border-secondary p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-2">
            <input
              className="form-control"
              placeholder="Código (LVL-101)"
              value={form.codigo}
              onChange={(e) => setForm({ ...form, codigo: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Nombre del juego"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <select
              className="form-select"
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
            >
              <option value="Acción">Acción</option>
              <option value="Aventura">Aventura</option>
              <option value="RPG">RPG</option>
              <option value="Shooter">Shooter</option>
              <option value="Estrategia">Estrategia</option>
            </select>
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Precio CLP"
              value={form.precio}
              onChange={(e) => setForm({ ...form, precio: e.target.value })}
            />
          </div>
          <div className="col-md-1">
            <input
              type="number"
              className="form-control"
              placeholder="Stock"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100 fw-bold">
              {editId ? 'Actualizar' : 'Agregar'}
            </button>
          </div>
        </div>
      </form>

      <table className="table table-dark table-hover align-middle">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th className="text-end">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td className="text-info">{p.codigo}</td>
              <td>{p.nombre}</td>
              <td>{p.categoria}</td>
              <td className="text-success">${Number(p.precio).toLocaleString('es-CL')}</td>
              <td>
                {p.stock <= (p.stockCritico ?? 5)
                  ? <span className="badge bg-warning text-dark">Crítico ({p.stock})</span>
                  : p.stock}
              </td>
              <td className="text-end">
                <button type="button" className="btn btn-sm btn-outline-warning me-2" onClick={() => handleEditar(p)}>
                  Editar
                </button>
                <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleEliminar(p.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}