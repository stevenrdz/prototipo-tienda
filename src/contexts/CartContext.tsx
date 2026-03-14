import { useEffect, useState } from 'react'
import type { CartItem, Product, ProductVariant } from '../types/catalog.ts'
import { CartContext } from './cart-context.ts'

const cartStorageKey = 'prototipo-tienda:cart'

function readStoredCart() {
  if (typeof window === 'undefined') {
    return []
  }

  const stored = window.localStorage.getItem(cartStorageKey)

  if (!stored) {
    return []
  }

  try {
    return JSON.parse(stored) as CartItem[]
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readStoredCart)

  useEffect(() => {
    window.localStorage.setItem(cartStorageKey, JSON.stringify(items))
  }, [items])

  function addItem(product: Product, variant?: ProductVariant, quantity = 1) {
    const key = `${product.id}:${variant?.id || 'base'}`
    const unitPrice = variant?.price ?? product.price
    const sku = variant?.sku || product.sku

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.key === key)

      if (existingItem) {
        return currentItems.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [
        ...currentItems,
        {
          key,
          productId: product.id,
          variantId: variant?.id,
          quantity,
          snapshot: {
            name: product.name,
            image: product.images[0] || '',
            price: unitPrice,
            sku,
            variantLabel: variant?.label || '',
            deliveryModes: product.deliveryModes,
          },
        },
      ]
    })
  }

  function updateQuantity(key: string, quantity: number) {
    if (quantity <= 0) {
      removeItem(key)
      return
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key ? { ...item, quantity } : item,
      ),
    )
  }

  function removeItem(key: string) {
    setItems((currentItems) => currentItems.filter((item) => item.key !== key))
  }

  function clearCart() {
    setItems([])
  }

  const subtotal = items.reduce(
    (runningTotal, item) => runningTotal + item.snapshot.price * item.quantity,
    0,
  )
  const totalItems = items.reduce(
    (runningTotal, item) => runningTotal + item.quantity,
    0,
  )

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
