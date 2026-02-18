# Next.js Frontend - Gestión de Pedidos

**Next.js 14.2 | TypeScript 5.0 | TailwindCSS 3.4**

Frontend desarrollado para consumir microservicios Rails (OrderService + CustomerService).

## Funcionalidades Implementadas

- Vista paginada - 20 pedidos por página por cliente específico
- Cliente específico - `/orders/1`, `/orders/2`, `/orders/3`
- Crear pedidos - Formulario validado + redirección automática  
- Paginación inteligente - Botones deshabilitados correctamente
- Responsive design - Mobile/Tablet/Desktop
- UX optimizada - Loading, errores, estados vacíos

## Arquitectura

Frontend (3000) <-> OrderService Rails (3001/3002)
                            |
                       CustomerService Rails (3001/3002)

## Inicio Rápido

### Prerrequisitos

- Node.js 18+
- Microservicios Rails corriendo:
  - OrderService: http://localhost:3001 (POST /orders)
  - CustomerService: http://localhost:3002 (GET /customers)

### Instalación

```bash
# Clonar y entrar al proyecto
git clone <tu-repo> nextjs-order-app
cd nextjs-order-app

# Instalar dependencias
npm install
```

# Configuración de APIs

## Crear archivo .env.local:
```bash
NEXT_PUBLIC_ORDERS_API_URL=http://localhost:3001
NEXT_PUBLIC_CUSTOMERS_API_URL=http://localhost:3002
```

## Ejecutar la app
```bash
npm run dev
```

# Demo - Flujo Completo

- Home -> /orders
- /orders -> Cliente #2 -> /orders/2
- /orders/2 -> Ver tabla paginada (20/pág)
- Crear -> /create-order -> Cliente #2
- Formulario -> Crear Pedido -> /orders/2
- Pedido nuevo visible en paginación

Ruta              | Descripción                    | Cliente Específico
---------------------------------------------------------------
/                 | Home                           | -
/orders           | Lista clientes 1-3             | ✓
/orders/1         | Pedidos Cliente #1 (paginado)  | 1
/orders/2         | Pedidos Cliente #2 (paginado)  | 2
/orders/3         | Pedidos Cliente #3 (paginado)  | 3
/create-order     | Crear pedido                   | ID manual 1-3

# Stack Técnico
-------------

## Frontend:
- Next.js 14.2 (App Router)
- TypeScript 5.0
- TailwindCSS 3.4
- React 18
- Axios (API client)

Estructura:
├── lib/api.ts      - Cliente HTTP type-safe
├── lib/types.ts    - Interfaces Order/Customer
├── components/
│   ├── OrderList.tsx  - Tabla + Paginación
│   └── OrderForm.tsx  - Formulario
└── pages: orders/[id], create-order

Características UI/UX
---------------------

- Paginación 20/página con estados (vacío, loading, error)
- Botones deshabilitados (sin páginas anterior/siguiente)
- Formulario validado HTML5 + TypeScript
- Responsive Mobile-first (grid/tablet/desktop)
- Estados visuales Loading spinner, errores rojos
- Navegación intuitiva Botones "Volver" consistentes
- Hover effects + Transiciones suaves

Endpoints Consumidos
-------------------

Método | Endpoint                    | Microservicio
-------|------------------------------|---------------
GET    | /orders/customer/:id?page=1 | OrderService
POST   | /orders                     | OrderService
GET    | /customers/:id              | CustomerService

Estados de Paginación
---------------------

0 pedidos    -> "No hay pedidos" + botón crear
1 página     -> Anterior deshabilitado
5 páginas    -> Navegación completa
Última página-> Siguiente deshabilitado

Estructura de Carpetas
----------------------
nextjs-order-app/
├── src/
│   ├── app/                    # App Router
│   │   ├── orders/[customerId]/
│   │   │   └── page.tsx
│   │   ├── create-order/
│   │   │   └── page.tsx
│   │   ├── orders/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── components/
│   │   ├── OrderList.tsx       # Tabla + Paginación
│   │   └── OrderForm.tsx       # Formulario
│   └── lib/
│       ├── api.ts              # Cliente HTTP
│       └── types.ts            # Interfaces TS
├── .env.local                  # URLs APIs
├── tailwind.config.js
└── next.config.js