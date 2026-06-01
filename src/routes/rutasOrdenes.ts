// Definición de rutas de órdenes

import { Router, Request, Response, NextFunction } from 'express';
import { controladorOrden } from '../controllers/ControladorOrden';
import { middlewareAutenticacion } from '../middleware/middlewareAutenticacion';
import { controlRol } from '../middleware/controlRol';
import { validarPeticion } from '../middleware/validarPeticion';
import {
  esquemaCrearOrden,
  esquemaActualizarEstadoOrden,
} from '../validators/validadorOrden';

const enrutador = Router();

const manejadorAsync = (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => fn(req, res, next).catch(next);

enrutador.post(
  '/',
  middlewareAutenticacion,
  controlRol('ADMIN', 'OPERATOR'),
  validarPeticion(esquemaCrearOrden),
  manejadorAsync((req, res) => controladorOrden.crear(req, res))
);

enrutador.get(
  '/',
  middlewareAutenticacion,
  controlRol('ADMIN', 'OPERATOR'),
  manejadorAsync((req, res) => controladorOrden.listarTodas(req, res))
);

enrutador.get(
  '/:id',
  middlewareAutenticacion,
  controlRol('ADMIN', 'OPERATOR'),
  manejadorAsync((req, res) => controladorOrden.obtenerPorId(req, res))
);

enrutador.patch(
  '/:id/status',
  middlewareAutenticacion,
  controlRol('ADMIN', 'OPERATOR'),
  validarPeticion(esquemaActualizarEstadoOrden),
  manejadorAsync((req, res) => controladorOrden.actualizarEstado(req, res))
);

export default enrutador;
