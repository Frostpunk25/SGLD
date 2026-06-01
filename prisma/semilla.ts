/// <reference types="node" />
// Script de sembrado de datos iniciales en la base de datos

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function principal() {
  console.log('Sembrando datos iniciales');

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const contrasenaEncriptada = await bcrypt.hash('admin123', 10);

  const categorias = await Promise.all([
    prisma.category.create({
      data: { name: 'Electrónica' },
    }),
    prisma.category.create({
      data: { name: 'Alimentos' },
    }),
    prisma.category.create({
      data: { name: 'Hogar' },
    }),
    prisma.category.create({
      data: { name: 'Oficina' },
    }),
    prisma.category.create({
      data: { name: 'Limpieza' },
    }),
  ]);

  const usuarioAdmin = await prisma.user.create({
    data: {
      email: 'admin@stockflow.com',
      password: contrasenaEncriptada,
      role: 'ADMIN',
    },
  });

  const usuarioOperador = await prisma.user.create({
    data: {
      email: 'operator@stockflow.com',
      password: contrasenaEncriptada,
      role: 'OPERATOR',
    },
  });

  console.log(`Usuario ADMIN creado: ${usuarioAdmin.email} / admin123`);
  console.log(`Usuario OPERATOR creado: ${usuarioOperador.email} / admin123`);

  const productos = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Laptop Asus Tuf Gaming',
        sku: 'ELEC-001',
        stock: 50,
        minStock: 10,
        price: 899.99,
        categoryId: categorias[0].id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Mouse Inalámbrico',
        sku: 'ELEC-002',
        stock: 8,
        minStock: 30,
        price: 29.99,
        categoryId: categorias[0].id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Teclado Mecánico RGB',
        sku: 'ELEC-003',
        stock: 80,
        minStock: 20,
        price: 79.99,
        categoryId: categorias[0].id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Saco de Malangas 20kg',
        sku: 'ALIM-001',
        stock: 200,
        minStock: 50,
        price: 4.99,
        categoryId: categorias[1].id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Aceite de Girasol 1lt',
        sku: 'ALIM-002',
        stock: 120,
        minStock: 30,
        price: 12.50,
        categoryId: categorias[1].id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Sábanas Grises',
        sku: 'HOG-001',
        stock: 5,
        minStock: 10,
        price: 59.99,
        categoryId: categorias[2].id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Jabón Líquido 1L',
        sku: 'LIM-001',
        stock: 90,
        minStock: 25,
        price: 8.99,
        categoryId: categorias[4].id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Papel A4',
        sku: 'OFI-001',
        stock: 300,
        minStock: 50,
        price: 5.49,
        categoryId: categorias[3].id,
      },
    }),
  ]);

  console.log(`${productos.length} productos creados`);

  const orden1 = await prisma.order.create({
    data: {
      operatorId: usuarioOperador.id,
      status: 'PENDING',
      createdAt: new Date(),
      orderItems: {
        create: [
          {
            productId: productos[0].id,
            quantity: 2,
            priceAtOrder: 899.99,
          },
          {
            productId: productos[1].id,
            quantity: 5,
            priceAtOrder: 29.99,
          },
        ],
      },
    },
  });

  const orden2 = await prisma.order.create({
    data: {
      operatorId: usuarioOperador.id,
      status: 'DISPATCHED',
      createdAt: new Date(),
      orderItems: {
        create: [
          {
            productId: productos[3].id,
            quantity: 20,
            priceAtOrder: 4.99,
          },
          {
            productId: productos[5].id,
            quantity: 3,
            priceAtOrder: 59.99,
          },
          {
            productId: productos[7].id,
            quantity: 10,
            priceAtOrder: 5.49,
          },
        ],
      },
    },
  });

  console.log('2 pedidos creados');

  console.log('Datos iniciales sembrados correctamente!');
  console.log(`
Resumen:
  5 categorias
  2 usuarios (1 ADMIN, 1 OPERATOR)
  8 productos
  2 ordenes

  Credenciales de prueba:
  ADMIN:    admin@stockflow.com / admin123
  OPERATOR: operator@stockflow.com / admin123
  `);
}

principal()
  .catch((e) => {
    console.error('Error sembrando datos:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
