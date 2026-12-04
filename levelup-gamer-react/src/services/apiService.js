import axios from 'axios';
import { PRODUCTOS_INICIALES } from '../data/initialData';

const API_URL = 'http://localhost:8080/api';

const authHeader = () => {
  const token = localStorage.getItem('react_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const validarRunChileno = (run) => {
  if (!run) return false;
  const limpio = run.trim().toUpperCase();
  if (!/^[0-9]{6,8}[0-9K]$/.test(limpio)) return false;

  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  let suma = 0;
  let multiplo = 2;

  for (let i = cuerpo.length - 1; i >= 0; i -= 1) {
    suma += parseInt(cuerpo[i], 10) * multiplo;
    multiplo = multiplo === 7 ? 2 : multiplo + 1;
  }
  const resto = 11 - (suma % 11);
  const esperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);
  return dv === esperado;
};

export const validarCorreoInstitucional = (correo) => {
  if (!correo || correo.length > 100) return false;
  return /^[^\s@]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i.test(correo.trim());
};

export const validarProductoForm = (prod) => {
  if (!prod.codigo || prod.codigo.trim().length < 3) return false;
  if (!prod.nombre || prod.nombre.trim().length === 0 || prod.nombre.length > 100) return false;
  if (prod.precio === '' || Number(prod.precio) < 0 || Number.isNaN(Number(prod.precio))) return false;
  if (!Number.isInteger(Number(prod.stock)) || Number(prod.stock) < 0) return false;
  if (!prod.categoria) return false;
  return true;
};

export const calcularTotalCarrito = (carrito) => {
  return carrito.reduce((acc, item) => acc + Number(item.precio) * Number(item.cantidad), 0);
};

// Login real con Spring Boot 
export const loginBackend = async (correo, password) => {
  const res = await axios.post(`${API_URL}/auth/login`, { correo, password });
  if (res.data.token) {
    localStorage.setItem('react_token', res.data.token);
  }
  return res.data;
};

// CRUD de Productos conectado a Spring Boot con un respaldo offline
export const obtenerProductos = async () => {
  try {
    const res = await axios.get(`${API_URL}/productos`);
    return res.data;
  } catch {
    const local = JSON.parse(localStorage.getItem('react_productos'));
    if (local && local.length > 0) return local;
    localStorage.setItem('react_productos', JSON.stringify(PRODUCTOS_INICIALES));
    return PRODUCTOS_INICIALES;
  }
};

export const crearProductoBackend = async (producto) => {
  const res = await axios.post(`${API_URL}/productos`, producto, { headers: authHeader() });
  return res.data;
};

export const actualizarProductoBackend = async (id, producto) => {
  const res = await axios.put(`${API_URL}/productos/${id}`, producto, { headers: authHeader() });
  return res.data;
};

export const eliminarProductoBackend = async (id) => {
  await axios.delete(`${API_URL}/productos/${id}`, { headers: authHeader() });
};