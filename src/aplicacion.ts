// Configuración y montaje de la aplicación Express

import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { entorno } from './config/entorno';
import { manejadorErrores } from './middleware/manejadorErrores';

import rutasAutenticacion from './routes/rutasAutenticacion';
import rutasProductos from './routes/rutasProductos';
import rutasOrdenes from './routes/rutasOrdenes';
import rutasReportes from './routes/rutasReportes';

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: entorno.ALLOWED_ORIGINS?.split(',') || '*',
    credentials: true,
  })
);

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    message: 'StockFlow API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', rutasAutenticacion);
app.use('/api/products', rutasProductos);
app.use('/api/orders', rutasOrdenes);
app.use('/api/reports', rutasReportes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
  });
});

app.use(manejadorErrores);

export default app;
