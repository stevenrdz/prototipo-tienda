export type DeliveryType = 'pickup' | 'shipping'

export type ProductVariant = {
  id: string
  label: string
  size: string
  color: string
  presentation: string
  weight: string
  sku: string
  serialNumber: string
  price?: number
}

export type Product = {
  id: string
  slug: string
  name: string
  category: string
  shortDescription: string
  description: string
  price: number
  compareAtPrice?: number
  sku: string
  serialNumber: string
  featured: boolean
  active: boolean
  deliveryModes: DeliveryType[]
  images: string[]
  tags: string[]
  variants: ProductVariant[]
}

export type EditableProduct = Omit<Product, 'id'> & {
  id?: string
}

export type CartItemSnapshot = {
  name: string
  image: string
  price: number
  sku: string
  variantLabel: string
  deliveryModes: DeliveryType[]
}

export type CartItem = {
  key: string
  productId: string
  variantId?: string
  quantity: number
  snapshot: CartItemSnapshot
}

export type CheckoutFormValues = {
  customerName: string
  customerPhone: string
  email: string
  deliveryType: DeliveryType
  address: string
  city: string
  reference: string
  notes: string
}
