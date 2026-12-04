/* global jasmine */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '../components/ProductCard';

describe('Pruebas de Componentes React - ProductCard', () => {
  it('debe renderizar el nombre, categoría y precio del videojuego recibido por props', () => {
    const juegoMock = {
      id: 10,
      nombre: 'Halo Infinite',
      categoria: 'Shooter',
      precio: 19990,
      stock: 5,
      imagen: 'test.jpg'
    };

    render(<ProductCard producto={juegoMock} onAgregar={() => {}} />);

    expect(screen.getByText('Halo Infinite')).toBeTruthy();
    expect(screen.getByText('Shooter')).toBeTruthy();
    expect(screen.getByText(/19\.990/)).toBeTruthy();
  });

  it('debe ejecutar la función onAgregar al hacer clic en el botón Añadir', () => {
    // eslint-disable-next-line jest/no-jasmine-globals
    const spyAgregar = jasmine.createSpy('onAgregar');
    const juegoMock = {
      id: 10,
      nombre: 'Halo Infinite',
      categoria: 'Shooter',
      precio: 19990,
      stock: 5,
      imagen: 'test.jpg'
    };

    render(<ProductCard producto={juegoMock} onAgregar={spyAgregar} />);

    fireEvent.click(screen.getByRole('button', { name: /Añadir al carrito/i }));

    expect(spyAgregar).toHaveBeenCalledWith(juegoMock);
  });
});