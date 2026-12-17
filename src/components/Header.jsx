import { assetUrl } from '../utils/assets.js'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { business } from '../config/business'

const links = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Plants', '/plants'],
  ['Services', '/services'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
  ['Order Plants', '/order'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label={business.name}>
          <img className="brand-logo" src={assetUrl("/images/nursery-logo-new.jpeg")} alt="" />
          <span className="brand-copy"><strong>{business.name}</strong><small>{business.nativeName}</small></span>
        </Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'main-nav is-open' : 'main-nav'}>
          {links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
  )
}