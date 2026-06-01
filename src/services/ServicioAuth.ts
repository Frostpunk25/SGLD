// Lógica de autenticación y registro de usuarios

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/entorno';
import { ErrorAutenticacion, ErrorConflicto } from '../errors/ErrorAplicacion';
import { CargaToken } from '../types';

export class ServicioAuth {
  async iniciarSesion(correo: string, contrasena: string): Promise<{ token: string; usuario: { id: string; correo: string; rol: string } }> {
    const usuario = await prisma.user.findUnique({
      where: { email: correo },
    });

    if (!usuario) {
      throw new ErrorAutenticacion('Correo o contraseña inválidos');
    }

    const esContrasenaValida = await bcrypt.compare(contrasena, usuario.password);

    if (!esContrasenaValida) {
      throw new ErrorAutenticacion('Correo o contraseña inválidos');
    }

    const cargaToken: CargaToken = {
      idUsuario: usuario.id,
      correo: usuario.email,
      rol: usuario.role,
    };

    const token = jwt.sign(
      cargaToken,
      JWT_SECRET as any,
      { expiresIn: JWT_EXPIRES_IN as any }
    );

    return {
      token,
      usuario: {
        id: usuario.id,
        correo: usuario.email,
        rol: usuario.role,
      },
    };
  }

  async registrar(correo: string, contrasena: string, rol: string): Promise<{ id: string; correo: string; rol: string }> {
    const usuarioExistente = await prisma.user.findUnique({
      where: { email: correo },
    });

    if (usuarioExistente) {
      throw new ErrorConflicto('Correo ya registrado');
    }

    const contrasenaEncriptada = await bcrypt.hash(contrasena, 10);

    const usuario = await prisma.user.create({
      data: {
        email: correo,
        password: contrasenaEncriptada,
        role: rol as any,
      },
      select: {
        id: true,
        email: true,
        role: true,
      },
    });

    return {
      id: usuario.id,
      correo: usuario.email,
      rol: usuario.role,
    };
  }

  async obtenerUsuarioPorId(id: string): Promise<{ id: string; correo: string; rol: string } | null> {
    const usuario = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        role: true,
      },
    });

    return usuario ? { id: usuario.id, correo: usuario.email, rol: usuario.role } : null;
  }
}

export const servicioAuth = new ServicioAuth();
