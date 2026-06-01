// Controlador de endpoints de autenticación

import { Request, Response } from 'express';
import { servicioAuth } from '../services/ServicioAuth';

export class ControladorAuth {
  async iniciarSesion(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;

    const resultado = await servicioAuth.iniciarSesion(email, password);

    res.status(200).json({
      mensaje: 'Inicio de sesión exitoso',
      token: resultado.token,
      usuario: resultado.usuario,
    });
  }

  async registrar(req: Request, res: Response): Promise<void> {
    const { email, password, role } = req.body;

    const usuario = await servicioAuth.registrar(email, password, role);

    res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      usuario: {
        id: usuario.id,
        correo: usuario.correo,
        rol: usuario.rol,
      },
    });
  }
}

export const controladorAuth = new ControladorAuth();
