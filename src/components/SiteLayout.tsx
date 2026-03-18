import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { footerLinks, navItems } from '../data/siteContent'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.94 8.5A1.56 1.56 0 1 1 6.9 5.38a1.56 1.56 0 0 1 .04 3.12ZM5.6 9.7h2.64v8.7H5.6Zm4.3 0h2.53v1.2h.04c.35-.67 1.22-1.38 2.5-1.38 2.68 0 3.17 1.76 3.17 4.04v4.84H15.5V14.1c0-1.03-.02-2.35-1.43-2.35-1.43 0-1.65 1.11-1.65 2.27v4.38H9.9Z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.9 3H21l-4.6 5.25L21.8 21h-4.23l-3.32-4.91L9.95 21H7.84l4.92-5.62L2.2 3h4.34l3 4.54L13.56 3h2.1l-4.42 5.05 3.08 4.61Z" />
    </svg>
  )
}

export function SiteLayout() {
  const location = useLocation()
  const pageTitle =
    navItems.find((item) => item.path === location.pathname)?.label ??
    'Karmita Pandey'

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="brand-lockup">
          <p className="brand-name">Karmita Pandey</p>
          <p className="brand-tag">Theoria. Praxis. Philia.</p>
        </div>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
              }
              key={item.path}
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="site-main" key={location.pathname}>
        <div className="page-eyebrow">{pageTitle}</div>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-socials">
          {footerLinks.map((link) => (
            <a
              aria-label={link.label}
              className="social-link"
              href={link.href}
              key={link.href}
              rel="noreferrer"
              target="_blank"
            >
              {link.label === 'LinkedIn' ? <LinkedInIcon /> : <XIcon />}
            </a>
          ))}
        </div>

        <div className="footer-contact">
          <a href="mailto:karmitapandey@gmail.com">karmitapandey@gmail.com</a>
          <a href="tel:+918954086003">+91 8954086003</a>
        </div>
      </footer>
    </div>
  )
}
