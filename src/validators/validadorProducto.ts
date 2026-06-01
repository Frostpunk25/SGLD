// Esquemas de validación para operaciones de productos

import { z } from 'zod';

export const esquemaCrearProducto = z.object({
  body: z.object({
    name: z.string().min(1, 'El nombre es requerido'),
    sku: z.string().min(1, 'El SKU es requerido'),
    stock: z.coerce.number().int().nonnegative('El stock debe ser no negativo'),
    minStock: z.coerce.number().int().nonnegative('El stock mínimo debe ser no negativo'),
    price: z.coerce.number().positive('El precio debe ser positivo'),
    categoryId: z.string().uuid('ID de categoría inválido'),
  }),
});

export const esquemaActualizarProducto = z.object({
  params: z.object({
    id: z.string().uuid('ID de producto inválido'),
  }),
  body: z.object({
    name: z.string().min(1).optional(),
    sku: z.string().min(1).optional(),
    stock: z.coerce.number().int().nonnegative().optional(),
    minStock: z.coerce.number().int().nonnegative().optional(),
    price: z.coerce.number().positive().optional(),
    categoryId: z.string().uuid().optional(),
  }).refine(
    (datos) => Object.keys(datos).length > 0,
    { message: 'Se debe proporcionar al menos un campo' }
  ),
});

export const esquemaEliminarProducto = z.object({
  params: z.object({
    id: z.string().uuid('ID de producto inválido'),
  }),
});

export const esquemaListarProductos = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(10),
    categoryId: z.string().uuid().optional(),
    search: z.string().optional(),
  }).optional(),
});

export type EntradaCrearProducto = z.infer<typeof esquemaCrearProducto>;
export type EntradaActualizarProducto = z.infer<typeof esquemaActualizarProducto>;
export type EntradaEliminarProducto = z.infer<typeof esquemaEliminarProducto>;
export type EntradaListarProductos = z.infer<typeof esquemaListarProductos>;
