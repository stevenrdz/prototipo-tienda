import { useCart } from '../contexts/useCart.ts'
import { formatCurrency } from '../lib/format.ts'
import type { CartItem } from '../types/catalog.ts'

export function CartLineItem({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <article className="cart-line">
      <div className="cart-line-media">
        {item.snapshot.image ? (
          <img src={item.snapshot.image} alt={item.snapshot.name} />
        ) : (
          <div className="product-placeholder">{item.snapshot.name}</div>
        )}
      </div>
      <div className="cart-line-body">
        <div>
          <h3>{item.snapshot.name}</h3>
          <p>{item.snapshot.variantLabel || 'Version base'}</p>
          {item.snapshot.sku ? <span className="muted-text">SKU: {item.snapshot.sku}</span> : null}
        </div>
        <div className="cart-line-controls">
          <div className="quantity-stepper">
            <button type="button" onClick={() => updateQuantity(item.key, item.quantity - 1)}>
              -
            </button>
            <span>{item.quantity}</span>
            <button type="button" onClick={() => updateQuantity(item.key, item.quantity + 1)}>
              +
            </button>
          </div>
          <strong>{formatCurrency(item.snapshot.price * item.quantity)}</strong>
        </div>
      </div>
      <button className="text-button" type="button" onClick={() => removeItem(item.key)}>
        Eliminar
      </button>
    </article>
  )
}
