import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore'
import { db } from './firebase.ts'
import type {
  DeliveryType,
  EditableProduct,
  Product,
  ProductVariant,
} from '../types/catalog.ts'

export const productsCollectionName = 'products'

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function createEmptyVariant(): ProductVariant {
  return {
    id: crypto.randomUUID(),
    label: '',
    size: '',
    color: '',
    presentation: '',
    weight: '',
    sku: '',
    serialNumber: '',
  }
}

export function createEmptyProduct(): EditableProduct {
  return {
    slug: '',
    name: '',
    category: '',
    shortDescription: '',
    description: '',
    price: 0,
    compareAtPrice: undefined,
    sku: '',
    serialNumber: '',
    featured: false,
    active: true,
    deliveryModes: ['pickup', 'shipping'],
    images: [],
    tags: [],
    variants: [],
  }
}

function normalizeModes(modes: unknown): DeliveryType[] {
  if (!Array.isArray(modes)) {
    return ['pickup', 'shipping']
  }

  const filtered = modes.filter(
    (mode): mode is DeliveryType => mode === 'pickup' || mode === 'shipping',
  )

  return filtered.length ? filtered : ['pickup', 'shipping']
}

function normalizeStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean)
}

function normalizeVariants(value: unknown) {
  if (!Array.isArray(value)) {
    return []
  }

  return value.map((variant) => {
    const record = typeof variant === 'object' && variant ? variant : {}
    const current = record as Partial<ProductVariant>

    return {
      id:
        typeof current.id === 'string' && current.id
          ? current.id
          : crypto.randomUUID(),
      label: typeof current.label === 'string' ? current.label.trim() : '',
      size: typeof current.size === 'string' ? current.size.trim() : '',
      color: typeof current.color === 'string' ? current.color.trim() : '',
      presentation:
        typeof current.presentation === 'string' ? current.presentation.trim() : '',
      weight: typeof current.weight === 'string' ? current.weight.trim() : '',
      sku: typeof current.sku === 'string' ? current.sku.trim() : '',
      serialNumber:
        typeof current.serialNumber === 'string' ? current.serialNumber.trim() : '',
      price:
        typeof current.price === 'number' && !Number.isNaN(current.price)
          ? current.price
          : undefined,
    }
  })
}

export function sanitizeProductInput(product: EditableProduct): EditableProduct {
  return {
    ...product,
    slug: slugify(product.slug || product.name),
    name: product.name.trim(),
    category: product.category.trim() || 'General',
    shortDescription: product.shortDescription.trim(),
    description: product.description.trim(),
    price: Number(product.price) || 0,
    compareAtPrice:
      product.compareAtPrice && !Number.isNaN(Number(product.compareAtPrice))
        ? Number(product.compareAtPrice)
        : undefined,
    sku: product.sku.trim(),
    serialNumber: product.serialNumber.trim(),
    deliveryModes: normalizeModes(product.deliveryModes),
    images: normalizeStringArray(product.images),
    tags: normalizeStringArray(product.tags),
    variants: normalizeVariants(product.variants).filter(
      (variant) =>
        variant.label ||
        variant.sku ||
        variant.color ||
        variant.size ||
        variant.presentation ||
        variant.weight,
    ),
  }
}

export function mapProductDocument(
  document: QueryDocumentSnapshot<DocumentData>,
): Product {
  const data = document.data()

  return {
    id: document.id,
    slug: typeof data.slug === 'string' && data.slug ? data.slug : slugify(data.name || ''),
    name: typeof data.name === 'string' ? data.name : '',
    category: typeof data.category === 'string' ? data.category : 'General',
    shortDescription:
      typeof data.shortDescription === 'string' ? data.shortDescription : '',
    description: typeof data.description === 'string' ? data.description : '',
    price: typeof data.price === 'number' ? data.price : 0,
    compareAtPrice:
      typeof data.compareAtPrice === 'number' ? data.compareAtPrice : undefined,
    sku: typeof data.sku === 'string' ? data.sku : '',
    serialNumber: typeof data.serialNumber === 'string' ? data.serialNumber : '',
    featured: Boolean(data.featured),
    active: data.active !== false,
    deliveryModes: normalizeModes(data.deliveryModes),
    images: normalizeStringArray(data.images),
    tags: normalizeStringArray(data.tags),
    variants: normalizeVariants(data.variants),
  }
}

export async function saveProduct(product: EditableProduct) {
  if (!db) {
    throw new Error('Firebase no esta configurado.')
  }

  const sanitized = sanitizeProductInput(product)
  const { id, ...payload } = sanitized

  if (id) {
    await updateDoc(doc(db, productsCollectionName, id), {
      ...payload,
      updatedAt: serverTimestamp(),
    })

    return id
  }

  const created = await addDoc(collection(db, productsCollectionName), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return created.id
}

export async function deleteProductById(id: string) {
  if (!db) {
    throw new Error('Firebase no esta configurado.')
  }

  await deleteDoc(doc(db, productsCollectionName, id))
}
