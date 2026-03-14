import { Link } from 'react-router-dom'
import { CartLineItem } from '../components/CartLineItem.tsx'
import { useCart } from '../contexts/useCart.ts'
import { formatCurrency } from '../lib/format.ts'

export function CartPage() {
  const { items, subtotal, totalItems, clearCart } = useCart()

  if (!items.length) {
    return (
      <div className="empty-state">
        <h1>Tu carrito esta vacio</h1>
        <p>Agrega productos al demo para probar el flujo completo de compra.</p>
        <Link className="primary-button" to="/catalogo">
          Ir al catalogo
        </Link>
      </div>
    )
  }

  return (
    <div className="cart-layout">
      <section className="stack-md">
        <div className="section-heading">
          <p className="eyebrow">Carrito</p>
          <h1>{totalItems} items listos para checkout</h1>
        </div>
        {items.map((item) => (
          <CartLineItem key={item.key} item={item} />
        ))}
      </section>

      <aside className="summary-card">
        <p className="eyebrow">Resumen</p>
        <div className="summary-row">
          <span>Subtotal</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>
        <div className="summary-row">
          <span>Pago online</span>
          <strong>No aplica</strong>
        </div>
        <p className="muted-text">
          El checkout abre WhatsApp con el pedido y los datos del cliente.
        </p>
        <div className="stack-sm">
          <Link className="primary-button" to="/checkout">
            Continuar al checkout
          </Link>
          <button className="ghost-button" type="button" onClick={clearCart}>
            Vaciar carrito
          </button>
        </div>
      </aside>
    </div>
  )
}
