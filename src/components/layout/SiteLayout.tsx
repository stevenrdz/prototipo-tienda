import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../../contexts/useCart.ts'
import { siteConfig } from '../../lib/site.ts'
import { normalizeWhatsappNumber } from '../../lib/whatsapp.ts'

const navigationItems = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catalogo' },
  { to: '/contacto', label: 'Contacto' },
  { to: '/nosotros', label: 'Nosotros' },
]

export function SiteLayout() {
  const { totalItems } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const whatsappHref = `https://wa.me/${normalizeWhatsappNumber(
    siteConfig.whatsappNumber,
  )}?text=${encodeURIComponent('Hola, quiero una cotizacion.')}`
  const phoneHref = `tel:${siteConfig.whatsappNumber}`

  return (
    <div className="app-shell">
      <div className="utility-strip">
        <div className="utility-group">
          <span>{siteConfig.city}</span>
          <a href={phoneHref}>{siteConfig.phoneDisplay}</a>
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </div>
        <div className="utility-group utility-group-cta">
          <span>{siteConfig.schedule}</span>
          <a href={whatsappHref} rel="noreferrer" target="_blank">
            Cotizar ahora
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="header-bar">
          <Link className="brand-link" to="/">
            <span className="brand-mark">PT</span>
            <div>
              <strong>{siteConfig.businessName}</strong>
              <span>{siteConfig.tagline}</span>
            </div>
          </Link>
          <button
            aria-expanded={menuOpen}
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((currentValue) => !currentValue)}
          >
            Menu
          </button>
          <nav
            className={menuOpen ? 'site-nav site-nav-open' : 'site-nav'}
            aria-label="Navegacion principal"
          >
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link-active' : 'nav-link'
                }
                to={item.to}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="ghost-button" href={whatsappHref} rel="noreferrer" target="_blank">
              WhatsApp
            </a>
            <Link className="cart-button" to="/carrito">
              Carrito
              <span>{totalItems}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-block">
            <p className="eyebrow">Catalogo comercial</p>
            <h2>Una presencia digital mas clara, moderna y orientada a cotizacion.</h2>
            <p className="muted-text">
              Pensado para negocios que necesitan mostrar lineas de producto y cerrar
              pedidos por conversacion, no por friccion.
            </p>
          </div>

          <div className="footer-block">
            <h3>Accesos</h3>
            <div className="footer-links">
              {navigationItems.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
              <Link to="/admin/login">Admin</Link>
            </div>
          </div>

          <div className="footer-block">
            <h3>Contacto</h3>
            <div className="footer-links">
              <a href={phoneHref}>{siteConfig.phoneDisplay}</a>
              <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
              <a href={whatsappHref} rel="noreferrer" target="_blank">
                WhatsApp comercial
              </a>
            </div>
          </div>

          <div className="footer-block">
            <h3>Accion</h3>
            <div className="footer-actions">
              <Link className="primary-button" to="/catalogo">
                Ver catalogo
              </Link>
              <Link className="ghost-button" to="/checkout">
                Probar checkout
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
