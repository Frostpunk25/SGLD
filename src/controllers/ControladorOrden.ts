// Controlador de endpoints de órdenes

import { Request, Response } from 'express';
import { servicioOrden } from '../services/ServicioOrden';

export class ControladorOrden {
  async crear(req: Request, res: Response): Promise<void> {
    const { items } = req.body;
    const idOperador = req.usuario?.id;

    if (!idOperador) {
      res.status(401).json({ mensaje: 'Usuario no autenticado' });
      return;
    }

    const orden = await servicioOrden.crear(idOperador, { items });

    res.status(201).json({
      mensaje: 'Orden creada exitosamente',
      orden,
    });
  }

  async listarTodas(req: Request, res: Response): Promise<void> {
    const ordenes = await servicioOrden.listarTodas();

    res.status(200).json({
      mensaje: 'Órdenes obtenidas exitosamente',
      ordenes,
    });
  }

  async obtenerPorId(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    const orden = await servicioOrden.obtenerPorId(id);

    res.status(200).json({
      mensaje: 'Orden obtenida exitosamente',
      orden,
    });
  }

  async actualizarEstado(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const { status } = req.body;

    const orden = await servicioOrden.actualizarEstado(id, status);

    res.status(200).json({
      mensaje: 'Estado de orden actualizado exitosamente',
      orden,
    });
  }
}

export const controladorOrden = new ControladorOrden();
