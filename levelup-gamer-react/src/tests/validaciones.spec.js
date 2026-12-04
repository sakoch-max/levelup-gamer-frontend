import {
  validarRunChileno,
  validarCorreoInstitucional,
  validarProductoForm,
  calcularTotalCarrito
} from '../services/apiService';

describe('Pruebas Unitarias - Validaciones y Lógica LevelUp Gamer', () => {
it('debe validar correctamente un RUN chileno válido sin puntos ni guion', () => {
    expect(validarRunChileno('190110222')).toBeTrue();
    expect(validarRunChileno('123456789')).toBeFalse();
  });

  it('debe aceptar solo correos @duoc.cl, @profesor.duoc.cl y @gmail.com', () => {
    expect(validarCorreoInstitucional('alumno@duoc.cl')).toBeTrue();
    expect(validarCorreoInstitucional('docente@profesor.duoc.cl')).toBeTrue();
    expect(validarCorreoInstitucional('gamer@gmail.com')).toBeTrue();
    expect(validarCorreoInstitucional('usuario@yahoo.com')).toBeFalse();
  });

  it('debe validar correctamente el formulario de productos', () => {
    const valido = { codigo: 'LVL-01', nombre: 'Elden Ring', precio: 39990, stock: 10, categoria: 'RPG' };
    const invalido = { codigo: 'A', nombre: '', precio: -500, stock: 2.5, categoria: '' };

    expect(validarProductoForm(valido)).toBeTrue();
    expect(validarProductoForm(invalido)).toBeFalse();
  });

  it('debe calcular el monto total del carrito correctamente', () => {
    const carritoPrueba = [
      { id: 1, nombre: 'Cyberpunk 2077', precio: 30000, cantidad: 2 },
      { id: 2, nombre: 'God of War', precio: 25000, cantidad: 1 }
    ];
    expect(calcularTotalCarrito(carritoPrueba)).toBe(85000);
  });
});