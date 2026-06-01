// Definiciones de tipos e interfaces compartidas

import { Request } from 'express';

export interface CargaToken {
  idUsuario: string;
  correo: string;
  rol: string;
}

export interface PeticionAutenticada extends Request {
  usuario?: {
    id: string;
    correo: string;
    rol: string;
  };
}

export interface RespuestaAutenticacion {
  token: string;
  usuario: {
    id: string;
    correo: string;
    rol: string;
  };
}

export interface RespuestaPaginada<T> {
  datos: T[];
  pagina: number;
  limite: number;
  total: number;
  paginasTotales: number;
}

export interface ProductoStockBajo {
  id: string;
  nombre: string;
  sku: string;
  stock: number;
  stockMinimo: number;
  categoria: {
    nombre: string;
  };
}

export interface DetalleOrden {
  id: string;
  estado: string;
  fechaCreacion: Date;
  operador: {
    id: string;
    correo: string;
  };
  itemsOrden: Array<{
    id: string;
    cantidad: number;
    precioAlOrdenar: number;
    producto: {
      id: string;
      nombre: string;
      sku: string;
    };
  }>;
}

export interface EntradaCrearOrden {
  items: Array<{
    idProducto: string;
    cantidad: number;
  }>;
}

export interface EntradaActualizarEstadoOrden {
  estado: 'PENDIENTE' | 'DESPACHADO' | 'CANCELADO';
}
