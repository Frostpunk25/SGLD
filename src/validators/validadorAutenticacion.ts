// Esquemas de validación para login y registro

import { z } from 'zod';

export const esquemaInicioSesion = z.object({
  body: z.object({
    email: z.string().email('Formato de correo inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  }),
});

export const esquemaRegistro = z.object({
  body: z.object({
    email: z.string().email('Formato de correo inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    role: z.enum(['ADMIN', 'OPERATOR'], {
      errorMap: () => ({ message: 'El rol debe ser ADMIN o OPERATOR' }),
    }),
  }),
});

export type EntradaInicioSesion = z.infer<typeof esquemaInicioSesion>;
export type EntradaRegistro = z.infer<typeof esquemaRegistro>;
