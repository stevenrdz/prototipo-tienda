import { Link } from 'react-router-dom'
import { formatCurrency } from '../lib/format.ts'
import type { Product } from '../types/catalog.ts'

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0] || ''

  return (
    <article className="product-card">
      <Link className="product-card-media" to={`/producto/${product.slug}`}>
        {image ? (
          <img src={image} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-placeholder">{product.name}</div>
        )}
      </Link>
      <div className="product-card-body">
        <div className="product-card-topline">
          <span className="chip">{product.category}</span>
          {product.featured ? <span className="chip chip-contrast">Destacado</span> : null}
        </div>
        <h3>{product.name}</h3>
        <p>{product.shortDescription}</p>
        <div className="product-card-meta">
          <span>{product.variants.length ? `${product.variants.length} variantes` : 'Version unica'}</span>
          <span>
            {product.deliveryModes.includes('shipping') && product.deliveryModes.includes('pickup')
              ? 'Retiro y envio'
              : product.deliveryModes.includes('shipping')
                ? 'Solo envio'
                : 'Solo retiro'}
          </span>
        </div>
        <div className="product-card-footer">
          <div>
            <strong>{formatCurrency(product.price)}</strong>
            {product.compareAtPrice ? (
              <span>{formatCurrency(product.compareAtPrice)}</span>
            ) : null}
          </div>
          <Link className="inline-link" to={`/producto/${product.slug}`}>
            Ficha y pedido
          </Link>
        </div>
      </div>
    </article>
  )
}
