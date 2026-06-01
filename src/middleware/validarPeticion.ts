// Middleware de validación de peticiones con Zod

import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ErrorValidacion } from '../errors/ErrorAplicacion';

export function validarPeticion(esquema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      esquema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const mensajes = error.errors.map((e) => ({
          campo: e.path.join('.'),
          mensaje: e.message,
        }));
        return next(
          new ErrorValidacion(`Validación fallida: ${JSON.stringify(mensajes)}`)
        );
      }
      next(error);
    }
  };
}
