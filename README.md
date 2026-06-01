# StockFlow API

API RESTful robusta y segura para gestion de inventarios, almacenes y procesamiento de pedidos de compra, desarrollada con **Node.js**, **Express**, **TypeScript** y **Prisma ORM**.

## Caracteristicas Principales

- **Autenticacion JWT** - Sistema de tokens seguros
- **RBAC (Control de Acceso Basado en Roles)** - ADMIN y OPERATOR
- **Gestion de Inventario** - CRUD completo de productos
- **Alertas de Stock** - Identificacion de productos con bajo inventario
- **Pedidos Transaccionales** - Garantia de integridad de datos
- **Validacion Robusta** - Esquemas Zod para entrada y salida
- **Manejo Centralizado de Errores** - Middleware global
- **Base de Datos Relacional** - SQLite con Prisma ORM

---

## Requisitos Previos

- **Node.js** >= 18.x
- **npm** >= 9.x o **yarn** >= 3.x
- **SQLite** (incluido en Prisma)

---

## Instalacion y Configuracion

### 1. Clonar el Repositorio

```bash
git clone <repositorio-url>
cd SGLD
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env` en la raiz del proyecto:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
JWT_SECRET="EstaEslaclaveSecretona4444"
JWT_EXPIRES_IN="24h"
ALLOWED_ORIGINS=http://localhost:3000
```



### 4. Ejecutar Migraciones

```bash
npm run db:generate
npm run db:migrate
```

### 5. Sembrar Datos Iniciales (Opcional)

```bash 
npm run db:seed
```

**Credenciales de prueba:**
- **ADMIN**: `admin@stockflow.com` / `admin123`
- **OPERATOR**: `operator@stockflow.com` / `admin123`

### 6. Iniciar el Servidor

**Modo desarrollo (con recompilacion automatica):**

```bash
npm run dev
```

El servidor estara disponible en `http://localhost:3000`

**Modo produccion:**

```bash
npm run build
npm run start
```

---

## Estructura del Proyecto

```
SGLD/
├── prisma/
│   ├── schema.prisma           # Definicion del esquema de BD
│   └── semilla.ts              # Script de sembrado de datos
├── src/
│   ├── config/
│   │   ├── entorno.ts          # Validacion de variables de entorno
│   │   └── prisma.ts           # Cliente de Prisma
│   ├── controllers/
│   │   ├── ControladorAuth.ts  # Controlador de autenticacion
│   │   ├── ControladorProducto.ts  # Controlador de productos
│   │   └── ControladorOrden.ts # Controlador de ordenes
│   ├── errors/
│   │   └── ErrorAplicacion.ts  # Clases de errores personalizados
│   ├── middleware/
│   │   ├── middlewareAutenticacion.ts  # Autenticacion JWT
│   │   ├── controlRol.ts       # Validacion de roles
│   │   ├── validarPeticion.ts   # Validacion de esquemas Zod
│   │   └── manejadorErrores.ts # Manejo centralizado de errores
│   ├── routes/
│   │   ├── rutasAutenticacion.ts   # Rutas de autenticacion
│   │   ├── rutasProductos.ts       # Rutas de productos
│   │   ├── rutasOrdenes.ts         # Rutas de ordenes
│   │   └── rutasReportes.ts        # Rutas de reportes
│   ├── services/
│   │   ├── ServicioAuth.ts      # Logica de autenticacion
│   │   ├── ServicioProducto.ts  # Logica de productos
│   │   └── ServicioOrden.ts     # Logica de ordenes
│   ├── types/
│   │   └── index.ts             # Tipos e interfaces TypeScript
│   ├── validators/
│   │   ├── validadorAutenticacion.ts  # Validacion de auth
│   │   ├── validadorProducto.ts       # Validacion de productos
│   │   └── validadorOrden.ts          # Validacion de ordenes
│   ├── aplicacion.ts            # Configuracion de Express
│   └── servidor.ts              # Punto de entrada de la aplicacion
├── .env                         # Variables de entorno (no commitear)
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md                    # Este archivo
```

---

## Endpoints de la API

### Autenticacion (Rutas Publicas)

