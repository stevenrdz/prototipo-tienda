# Prototipo Tienda

Demo de tienda para cliente con:

- inicio y presentacion
- catalogo de productos
- detalle de producto
- carrito
- checkout sin pago que envia el pedido a WhatsApp
- contacto
- sobre nosotros
- panel admin para crear, editar y eliminar productos

## Stack

- `React + TypeScript + Vite`
- `Firebase Auth` para login admin
- `Firestore` para productos
- `Cloudflare Pages` para despliegue del frontend

La app publica funciona aunque Firebase no este configurado: muestra productos demo y permite recorrer el flujo completo hasta WhatsApp.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Variables de entorno

Copia `.env.example` a `.env` y completa:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_WHATSAPP_NUMBER=593991306795
```

## Firebase

### 1. Auth

- habilita `Email/Password` en Firebase Authentication
- crea el usuario administrador manualmente desde la consola

### 2. Firestore

Crea una coleccion `products`.

Cada documento puede usar esta estructura:

```json
{
  "slug": "camiseta-urbana",
  "name": "Camiseta Urbana",
  "category": "Moda",
  "shortDescription": "Algodon premium con corte relajado.",
  "description": "Descripcion larga del producto.",
  "price": 18,
  "compareAtPrice": 22,
  "sku": "MOD-001",
  "serialNumber": "SER-MOD-001",
  "featured": true,
  "active": true,
  "deliveryModes": ["pickup", "shipping"],
  "images": ["https://..."],
  "tags": ["nuevo", "moda"],
  "variants": [
    {
      "id": "camiseta-negra-m",
      "label": "Negra / M",
      "size": "M",
      "color": "Negro",
      "presentation": "",
      "weight": "",
      "sku": "MOD-001-NG-M",
      "serialNumber": "SER-MOD-001-NGM",
      "price": 18
    }
  ]
}
```

Las reglas base estan en [firestore.rules](/c:/Users/Steven/Desktop/Portafolio/Carrito/firestore.rules).

Nota:
- en esta opcion A no se suben imagenes a Firebase Storage
- las imagenes se manejan como URLs dentro del producto

## Rutas principales

- `/`
- `/catalogo`
- `/producto/:slug`
- `/carrito`
- `/checkout`
- `/contacto`
- `/nosotros`
- `/admin/login`
- `/admin/productos`

## Cloudflare Pages

Config recomendada:

- `Framework preset`: `Vite`
- `Build command`: `npm run build`
- `Build output directory`: `dist`

El archivo [public/_redirects](/c:/Users/Steven/Desktop/Portafolio/Carrito/public/_redirects) deja el fallback SPA listo para rutas del frontend.

## Estado actual

- storefront publico listo
- carrito con `localStorage`
- checkout por WhatsApp listo
- admin CRUD listo a nivel UI y Firestore
- fallback con productos demo listo
- `lint` y `build` pasando

## Siguiente paso recomendado

1. Crear el proyecto Firebase
2. Completar `.env`
3. Crear el usuario admin en Auth
4. Crear la coleccion `products`
5. Desplegar en Cloudflare Pages
