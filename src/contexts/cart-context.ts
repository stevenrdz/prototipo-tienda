import { createContext } from 'react'
import type { CartItem, Product, ProductVariant } from '../types/catalog.ts'

export type CartContextValue = {
  items: CartItem[]
  totalItems: number
  subtotal: number
  addItem: (product: Product, variant?: ProductVariant, quantity?: number) => void
  updateQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | undefined>(undefined)
