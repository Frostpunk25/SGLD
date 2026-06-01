// Lógica de CRUD y consulta de productos

import { prisma } from '../config/prisma';
import { ErrorNoEncontrado, ErrorConflicto } from '../errors/ErrorAplicacion';

interface DatosCrearProducto {
  name: string;
  sku: string;
  stock: number;
  minStock: number;
  price: number;
  categoryId: string;
}

interface DatosActualizarProducto {
  name?: string;
  sku?: string;
  stock?: number;
  minStock?: number;
  price?: number;
  categoryId?: string;
}

interface ConsultaListaProductos {
  page?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
}

export class ServicioProducto {
  async crear(datos: DatosCrearProducto): Promise<Record<string, unknown>> {
    const categoria = await prisma.category.findUnique({
      where: { id: datos.categoryId },
    });

    if (!categoria) {
      throw new ErrorNoEncontrado('Categoría no encontrada');
    }

    const producto = await prisma.product.create({
      data: datos,
      include: {
        category: {
          select: { id: true, name: true },
        },
      },
    });

    return producto as unknown as Record<string, unknown>;
  }

  async listarTodos(consulta?: ConsultaListaProductos): Promise<{
    productos: Record<string, unknown>[];
    total: number;
    pagina: number;
    limite: number;
    paginasTotales: number;
  }> {
    const pagina = consulta?.page || 1;
    const limite = consulta?.limit || 10;
    const categoryId = consulta?.categoryId;
    const busqueda = consulta?.search;

    const donde: Record<string, unknown> = {};

    if (categoryId) {
      donde.categoryId = categoryId;
    }

    if (busqueda) {
      donde.OR = [
        { name: { contains: busqueda, mode: 'insensitive' } },
        { sku: { contains: busqueda, mode: 'insensitive' } },
      ];
    }

    const [productos, total] = await Promise.all([
      prisma.product.findMany({
        where: donde,
        include: {
          category: {
            select: { id: true, name: true },
          },
        },
        skip: (pagina - 1) * limite,
        take: limite,
        orderBy: { name: 'asc' },
      }),
      prisma.product.count({ where: donde }),
    ]);

    return {
      productos: productos as unknown as Record<string, unknown>[],
      total,
      pagina,
      limite,
      paginasTotales: Math.ceil(total / limite),
    };
  }

  async obtenerPorId(id: string): Promise<Record<string, unknown> | null> {
    const producto = await prisma.product.findUnique({
      where: { id },
      include: {
        category: {
          select: { id: true, name: true },
        },
      },
    });

    if (!producto) {
      throw new ErrorNoEncontrado('Producto no encontrado');
    }

    return producto as unknown as Record<string, unknown>;
  }

  async actualizar(id: string, datos: DatosActualizarProducto): Promise<Record<string, unknown>> {
    const existente = await prisma.product.findUnique({
      where: { id },
    });

    if (!existente) {
      throw new ErrorNoEncontrado('Producto no encontrado');
    }

    if (datos.categoryId) {
      const categoria = await prisma.category.findUnique({
        where: { id: datos.categoryId },
      });

      if (!categoria) {
        throw new ErrorNoEncontrado('Categoría no encontrada');
      }
    }

    const producto = await prisma.product.update({
      where: { id },
      data: datos,
      include: {
        category: {
          select: { id: true, name: true },
        },
      },
    });

    return producto as unknown as Record<string, unknown>;
  }

  async eliminar(id: string): Promise<Record<string, unknown>> {
    const existente = await prisma.product.findUnique({
      where: { id },
    });

    if (!existente) {
      throw new ErrorNoEncontrado('Producto no encontrado');
    }

    const producto = await prisma.product.delete({
      where: { id },
      include: {
        category: {
          select: { id: true, name: true },
        },
      },
    });

    return producto as unknown as Record<string, unknown>;
  }

  async obtenerProductosStockBajo(): Promise<Record<string, unknown>[]> {
    const productos = await prisma.product.findMany({
      include: {
        category: {
          select: { id: true, name: true },
        },
      },
    });

    const productosStockBajo = productos.filter(p => p.stock <= p.minStock).sort((a, b) => a.stock - b.stock);

    return productosStockBajo as unknown as Record<string, unknown>[];
  }
}

export const servicioProducto = new ServicioProducto();
