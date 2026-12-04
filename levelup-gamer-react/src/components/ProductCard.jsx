import React from 'react';

export default function ProductCard({ producto, onAgregar }) {
  return (
    <div className="card bg-dark text-light border-secondary h-100">
      <img
        src={producto.imagen}
        className="card-img-top"
        alt={producto.nombre}
        style={{ height: '160px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <span className="badge bg-info text-dark mb-2">{producto.categoria}</span>
          <h5 className="card-title">{producto.nombre}</h5>
          <p className="text-muted small mb-2">Stock: {producto.stock}</p>
        </div>
        <div>
          <p className="fs-5 fw-bold text-success mb-2">
            {Number(producto.precio) === 0 ? 'GRATIS' : `$${Number(producto.precio).toLocaleString('es-CL')}`}
          </p>
          <button
            type="button"
            className="btn btn-primary w-100"
            disabled={producto.stock <= 0}
            onClick={() => onAgregar(producto)}
          >
            <i className="bi bi-cart-plus"></i> Añadir al carrito
          </button>
        </div>
      </div>
    </div>
  );
}