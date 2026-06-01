// Esquemas de validación para operaciones de órdenes

import { z } from 'zod';

export const esquemaCrearOrden = z.object({
  body: z.object({
    items: z.array(
      z.object({
        productId: z.string().uuid('ID de producto inválido'),
        quantity: z.coerce.number().int().positive('La cantidad debe ser positiva'),
      })
    ).min(1, 'La orden debe tener al menos un artículo'),
  }),
});

export const esquemaActualizarEstadoOrden = z.object({
  params: z.object({
    id: z.string().uuid('ID de orden inválido'),
  }),
  body: z.object({
    status: z.enum(['PENDING', 'DISPATCHED', 'CANCELLED'], {
      errorMap: () => ({ message: 'El estado debe ser PENDING, DISPATCHED o CANCELLED' }),
    }),
  }),
});

export type EntradaCrearOrden = z.infer<typeof esquemaCrearOrden>;
export type EntradaActualizarEstadoOrden = z.infer<typeof esquemaActualizarEstadoOrden>;