#### POST `/api/auth/register`
Registrar un nuevo usuario.

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "password123",
  "role": "ADMIN"
}
```

**Response (201):**
```json
{
  "mensaje": "Usuario registrado exitosamente",
  "usuario": {
    "id": "uuid",
    "correo": "usuario@example.com",
    "rol": "ADMIN"
  }
}
```

---

#### POST `/api/auth/login`
Autenticarse con credenciales.

**Request:**
```json
{
  "email": "admin@stockflow.com",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "mensaje": "Inicio de sesion exitoso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario": {
    "id": "uuid",
    "correo": "admin@stockflow.com",
    "rol": "ADMIN"
  }
}
```

---

### Productos (Rutas Protegidas)

#### GET `/api/products`
Listar productos con soporte para filtros y paginacion.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters (opcionales):**
- `page` - Numero de pagina (default: 1)
- `limit` - Productos por pagina (default: 10, max: 100)
- `categoryId` - Filtrar por categoria (UUID)
- `search` - Buscar por nombre o SKU

**Response (200):**
```json
{
  "productos": [...],
  "total": 50,
  "pagina": 1,
  "limite": 10,
  "paginasTotales": 5
}
```

---

#### POST `/api/products` (Solo ADMIN)
Crear un nuevo producto.

**Headers:**
```
Authorization: Bearer <admin-token>
Content-Type: application/json
```

**Request:**
```json
{
  "name": "Laptop HP",
  "sku": "ELEC-001",
  "stock": 50,
  "minStock": 10,
  "price": 899.99,
  "categoryId": "categoria-uuid"
}
```

**Response (201):**
```json
{
  "mensaje": "Producto creado exitosamente",
  "producto": {
    "id": "uuid",
    "name": "Laptop HP",
    "sku": "ELEC-001",
    "stock": 50,
    "minStock": 10,
    "price": 899.99,
    "category": {
      "id": "categoria-uuid",
      "name": "Electronica"
    }
  }
}
```

---

#### GET `/api/products/:id`
Obtener detalles de un producto.

**Response (200):**
```json
{
  "producto": { "detalles del producto" }
}
```

---

#### PUT `/api/products/:id` (Solo ADMIN)
Actualizar un producto (campos opcionales)

**Request:**
```json
{
  "stock": 75,
  "price": 799.99
}
```

---

#### DELETE `/api/products/:id` (Solo ADMIN)
Eliminar un producto (eliminacion fisica).

---

#### GET `/api/reports/low-stock` (Solo ADMIN)
Listar productos con stock por debajo del minimo configurado.

**Response (200):**
```json
{
  "mensaje": "Productos con stock bajo obtenidos exitosamente",
  "productos": [...],
  "cantidad": 3
}
```

---

### Ordenes (Rutas Protegidas - ADMIN y OPERATOR)

#### POST `/api/orders` (Transaccional)
Crear un nuevo pedido con verificacion y descuento de stock.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request:**
```json
{
  "items": [
    {
      "productId": "product-uuid-1",
      "quantity": 5
    },
    {
      "productId": "product-uuid-2",
      "quantity": 2
    }
  ]
}
```

**Response (201):**
```json
{
  "mensaje": "Orden creada exitosamente",
  "orden": {
    "id": "order-uuid",
    "status": "PENDING",
    "createdAt": "2026-05-28T10:30:00Z",
    "operador": {
      "id": "user-uuid",
      "correo": "operator@stockflow.com"
    },
    "orderItems": [...]
  }
}
```

**Errores Posibles:**
- `400` - Stock insuficiente
- `404` - Producto no encontrado

---

#### GET `/api/orders`
Listar todos los pedidos.

**Response (200):**
```json
{
  "mensaje": "Ordenes obtenidas exitosamente",
  "ordenes": [...]
}
```

---

#### GET `/api/orders/:id`
Obtener detalles de un pedido especifico.

**Response (200):**
```json
{
  "mensaje": "Orden obtenida exitosamente",
  "orden": { "detalles del pedido" }
}
```

---

#### PATCH `/api/orders/:id/status` (Transaccional)
Actualizar el estado de un pedido.

**Request:**
```json
{
  "status": "DISPATCHED"
}
```

**Comportamientos:**
- **PENDING -> DISPATCHED**: Cambio simple de estado
- **PENDING -> CANCELLED**: Restaura stock automaticamente
- **DISPATCHED -> CANCELLED**: Restaura stock automaticamente

**Response (200):**
```json
{
  "mensaje": "Estado de orden actualizado exitosamente",
  "orden": { "pedido actualizado" }
}
```

---

## Pruebas

### Usando la Coleccion HTTP

Se incluye un archivo `api.http` con ejemplos de todas las peticiones

**Con VS Code + REST Client:**
1. Instala la extension "REST Client"
2. Abre el archivo `api.http`
3. Haz clic en "Send Request" sobre cada peticion

### Con Postman/Bruno

1. Importa la coleccion desde `api.http`
2. Configura las variables de entorno con los tokens obtenidos
3. Ejecuta los tests

### Con cURL

```bash
# Registro
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123","role":"ADMIN"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@stockflow.com","password":"admin123"}'

