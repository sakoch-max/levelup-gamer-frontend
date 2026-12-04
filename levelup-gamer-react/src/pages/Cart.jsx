import React, { useState } from 'react';
import { calcularTotalCarrito } from '../services/apiService';

export default function Cart({ carrito, onActualizarCantidad, onEliminar, onVaciar }) {
  const [compraExitosa, setCompraExitosa] = useState(false);
  const total = calcularTotalCarrito(carrito);

  const handlePagar = () => {
    if (carrito.length === 0) return;
    onVaciar();
    setCompraExitosa(true);
  };

  return (
    <div className="container my-4 text-light">
      <h2 className="fw-bold mb-3">Carrito de Compras</h2>

      {compraExitosa && (
        <div className="alert alert-success">
          <i className="bi bi-check-circle-fill me-2"></i>
          ¡Compra confirmada! Tu orden fue procesada exitosamente.
        </div>
      )}

      {carrito.length === 0 ? (
        <div className="card bg-dark border-secondary p-4 text-center">
          <p className="text-muted mb-0">No tienes productos en el carrito.</p>
        </div>
      ) : (
        <div className="card bg-dark border-secondary p-3">
          <table className="table table-dark align-middle">
            <thead>
              <tr>
                <th>Juego</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.id}>
                  <td>{item.nombre}</td>
                  <td>${Number(item.precio).toLocaleString('es-CL')}</td>
                  <td>
                    <button type="button" className="btn btn-sm btn-outline-light me-2" onClick={() => onActualizarCantidad(item.id, -1)}>-</button>
                    <span>{item.cantidad}</span>
                    <button type="button" className="btn btn-sm btn-outline-light ms-2" onClick={() => onActualizarCantidad(item.id, 1)}>+</button>
                  </td>
                  <td className="text-success fw-bold">${(item.precio * item.cantidad).toLocaleString('es-CL')}</td>
                  <td>
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onEliminar(item.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <button type="button" className="btn btn-outline-danger" onClick={onVaciar}>Vaciar Carrito</button>
            <div className="d-flex align-items-center gap-3">
              <h4 className="mb-0">Total: <span className="text-success">${total.toLocaleString('es-CL')}</span></h4>
              <button type="button" className="btn btn-success btn-lg" onClick={handlePagar}>Pagar Ahora</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}