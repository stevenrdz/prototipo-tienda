import type { CartItem, CheckoutFormValues } from '../types/catalog.ts'
import { formatCurrency } from './format.ts'

export function normalizeWhatsappNumber(value: string) {
  const digits = value.replace(/\D/g, '')

  if (digits.startsWith('593')) {
    return digits
  }

  if (digits.length === 10 && digits.startsWith('0')) {
    return `593${digits.slice(1)}`
  }

  return digits
}

export function buildCheckoutMessage(
  form: CheckoutFormValues,
  items: CartItem[],
  subtotal: number,
  businessName: string,
) {
  const lines = [
    `Hola, quiero confirmar este pedido en ${businessName}:`,
    '',
    ...items.flatMap((item, index) => [
      `${index + 1}. ${item.snapshot.name}${
        item.snapshot.variantLabel ? ` (${item.snapshot.variantLabel})` : ''
      }`,
      `Cantidad: ${item.quantity}`,
      `Precio unitario: ${formatCurrency(item.snapshot.price)}`,
      item.snapshot.sku ? `SKU: ${item.snapshot.sku}` : '',
      '',
    ]),
    `Subtotal: ${formatCurrency(subtotal)}`,
    `Entrega: ${
      form.deliveryType === 'shipping' ? 'Envio a domicilio' : 'Retiro en tienda'
    }`,
    `Cliente: ${form.customerName}`,
    `Telefono: ${form.customerPhone}`,
    form.email ? `Email: ${form.email}` : '',
    form.deliveryType === 'shipping' ? `Direccion: ${form.address}` : '',
    form.deliveryType === 'shipping' ? `Ciudad/Zona: ${form.city}` : '',
    form.reference ? `Referencia: ${form.reference}` : '',
    form.notes ? `Notas: ${form.notes}` : '',
  ]

  return lines.filter(Boolean).join('\n')
}

export function buildWhatsappCheckoutLink(
  form: CheckoutFormValues,
  items: CartItem[],
  subtotal: number,
  businessName: string,
  whatsappNumber: string,
) {
  const phone = normalizeWhatsappNumber(whatsappNumber)
  const message = buildCheckoutMessage(form, items, subtotal, businessName)

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
