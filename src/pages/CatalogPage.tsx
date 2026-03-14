import { useDeferredValue, useState } from 'react'
import { ProductCard } from '../components/ProductCard.tsx'
import { useProducts } from '../hooks/useProducts.ts'

export function CatalogPage() {
  const { products, loading, error } = useProducts()
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const deferredSearch = useDeferredValue(searchTerm)
  const categories = ['all', ...new Set(products.map((product) => product.category))]

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const searchValue = `${product.name} ${product.shortDescription} ${product.tags.join(' ')}`
      .toLowerCase()
      .trim()

    const matchesSearch = searchValue.includes(deferredSearch.toLowerCase().trim())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="stack-lg">
      <section className="catalog-hero">
        <div>
          <p className="eyebrow">Catalogo comercial</p>
          <h1>Explora por linea, categoria y necesidad puntual</h1>
          <p className="lead-copy">
            La idea es que la navegacion se sienta util desde el primer scroll:
            encabezado claro, filtros visibles y productos listos para detalle, carrito
            y cierre por WhatsApp.
          </p>
          <div className="catalog-meta">
            <span>{loading ? 'Cargando...' : `${filteredProducts.length} productos visibles`}</span>
            <span>Variantes por talla, color, peso o presentacion</span>
            <span>Retiro en tienda y envio</span>
          </div>
        </div>
      </section>

      <div className="filter-chip-row">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? 'filter-chip filter-chip-active' : 'filter-chip'}
            type="button"
            onClick={() => setCategory(item)}
          >
            {item === 'all' ? 'Todas' : item}
          </button>
        ))}
      </div>

      <section className="filter-bar">
        <label className="search-box">
          Buscar
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Ej. camiseta, cafe, mochila"
          />
        </label>
        <label className="search-box">
          Categoria puntual
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === 'all' ? 'Todas' : item}
              </option>
            ))}
          </select>
        </label>
      </section>

      {error ? <p className="callout warning">{error}</p> : null}

      {loading ? (
        <p className="empty-copy">Cargando catalogo...</p>
      ) : filteredProducts.length ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No encontramos productos con ese filtro.</h2>
          <p>Prueba otra categoria o limpia la busqueda.</p>
        </div>
      )}
    </div>
  )
}
