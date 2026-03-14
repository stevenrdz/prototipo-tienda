import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { sampleProducts } from '../data/sampleProducts.ts'
import { db } from '../lib/firebase.ts'
import { mapProductDocument, productsCollectionName } from '../lib/products.ts'
import type { Product } from '../types/catalog.ts'

type UseProductsOptions = {
  includeInactive?: boolean
  featuredOnly?: boolean
}

function filterProducts(products: Product[], options: UseProductsOptions) {
  return products.filter((product) => {
    if (!options.includeInactive && !product.active) {
      return false
    }

    if (options.featuredOnly && !product.featured) {
      return false
    }

    return true
  })
}

export function useProducts(options: UseProductsOptions = {}) {
  const { includeInactive = false, featuredOnly = false } = options
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(Boolean(db))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!db) {
      return
    }

    const productsQuery = query(
      collection(db, productsCollectionName),
      orderBy('name'),
    )

    const unsubscribe = onSnapshot(
      productsQuery,
      (snapshot) => {
        const nextProducts = snapshot.docs.map(mapProductDocument)
        setProducts(filterProducts(nextProducts, { includeInactive, featuredOnly }))
        setError('')
        setLoading(false)
      },
      () => {
        setError(
          'No se pudo leer Firestore. Se muestran productos de ejemplo para continuar con el demo.',
        )
        setProducts(filterProducts(sampleProducts, { includeInactive, featuredOnly }))
        setLoading(false)
      },
    )

    return unsubscribe
  }, [featuredOnly, includeInactive])

  if (!db) {
    return {
      products: filterProducts(sampleProducts, { includeInactive, featuredOnly }),
      loading: false,
      error: '',
    }
  }

  return { products, loading, error }
}
