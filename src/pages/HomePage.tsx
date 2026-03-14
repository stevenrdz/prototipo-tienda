import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard.tsx'
import { useProducts } from '../hooks/useProducts.ts'
import {
  industries,
  processSteps,
  productLines,
  servicePillars,
  trustStats,
} from '../lib/site.ts'

export function HomePage() {
  const { products, loading } = useProducts({ featuredOnly: true })

  return (
    <div className="stack-xl">
      <section className="hero-shell">
        <div className="hero-copy">
          <div className="hero-label-row">
            <p className="eyebrow">Nexo Comercial</p>
            <span className="status-pill">Web y movil optimizados</span>
          </div>
          <h1>Exhibe lineas de producto y convierte consultas en pedidos por WhatsApp.</h1>
          <p className="lead-copy">
            La propuesta toma la estructura comercial de un sitio corporativo con
            catalogo, pero la lleva a una interfaz mas actual, mas clara y mejor
            resuelta para conversion en desktop y movil.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/catalogo">
              Explorar lineas
            </Link>
            <Link className="ghost-button" to="/contacto">
              Solicitar contacto
            </Link>
          </div>
          <div className="hero-pillar-grid">
            {servicePillars.map((pillar) => (
              <article className="hero-pillar" key={pillar.title}>
                <strong>{pillar.title}</strong>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="hero-showcase">
          <article className="hero-highlight-card">
            <p className="eyebrow">Presentacion comercial</p>
            <h2>Catalogo con estructura seria, visual y accionable.</h2>
            <p>
              Contacto arriba, familias bien separadas, fichas de producto limpias y un
              checkout conversacional que evita friccion.
            </p>
          </article>
          <div className="line-grid line-grid-compact">
            {productLines.map((line) => (
              <article className="line-card" key={line.title}>
                <p className="eyebrow">{line.note}</p>
                <h3>{line.title}</h3>
                <p>{line.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        {trustStats.map((item) => (
          <article className="stat-card" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="section-block">
        <div className="section-heading-inline">
          <div>
            <p className="eyebrow">Lineas de negocio</p>
            <h2>Una portada que vende mejor porque organiza mejor</h2>
          </div>
        </div>
        <div className="line-grid">
          {productLines.map((line, index) => (
            <article className="line-card line-card-featured" key={line.title}>
              <span className="line-index">{`0${index + 1}`}</span>
              <h3>{line.title}</h3>
              <p>{line.description}</p>
              <strong>{line.note}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="sector-section">
        <div className="section-heading-inline">
          <div>
            <p className="eyebrow">Sectores atendidos</p>
            <h2>El sitio se siente comercial desde la primera pantalla</h2>
          </div>
          <Link className="inline-link" to="/contacto">
            Solicitar propuesta
          </Link>
        </div>
        <div className="sector-layout">
          <div className="process-list">
            {processSteps.map((step, index) => (
              <article className="process-item" key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
          <div className="industry-grid">
            {industries.map((industry) => (
              <article className="industry-card" key={industry.title}>
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading-inline">
          <div>
            <p className="eyebrow">Destacados</p>
            <h2>Productos para presentar el demo al cliente</h2>
          </div>
          <Link className="inline-link" to="/catalogo">
            Ver catalogo completo
          </Link>
        </div>
        {loading ? (
          <p className="empty-copy">Cargando productos...</p>
        ) : (
          <div className="product-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="quote-banner">
        <div>
          <p className="eyebrow">Checkout conversacional</p>
          <h2>El sitio no cobra: organiza el pedido y lo manda listo a WhatsApp.</h2>
          <p className="lead-copy">
            Eso acelera el demo, evita complejidad tecnica innecesaria y deja un flujo
            comercial que el cliente entiende rapido.
          </p>
        </div>
        <div className="footer-actions">
          <Link className="primary-button" to="/checkout">
            Probar checkout
          </Link>
          <Link className="ghost-button" to="/catalogo">
            Ver referencias
          </Link>
        </div>
      </section>
    </div>
  )
}
