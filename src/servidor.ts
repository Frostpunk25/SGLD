// Punto de entrada del servidor

import app from './aplicacion';
import { entorno } from './config/entorno';

const PUERTO = parseInt(entorno.PORT, 10) || 3000;

app.listen(PUERTO, () => {
  console.log(`
Servidor corriendo en: http://localhost:${PUERTO}
Base de datos: SQLite
Autenticación: JWT
Ambiente: ${entorno.NODE_ENV}

Endpoints disponibles:
  POST   /api/auth/register
  POST   /api/auth/login
  GET    /api/products
  POST   /api/products
  GET    /api/products/:id
  PUT    /api/products/:id
  DELETE /api/products/:id
  GET    /api/reports/low-stock
  POST   /api/orders
  GET    /api/orders
  GET    /api/orders/:id
  PATCH  /api/orders/:id/status

  `);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});
