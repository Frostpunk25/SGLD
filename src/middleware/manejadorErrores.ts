// Manejador centralizado de errores

import { Request, Response, NextFunction } from 'express';
import { ErrorAplicacion } from '../errors/ErrorAplicacion';

export function manejadorErrores(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof ErrorAplicacion) {
    res.status(error.codigoEstado).json({
      estado: 'error',
      mensaje: error.message,
      ...(process.env.NODE_ENV === 'development' && { pila: error.stack }),
    });
    return;
  }

  res.status(500).json({
    estado: 'error',
    mensaje: 'Error interno del servidor',
    ...(process.env.NODE_ENV === 'development' && { pila: error.stack }),
  });
}
