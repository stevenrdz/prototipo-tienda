export const siteConfig = {
  businessName: 'Nexo Comercial',
  tagline: 'Catalogo comercial, pedidos agiles y cierre de ventas por WhatsApp.',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || '593991306795',
  phoneDisplay: '099 130 6795',
  city: 'Guayaquil, Ecuador',
  contactEmail: 'ventas@nexocomercial.com',
  schedule: 'Lun a Vie · 09:00 a 18:00',
  about:
    'Nexo Comercial es un prototipo orientado a negocios que necesitan mostrar lineas de producto con una presencia mas seria, clara y lista para cotizar por WhatsApp desde desktop y movil.',
}

export const trustStats = [
  { value: '24 h', label: 'para responder una cotizacion comercial' },
  { value: '4', label: 'familias visuales de producto bien diferenciadas' },
  { value: '2', label: 'modalidades de entrega: retiro y envio' },
  { value: '100%', label: 'mobile first para contacto y conversion' },
]

export const productLines = [
  {
    title: 'Linea textil y uniformes',
    description:
      'Prendas, accesorios y referencias por talla o color para venta directa o pedidos corporativos.',
    note: 'Ideal para variantes visuales',
  },
  {
    title: 'Regalos y accesorios',
    description:
      'Productos de ticket medio con foco en presentacion, color y uso diario.',
    note: 'Buena categoria para bundles y kits',
  },
  {
    title: 'Gourmet y consumo',
    description:
      'Productos con peso, presentacion o formato, utiles para ventas por mensaje y recompra.',
    note: 'Funciona para peso, empaque y formato',
  },
  {
    title: 'Hogar y bienestar',
    description:
      'Catalogos mas visuales, con fotografia protagonista y cierre rapido por WhatsApp.',
    note: 'Perfecto para campañas estacionales',
  },
]

export const industries = [
  {
    title: 'Retail y tiendas especializadas',
    description: 'Catalogos ordenados, filtros claros y rutas rapidas a producto.',
  },
  {
    title: 'Equipos comerciales y distribuidores',
    description: 'Cotizacion directa sin depender de checkout con pasarela.',
  },
  {
    title: 'Corporativo y regalos empresariales',
    description: 'Productos con variantes, series y pedidos por volumen.',
  },
  {
    title: 'Eventos y activaciones',
    description: 'Presentacion rapida para vender por temporada o campaña.',
  },
]

export const servicePillars = [
  {
    title: 'Contacto visible',
    description: 'Telefono, correo y WhatsApp presentes desde arriba.',
  },
  {
    title: 'Catalogo legible',
    description: 'Jerarquia clara, familias de producto y filtros rapidos.',
  },
  {
    title: 'Pedido conversacional',
    description: 'El carrito prepara el mensaje y ventas cierra en WhatsApp.',
  },
]

export const processSteps = [
  'El cliente descubre la empresa y las lineas clave.',
  'Filtra, revisa detalle y agrega variantes al carrito.',
  'Completa datos basicos y abre WhatsApp con el pedido listo.',
]
