// Middleware de autenticación JWT

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { entorno } from '../config/entorno';
import { ErrorAutenticacion } from '../errors/ErrorAplicacion';
import { CargaToken } from '../types';

declare global {
  namespace Express {
    interface Request {
      usuario?: {
        id: string;
        correo: string;
        rol: string;
      };
    }
  }
}

export function middlewareAutenticacion(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const cabeceraAuth = req.headers.authorization;

  if (!cabeceraAuth || !cabeceraAuth.startsWith('Bearer ')) {
    return next(new ErrorAutenticacion('Formato de autenticación inválido'));
  }

  const token = cabeceraAuth.split(' ')[1];

  try {
    const decodificado = jwt.verify(token, entorno.JWT_SECRET) as CargaToken;

    req.usuario = {
      id: decodificado.idUsuario,
      correo: decodificado.correo,
      rol: decodificado.rol,
    };

    next();
  } catch {
    return next(new ErrorAutenticacion('Token inválido o expirado'));
  }
}
