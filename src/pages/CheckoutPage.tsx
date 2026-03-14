import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/useCart.ts'
import { formatCurrency } from '../lib/format.ts'
import { siteConfig } from '../lib/site.ts'
import { buildCheckoutMessage, buildWhatsappCheckoutLink } from '../lib/whatsapp.ts'
import type { CheckoutFormValues } from '../types/catalog.ts'

export function CheckoutPage() {
  const { items, subtotal } = useCart()
  const pickupAvailable = items.every((item) => item.snapshot.deliveryModes.includes('pickup'))
  const shippingAvailable = items.every((item) =>
    item.snapshot.deliveryModes.includes('shipping'),
  )
  const [form, setForm] = useState<CheckoutFormValues>({
    customerName: '',
    customerPhone: '',
    email: '',
    deliveryType: shippingAvailable ? 'shipping' : 'pickup',
    address: '',
    city: '',
    reference: '',
    notes: '',
  })
  const deliveryType =
    form.deliveryType === 'shipping' && !shippingAvailable
      ? 'pickup'
      : form.deliveryType === 'pickup' && !pickupAvailable
        ? 'shipping'
        : form.deliveryType
  const normalizedForm = { ...form, deliveryType }

  if (!items.length) {
    return (
      <div className="empty-state">
        <h1>No hay productos para enviar a WhatsApp</h1>
        <p>Primero agrega items al carrito para construir el mensaje del pedido.</p>
        <Link className="primary-button" to="/catalogo">
          Ver catalogo
        </Link>
      </div>
    )
  }

  const messagePreview = buildCheckoutMessage(
    normalizedForm,
    items,
    subtotal,
    siteConfig.businessName,
  )
  const whatsappLink = buildWhatsappCheckoutLink(
    normalizedForm,
    items,
    subtotal,
    siteConfig.businessName,
    siteConfig.whatsappNumber,
  )
  const isValid =
    form.customerName.trim() &&
    form.customerPhone.trim() &&
    (deliveryType === 'pickup' || form.address.trim())

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isValid) {
      return
    }

    window.open(whatsappLink, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <div className="section-heading">
          <p className="eyebrow">Checkout</p>
          <h1>Completa los datos antes de abrir WhatsApp</h1>
        </div>

        <div className="admin-form-grid">
          <label>
            Nombre
            <input
              required
              value={form.customerName}
              onChange={(event) =>
                setForm({ ...form, customerName: event.target.value })
              }
            />
          </label>
          <label>
            Telefono
            <input
              required
              value={form.customerPhone}
              onChange={(event) =>
                setForm({ ...form, customerPhone: event.target.value })
              }
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
        </div>

        <div className="delivery-toggle">
          <button
            className={
              deliveryType === 'pickup'
                ? 'variant-button variant-button-active'
                : 'variant-button'
            }
            disabled={!pickupAvailable}
            type="button"
            onClick={() => setForm({ ...form, deliveryType: 'pickup' })}
          >
            Retiro en tienda
          </button>
          <button
            className={
              deliveryType === 'shipping'
                ? 'variant-button variant-button-active'
                : 'variant-button'
            }
            disabled={!shippingAvailable}
            type="button"
            onClick={() => setForm({ ...form, deliveryType: 'shipping' })}
          >
            Envio
          </button>
        </div>

        {deliveryType === 'shipping' ? (
          <div className="admin-form-grid">
            <label>
              Direccion
              <input
                required
                value={form.address}
                onChange={(event) => setForm({ ...form, address: event.target.value })}
              />
            </label>
            <label>
              Ciudad o zona
              <input
                value={form.city}
                onChange={(event) => setForm({ ...form, city: event.target.value })}
              />
            </label>
            <label>
              Referencia
              <input
                value={form.reference}
                onChange={(event) =>
                  setForm({ ...form, reference: event.target.value })
                }
              />
            </label>
          </div>
        ) : null}

        <label>
          Notas adicionales
          <textarea
            rows={4}
            value={form.notes}
            onChange={(event) => setForm({ ...form, notes: event.target.value })}
          />
        </label>

        <button className="primary-button" disabled={!isValid} type="submit">
          Enviar pedido por WhatsApp
        </button>
      </form>

      <aside className="summary-card">
        <p className="eyebrow">Resumen del pedido</p>
        <div className="stack-sm">
          {items.map((item) => (
            <div className="summary-row" key={item.key}>
              <span>
                {item.snapshot.name}
                {item.snapshot.variantLabel ? ` / ${item.snapshot.variantLabel}` : ''} x{' '}
                {item.quantity}
              </span>
              <strong>{formatCurrency(item.snapshot.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
        <div className="summary-row summary-row-strong">
          <span>Subtotal</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>
        <p className="muted-text">Vista previa del mensaje:</p>
        <pre className="message-preview">{messagePreview}</pre>
      </aside>
    </div>
  )
}
