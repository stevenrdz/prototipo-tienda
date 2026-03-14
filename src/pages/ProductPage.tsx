import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../contexts/useCart.ts'
import { useProducts } from '../hooks/useProducts.ts'
import { formatCurrency } from '../lib/format.ts'

export function ProductPage() {
  const { slug } = useParams()
  const { products, loading } = useProducts()
  const { addItem } = useCart()
  const product = products.find((item) => item.slug === slug)
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  if (loading) {
    return <p className="empty-copy">Cargando producto...</p>
  }

  if (!product) {
    return (
      <div className="empty-state">
        <h1>Producto no encontrado</h1>
        <p>Puede que el slug haya cambiado o el producto no este activo.</p>
        <Link className="primary-button" to="/catalogo">
          Volver al catalogo
        </Link>
      </div>
    )
  }

  const effectiveVariantId =
    selectedVariantId && product.variants.some((variant) => variant.id === selectedVariantId)
      ? selectedVariantId
      : (product.variants[0]?.id ?? null)
  const effectiveImage =
    selectedImage && product.images.includes(selectedImage)
      ? selectedImage
      : (product.images[0] ?? '')
  const selectedVariant = product.variants.find(
    (variant) => variant.id === effectiveVariantId,
  )
  const currentPrice = selectedVariant?.price ?? product.price

  return (
    <div className="stack-lg">
      <nav className="breadcrumbs">
        <Link to="/">Inicio</Link>
        <span>/</span>
        <Link to="/catalogo">Catalogo</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <section className="product-detail">
        <div className="product-gallery">
          <div className="product-gallery-main">
            {effectiveImage ? (
              <img src={effectiveImage} alt={product.name} />
            ) : (
              <div className="product-placeholder">{product.name}</div>
            )}
          </div>
          <div className="thumbnail-row">
            {product.images.map((image) => (
              <button
                key={image}
                className={
                  image === effectiveImage ? 'thumbnail-button active' : 'thumbnail-button'
                }
                type="button"
                onClick={() => setSelectedImage(image)}
              >
                <img src={image} alt={product.name} />
              </button>
            ))}
          </div>
        </div>

        <div className="product-summary">
          <div className="section-heading">
            <p className="eyebrow">{product.category}</p>
            <h1>{product.name}</h1>
          </div>
          <p className="lead-copy">{product.shortDescription}</p>
          <div className="price-box">
            <strong>{formatCurrency(currentPrice)}</strong>
            {product.compareAtPrice ? (
              <span>{formatCurrency(product.compareAtPrice)}</span>
            ) : null}
          </div>

          {product.variants.length ? (
            <div className="variant-selector">
              <p className="eyebrow">Selecciona una variante</p>
              <div className="variant-button-grid">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    className={
                      variant.id === effectiveVariantId
                        ? 'variant-button variant-button-active'
                        : 'variant-button'
                    }
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                  >
                    <strong>{variant.label}</strong>
                    <span>
                      {variant.price
                        ? formatCurrency(variant.price)
                        : formatCurrency(product.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="chip-row">
            {product.deliveryModes.includes('pickup') ? <span className="chip">Retiro</span> : null}
            {product.deliveryModes.includes('shipping') ? <span className="chip">Envio</span> : null}
            {product.tags.map((tag) => (
              <span className="chip" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <div className="cta-row">
            <button
              className="primary-button"
              type="button"
              onClick={() => addItem(product, selectedVariant)}
            >
              Agregar al carrito
            </button>
            <Link className="ghost-button" to="/checkout">
              Ir al checkout
            </Link>
          </div>

          <div className="detail-copy">
            <h2>Descripcion</h2>
            <p>{product.description}</p>
            <p>SKU base: {selectedVariant?.sku || product.sku || 'No definido'}</p>
            {selectedVariant?.serialNumber || product.serialNumber ? (
              <p>Serie: {selectedVariant?.serialNumber || product.serialNumber}</p>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  )
}
