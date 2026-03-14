import { Link } from 'react-router-dom'
import { siteConfig } from '../lib/site.ts'
import { normalizeWhatsappNumber } from '../lib/whatsapp.ts'

export function ContactPage() {
  const whatsappLink = `https://wa.me/${normalizeWhatsappNumber(siteConfig.whatsappNumber)}`

  return (
    <div className="stack-lg">
      <section className="page-header">
        <div>
          <p className="eyebrow">Contacto</p>
          <h1>Canales claros para cerrar conversaciones rapido</h1>
          <p className="lead-copy">
            En este prototipo el contacto principal es WhatsApp, pero puedes sumar
            telefono, correo y horarios cuando el cliente los confirme.
          </p>
        </div>
      </section>

      <section className="info-grid">
        <article className="info-card">
          <h2>WhatsApp</h2>
          <p>{siteConfig.whatsappNumber}</p>
          <a className="primary-button" href={whatsappLink} rel="noreferrer" target="_blank">
            Abrir chat
          </a>
        </article>
        <article className="info-card">
          <h2>Email</h2>
          <p>{siteConfig.contactEmail}</p>
          <a className="ghost-button" href={`mailto:${siteConfig.contactEmail}`}>
            Escribir correo
          </a>
        </article>
        <article className="info-card">
          <h2>Ubicacion</h2>
          <p>{siteConfig.city}</p>
          <Link className="ghost-button" to="/nosotros">
            Conocer la marca
          </Link>
        </article>
      </section>
    </div>
  )
}
