
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import T, { useLang } from './T'
import { useOrder } from './Order'
import { site } from '../data/site'

const links = [
  { to: '/', en: 'Home', ta: 'முகப்பு' },
  { to: '/menu', en: 'Menu', ta: 'மெனு' },
  { to: '/hall', en: 'Inno Hall', ta: 'இன்னோ ஹால்' },
  { to: '/services', en: 'Services', ta: 'சேவைகள்' },
  { to: '/contact', en: 'Contact', ta: 'தொடர்பு' },
]

const modes = [
  { id: 'both', label: 'EN + த' },
  { id: 'en', label: 'EN' },
  { id: 'ta', label: 'தமிழ்' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { lang, setLang } = useLang()
  const { count } = useOrder()
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="topbar">
        <div className="container topbar__in">
          <span>📍 {site.address}</span>
          <a href={`tel:${site.phones[0].tel}`}>
            📞 {site.phones[0].label} / {site.phones[1].label}
          </a>
        </div>
      </div>

      <div className="container header__in">
        <Link to="/" onClick={close} aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={close}
            >
              <T en={l.en} ta={l.ta} />
            </NavLink>
          ))}

          <NavLink to="/order" className="cartlink" onClick={close}>
            🛒 <T en="My Order" ta="என் ஆர்டர்" as="span" className="inline" />
            {count > 0 && <b>{count}</b>}
          </NavLink>

          <div className="lang" role="group" aria-label="Language">
            {modes.map((m) => (
              <button
                key={m.id}
                className={lang === m.id ? 'is-on' : ''}
                onClick={() => setLang(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </nav>

        <button
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