# Listar productos
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/products
```

---

## Seguridad

### Autenticacion y Autorizacion
- Tokens JWT con expiracion configurable
- Roles ADMIN y OPERATOR con permisos diferenciados
- Middleware de autenticacion en rutas protegidas

### Validacion
- Esquemas Zod para validacion estricta de entrada
- Sanitizacion de datos en controladores
- Prevencion de inyeccion SQL mediante Prisma ORM

### Transacciones
- Transacciones ACID para operaciones de pedidos
- Rollback automatico en caso de fallo
- Consistencia garantizada de datos

---

## Modelos de Datos

### User
```sql
id (UUID)
email (String, Unico)
password (String, Encriptado con bcryptjs)
role (Enum: ADMIN | OPERATOR)
```

### Category
```sql
id (UUID)
name (String, Unico)
```

### Product
```sql
id (UUID)
name (String)
sku (String, Unico)
stock (Int)
minStock (Int)
price (Float)
categoryId (FK -> Category)
```

### Order
```sql
id (UUID)
operatorId (FK -> User)
status (Enum: PENDING | DISPATCHED | CANCELLED)
createdAt (DateTime)
```

### OrderItem
```sql
id (UUID)
orderId (FK -> Order)
productId (FK -> Product)
quantity (Int)
priceAtOrder (Float)
Unique: [orderId, productId]
```

---

## Scripts npm

```bash
npm run dev              # Inicia con recompilacion automatica
npm run build            # Compila TypeScript a JavaScript
npm start                # Ejecuta la version compilada
npm run db:generate      # Genera cliente Prisma
npm run db:migrate       # Ejecuta migraciones pendientes
npm run db:push          # Sincroniza schema con BD
npm run db:seed          # Siembra datos iniciales
npm run db:studio        # Abre Prisma Studio (GUI)
npm run db:reset         # Reinicia base de datos (elimina todo)
```

---

## Manejo de Errores

La API retorna codigos HTTP estandar:

| Codigo | Significado |
|--------|-------------|
| `200` | Exito (GET, PUT, PATCH) |
| `201` | Creado (POST) |
| `400` | Solicitud invalida (validacion) |
| `401` | No autenticado (token invalido/faltante) |
| `403` | No autorizado (rol insuficiente) |
| `404` | Recurso no encontrado |
| `409` | Conflicto (ej: stock insuficiente) |
| `500` | Error interno del servidor |

**Formato de error:**
```json
{
  "estado": "error",
  "mensaje": "Descripcion del error"
}
```

---

## Variables de Entorno

| Variable | Tipo | Descripcion | Default |
|----------|------|-------------|---------|
| `PORT` | Number | Puerto del servidor | 3000 |
| `DATABASE_URL` | String | URL de conexion a BD | - |
| `JWT_SECRET` | String | Clave de firma JWT | - |
| `JWT_EXPIRES_IN` | String | Expiracion de tokens | 24h |
| `NODE_ENV` | String | Ambiente (development/production) | development |
| `ALLOWED_ORIGINS` | String | Origenes CORS permitidos | http://localhost:3000 |

---

## Notas Importantes

1. **Contrasenas**: Siempre encriptadas con bcryptjs (10 salt rounds)
2. **Tokens JWT**: Incluyen userId, email y role como payload
3. **Transacciones**: Las operaciones de pedidos son atomicas
4. **Validacion**: Todos los inputs se validan con Zod antes de procesar
5. **Errores**: Centralizados en middleware global para consistencia
