// Definición de rutas de autenticación

import { Router, Request, Response, NextFunction } from 'express';
import { controladorAuth } from '../controllers/ControladorAuth';
import { validarPeticion } from '../middleware/validarPeticion';
import { esquemaInicioSesion, esquemaRegistro } from '../validators/validadorAutenticacion';

const enrutador = Router();

const manejadorAsync = (fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => fn(req, res, next).catch(next);

enrutador.post(
  '/register',
  validarPeticion(esquemaRegistro),
  manejadorAsync((req, res) => controladorAuth.registrar(req, res))
);

enrutador.post(
  '/login',
  validarPeticion(esquemaInicioSesion),
  manejadorAsync((req, res) => controladorAuth.iniciarSesion(req, res))
);

export default enrutador;
