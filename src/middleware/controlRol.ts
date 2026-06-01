// Middleware de control de acceso por rol

import { Request, Response, NextFunction } from 'express';
import { ErrorAutorizacion } from '../errors/ErrorAplicacion';

export function controlRol(...rolesPermitidos: string[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const usuario = req.usuario;

    if (!usuario) {
      return next(new ErrorAutorizacion('Usuario no autenticado'));
    }

    if (!rolesPermitidos.includes(usuario.rol)) {
      return next(
        new ErrorAutorizacion(
          `Permisos insuficientes. Roles requeridos: ${rolesPermitidos.join(', ')}`
        )
      );
    }

    next();
  };
}
