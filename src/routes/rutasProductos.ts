// Definición de rutas de productos (CRUD)

import { Router, Request, Response, NextFunction } from 'express';
import { controladorProducto } from '../controllers/ControladorProducto';
import { middlewareAutenticacion } from '../middleware/middlewareAutenticacion';
import { controlRol } from '../middleware/controlRol';
import { validarPeticion } from '../middleware/validarPeticion';
import {
  esquemaCrearProducto,
  esquemaActualizarProducto,
  esquemaEliminarProducto,
} from '../validators/validadorProducto';

const enrutador = Router();

const manejadorAsync = (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => fn(req, res, next).catch(next);

enrutador.get(
  '/',
  middlewareAutenticacion,
  manejadorAsync((req, res) => controladorProducto.listarTodos(req, res))
);

enrutador.post(
  '/',
  middlewareAutenticacion,
  controlRol('ADMIN'),
  validarPeticion(esquemaCrearProducto),
  manejadorAsync((req, res) => controladorProducto.crear(req, res))
);

enrutador.get(
  '/:id',
  middlewareAutenticacion,
  manejadorAsync((req, res) => controladorProducto.obtenerPorId(req, res))
);

enrutador.put(
  '/:id',
  middlewareAutenticacion,
  controlRol('ADMIN'),
  validarPeticion(esquemaActualizarProducto),
  manejadorAsync((req, res) => controladorProducto.actualizar(req, res))
);

enrutador.delete(
  '/:id',
  middlewareAutenticacion,
  controlRol('ADMIN'),
  validarPeticion(esquemaEliminarProducto),
  manejadorAsync((req, res) => controladorProducto.eliminar(req, res))
);

export default enrutador;
