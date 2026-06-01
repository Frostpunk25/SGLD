// Controlador de endpoints de productos

import { Request, Response } from 'express';
import { servicioProducto } from '../services/ServicioProducto';

export class ControladorProducto {
  async crear(req: Request, res: Response): Promise<void> {
    const datos = req.body;

    const producto = await servicioProducto.crear(datos);

    res.status(201).json({
      mensaje: 'Producto creado exitosamente',
      producto,
    });
  }

  async listarTodos(req: Request, res: Response): Promise<void> {
    const consulta = {
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
      categoryId: req.query.categoryId as string | undefined,
      search: req.query.search as string | undefined,
    };

    const resultado = await servicioProducto.listarTodos(consulta);

    res.status(200).json(resultado);
  }

  async obtenerPorId(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    const producto = await servicioProducto.obtenerPorId(id);

    res.status(200).json({
      producto,
    });
  }

  async actualizar(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const datos = req.body;

    const producto = await servicioProducto.actualizar(id, datos);

    res.status(200).json({
      mensaje: 'Producto actualizado exitosamente',
      producto,
    });
  }

  async eliminar(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    const producto = await servicioProducto.eliminar(id);

    res.status(200).json({
      mensaje: 'Producto eliminado exitosamente',
      producto,
    });
  }

  async obtenerStockBajo(req: Request, res: Response): Promise<void> {
    const productos = await servicioProducto.obtenerProductosStockBajo();

    res.status(200).json({
      mensaje: 'Productos con stock bajo',
      productos,
    });
  }
}

export const controladorProducto = new ControladorProducto();
