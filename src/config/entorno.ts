// Configuración y validación de variables de entorno

import { z } from 'zod';
import { config } from 'dotenv';

config();

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is not defined in .env');
}

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in .env');
}

export const PORT = process.env.PORT || '3000';
export const DATABASE_URL = process.env.DATABASE_URL;
export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS || 'http://localhost:3000';

export const entorno = {
  PORT,
  DATABASE_URL,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  NODE_ENV,
  ALLOWED_ORIGINS,
} as const;

export type Entorno = typeof entorno;
