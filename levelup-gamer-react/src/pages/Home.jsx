import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

export default function Home({ productos, onAgregar }) {
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas');
  const categorias = ['Todas', ...new Set(productos.map((p) => p.categoria))];

  const filtrados = categoriaFiltro === 'Todas'
    ? productos
    : productos.filter((p) => p.categoria === categoriaFiltro);

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h2 className="fw-bold text-white mb-0">Catálogo de Videojuegos</h2>
        <div className="d-flex gap-2 flex-wrap">
          {categorias.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn btn-sm ${categoriaFiltro === cat ? 'btn-info fw-bold' : 'btn-outline-light'}`}
              onClick={() => setCategoriaFiltro(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
        {filtrados.map((prod) => (
          <div className="col" key={prod.id}>
            <ProductCard producto={prod} onAgregar={onAgregar} />
          </div>
        ))}
      </div>
    </div>
  );
}