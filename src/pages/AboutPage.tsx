import { siteConfig } from '../lib/site.ts'

export function AboutPage() {
  return (
    <div className="stack-lg">
      <section className="page-header">
        <div>
          <p className="eyebrow">Sobre nosotros</p>
          <h1>Una estructura pensada para vender aunque la marca aun no este definida.</h1>
          <p className="lead-copy">{siteConfig.about}</p>
        </div>
      </section>

      <section className="info-grid">
        <article className="info-card">
          <h2>Branding provisional</h2>
          <p>
            Como el cliente aun no tiene identidad visual, este demo usa una linea neutra
            y profesional que luego se reemplaza por logo, colores y tono de marca.
          </p>
        </article>
        <article className="info-card">
          <h2>Contenido minimo</h2>
          <p>
            Para la version inicial basta con propuesta de valor, fotos de productos,
            politicas de entrega y datos de contacto.
          </p>
        </article>
        <article className="info-card">
          <h2>Iteracion siguiente</h2>
          <p>
            Cuando el negocio valide el flujo, se puede sumar analytics, banners,
            categorias reales y un panel admin mas robusto.
          </p>
        </article>
      </section>
    </div>
  )
}
