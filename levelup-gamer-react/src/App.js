import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import AdminProducts from './pages/AdminProducts';
import { obtenerProductos } from './services/apiService';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState(() => JSON.parse(localStorage.getItem('react_cart')) || []);
  const [usuario, setUsuario] = useState(() => JSON.parse(localStorage.getItem('react_user')) || null);

  useEffect(() => {
    document.body.style.backgroundColor = '#0b0f19';
    obtenerProductos().then((data) => setProductos(data));
  }, []);

  useEffect(() => {
    localStorage.setItem('react_cart', JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const actualizarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + delta } : item))
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id) => setCarrito((prev) => prev.filter((item) => item.id !== id));
  const vaciarCarrito = () => setCarrito([]);

  const handleLogin = (user) => {
    setUsuario(user);
    localStorage.setItem('react_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setUsuario(null);
    localStorage.removeItem('react_user');
  };

  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <BrowserRouter>
      <Navbar cantidadCarrito={totalItems} usuario={usuario} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home productos={productos} onAgregar={agregarAlCarrito} />} />
        <Route
          path="/carrito"
          element={
            <Cart
              carrito={carrito}
              onActualizarCantidad={actualizarCantidad}
              onEliminar={eliminarDelCarrito}
              onVaciar={vaciarCarrito}
            />
          }
        />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/admin" element={<AdminProducts productos={productos} setProductos={setProductos} />} />
      </Routes>
    </BrowserRouter>
  );
}