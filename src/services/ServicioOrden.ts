// Lógica de creación y gestión de órdenes

import { prisma } from '../config/prisma';
import { ErrorNoEncontrado, ErrorConflicto } from '../errors/ErrorAplicacion';

interface ItemOrden {
  productId: string;
  quantity: number;
}

interface DatosCrearOrden {
  items: ItemOrden[];
}

export class ServicioOrden {
  async crear(idOperador: string, datos: DatosCrearOrden) {
    return await prisma.$transaction(async (tx) => {
      const itemsOrden = [];

      for (const item of datos.items) {
        const producto = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!producto) {
          throw new ErrorNoEncontrado(`Producto con ID ${item.productId} no encontrado`);
        }

        if (producto.stock < item.quantity) {
          throw new ErrorConflicto(
            `Stock insuficiente para producto ${producto.name}. Disponible: ${producto.stock}, Solicitado: ${item.quantity}`
          );
        }
      }

      for (const item of datos.items) {
        const producto = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (producto) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { decrement: item.quantity } },
          });

          itemsOrden.push({
            productId: item.productId,
            quantity: item.quantity,
            priceAtOrder: producto.price,
          });
        }
      }

      const orden = await tx.order.create({
        data: {
          operatorId: idOperador,
          status: 'PENDING',
          createdAt: new Date(),
          orderItems: {
            create: itemsOrden,
          },
        },
        include: {
          operator: {
            select: {
              id: true,
              email: true,
            },
          },
          orderItems: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  sku: true,
                  price: true,
                },
              },
            },
          },
        },
      });

      return orden as unknown as Record<string, unknown>;
    });
  }

  async listarTodas(): Promise<Record<string, unknown>[]> {
    const ordenes = await prisma.order.findMany({
      include: {
        operator: {
          select: {
            id: true,
            email: true,
          },
        },
        orderItems: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                sku: true,
                price: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return ordenes as unknown as Record<string, unknown>[];
  }

  async obtenerPorId(id: string): Promise<Record<string, unknown> | null> {
    const orden = await prisma.order.findUnique({
      where: { id },
      include: {
        operator: {
          select: {
            id: true,
            email: true,
          },
        },
        orderItems: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                sku: true,
                price: true,
              },
            },
          },
        },
      },
    });

    if (!orden) {
      throw new ErrorNoEncontrado('Orden no encontrada');
    }

    return orden as unknown as Record<string, unknown>;
  }

  async actualizarEstado(id: string, estado: 'PENDING' | 'DISPATCHED' | 'CANCELLED') {
    const orden = await prisma.$transaction(async (tx) => {
      const existente = await tx.order.findUnique({
        where: { id },
        include: { orderItems: { include: { product: true } } },
      });

      if (!existente) {
        throw new ErrorNoEncontrado('Orden no encontrada');
      }

      if (existente.status === 'CANCELLED') {
        throw new ErrorConflicto('No se puede actualizar una orden cancelada');
      }

      if (estado === 'CANCELLED') {
        for (const item of existente.orderItems) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }

      return tx.order.update({
        where: { id },
        data: { status: estado },
        include: {
          operator: {
            select: {
              id: true,
              email: true,
            },
          },
          orderItems: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  sku: true,
                  price: true,
                },
              },
            },
          },
        },
      });
    });

    return orden as unknown as Record<string, unknown>;
  }
}

export const servicioOrden = new ServicioOrden();
