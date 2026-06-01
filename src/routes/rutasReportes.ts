// Definición de rutas de reportes

import { Router, Request, Response, NextFunction } from 'express';
import { servicioProducto } from '../services/ServicioProducto';
import { middlewareAutenticacion } from '../middleware/middlewareAutenticacion';
import { controlRol } from '../middleware/controlRol';

const enrutador = Router();

const manejadorAsync = (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => fn(req, res, next).catch(next);

enrutador.get(
  '/low-stock',
  middlewareAutenticacion,
  controlRol('ADMIN'),
  manejadorAsync(async (req, res) => {
    const productos = await servicioProducto.obtenerProductosStockBajo();
    res.status(200).json({
      mensaje: 'Productos con stock bajo obtenidos exitosamente',
      productos,
      cantidad: productos.length,
    });
  })
);

export default enrutador;
