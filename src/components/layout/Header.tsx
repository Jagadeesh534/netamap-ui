import { Search, Sun, Moon, ChevronDown, Menu, X, Globe, Check } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { usePrefs, useSearch, useText } from '../../store'
import { demo } from '../../services'

export function Header() {
  const { light, theme, language, telugu } = usePrefs()
  const t = useText()
  const { pathname } = useLocation()
  const [menu, setMenu] = useState('')
  const header = useRef<HTMLElement>(null)
  const show = useSearch((s) => s.show)
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    document.documentElement.lang = telugu ? 'te' : 'en'
  }, [light, telugu])
  useEffect(() => {
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu('')
    }
    function keys(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenu('')
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        show(true)
        setMenu('')
      }
    }
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', keys)
    return () => {
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', keys)
    }
  }, [show])
  const toggle = (key: string) => setMenu(menu === key ? '' : key)
  return (
    <header ref={header}>
      <Link className="brand" to="/" onClick={() => setMenu('')}>
        NetaMap
      </Link>
      <nav className={menu === 'nav' ? 'expanded' : ''}>
        {['/', '/representatives', '/compare', '/about'].map((to, i) => (
          <NavLink key={to} to={to} onClick={() => setMenu('')}>
            {({ isActive }) => {
              const active = isActive || (!i && /^\/(states|constituencies)\//.test(pathname))
              return (
                <span className={active ? 'active' : ''}>
                  {
                    [
                      t('Explore', 'అన్వేషించండి'),
                      t('Representatives', 'ప్రతినిధులు'),
                      t('Compare', 'పోల్చండి'),
                      t('About', 'గురించి'),
                    ][i]
                  }
                  {active && <motion.i layoutId="active-nav" />}
                </span>
              )
            }}
          </NavLink>
        ))}
      </nav>
      <div className="tools">
        {demo && (
          <Link to="/about" className="badge" title="Fictional records" onClick={() => setMenu('')}>
            <i />
            Demo Data
          </Link>
        )}
        <button
          className="icon"
          aria-label="Search"
          onClick={() => {
            show(true)
            setMenu('')
          }}
        >
          <Search />
        </button>
        <button className="icon" aria-label="Toggle theme" onClick={theme}>
          {light ? <Moon /> : <Sun />}
        </button>
        <div className="language">
          <button
            aria-label="Language"
            aria-expanded={menu === 'lang'}
            onClick={() => toggle('lang')}
          >
            <Globe />
            <span>{t('EN', 'తె')}</span>
            <ChevronDown size={14} />
          </button>
          {menu === 'lang' && (
            <div className="popover">
              {['English', 'తెలుగు'].map((l, i) => (
                <button
                  key={l}
                  onClick={() => {
                    if (!!i !== telugu) language()
                    setMenu('')
                  }}
                >
                  {l}
                  {!!i === telugu && <Check size={15} />}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          className="icon hamburger"
          aria-label="Navigation"
          aria-expanded={menu === 'nav'}
          onClick={() => toggle('nav')}
        >
          {menu === 'nav' ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
