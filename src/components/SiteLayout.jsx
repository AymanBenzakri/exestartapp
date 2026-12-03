import { useState } from 'react'
import { ArrowRight, Gamepad2, Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Button } from './Button'
import { useClub } from '../context/useClub'

const publicLinks = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/about', label: 'À propos' },
  { to: '/zones', label: 'Gaming zones' },
  { to: '/kids-zone', label: 'Kids Zone' },
  { to: '/cafe', label: 'Café' },
  { to: '/store', label: 'Store' },
  { to: '/tournaments', label: 'Tournois' },
]

export function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { session, logout, cartCount } = useClub()

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app-shell">
      <header className="site-header is-scrolled">
        <div className="nav-wrap">
          <Link className="brand" to="/" aria-label="Nexus Gaming Club, accueil" onClick={closeMenu}>
            <span className="brand-mark"><Gamepad2 size={20} /></span>
            <span className="brand-copy"><b>NEXUS</b><small>GAMING CLUB</small></span>
          </Link>
          <Button
            className="mobile-menu-button"
            variant="ghost"
            size="sm"
            radius="rounded"
            iconOnly
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </Button>
          <nav className={`main-nav ${menuOpen ? 'menu-open' : ''}`} aria-label="Navigation principale">
            {publicLinks.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} onClick={closeMenu}>{label}</NavLink>
            ))}
            <div className="mobile-nav-actions">
              <Button as={NavLink} variant="outline" to={session ? '/account' : '/login'} onClick={closeMenu}>
                {session ? 'Mon compte' : 'Connexion'}
              </Button>
              <Button as={NavLink} variant="neon-cyan" to="/booking" onClick={closeMenu}>
                Réserver <ArrowRight size={15} />
              </Button>
            </div>
          </nav>
          <div className="nav-actions">
            <Button as={NavLink} className="bag-button" variant="neon-blue" size="sm" radius="pill" iconOnly to="/cart" aria-label={`Panier, ${cartCount} article(s)`}>
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </Button>
            {session ? (
              <div className="signed-in">
                <NavLink to={session.role === 'Admin' ? '/admin' : '/account'} className="signed-account">
                  <UserRound size={14} /> {session.name}
                </NavLink>
                <Button type="button" className="signout-button" variant="danger" size="sm" radius="pill" iconOnly aria-label="Se déconnecter" onClick={logout}>
                  <X size={14} />
                </Button>
              </div>
            ) : (
              <Button as={NavLink} className="nav-login" variant="ghost" size="sm" to="/login">Connexion <UserRound size={14} /></Button>
            )}
            <Button as={NavLink} className="nav-book" variant="neon-gradient" to="/booking">Réserver <ArrowRight size={15} /></Button>
          </div>
        </div>
      </header>
      <Outlet />
      <SiteFooter />
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand">
          <Link className="brand" to="/">
            <span className="brand-mark"><Gamepad2 size={20} /></span>
            <span className="brand-copy"><b>NEXUS</b><small>GAMING CLUB</small></span>
          </Link>
          <p>PLAY. COMPETE. ENJOY.<br />Ton prochain niveau commence ici.</p>
        </div>
        <div className="footer-links">
          <span>EXPLORER</span>
          <Link to="/zones">Gaming zones</Link>
          <Link to="/kids-zone">Kids Zone</Link>
          <Link to="/cafe">Gaming Café</Link>
          <Link to="/store">Gaming Store</Link>
          <Link to="/tournaments">Tournois</Link>
        </div>
        <div className="footer-links">
          <span>LE CLUB</span>
          <Link to="/about">À propos</Link>
          <Link to="/memberships">Abonnements</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/account">Mon compte</Link>
          <Link to="/admin">Admin</Link>
        </div>
        <div className="footer-newsletter">
          <span>CONTACT</span>
          <p>Une question ou une idée de tournoi ? Écris-nous.</p>
          <Link className="text-link" to="/contact">Contacter le club <ArrowRight size={14} /></Link>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© 2026 NEXUS GAMING CLUB · PROJET DE DÉMONSTRATION</span>
        <span>FR · DH</span>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
