# LevelUp Gamer - Frontend (HTML5 + React + Jasmine/Karma)

Aplicación web de comercio electrónico de videojuegos desarrollada para la Evaluación Final Transversal (DSY1104).

## Estructura del Proyecto
- **Maqueta Base (`/`)**: Sitio web multipágina en HTML5, CSS3, Bootstrap 5.3 y JavaScript ES6+ con validaciones de formulario (RUN chileno, correos `@duoc.cl`, `@profesor.duoc.cl`, `@gmail.com`, control de stock), carrito de compras persistente y panel administrativo.
- **Aplicación React (`/levelup-gamer-react`)**: Single Page Application (SPA) modular con React Router, gestión de estado con Hooks (`useState`, `useEffect`), conexión a API REST con Axios y respaldo offline en `localStorage`.

## Requisitos Previos
- Node.js 18+ y npm
- Google Chrome (para ejecución de pruebas unitarias)

## Instalación y Ejecución (React)
```bash
cd levelup-gamer-react
npm install
npm start