import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navItems, profile } from '../data/profile.js'
import useGoTo from '../hooks/useGoTo.js'
import useTheme from '../hooks/useTheme.js'

export default function Navbar() {
  const goTo = useGoTo()
  const [theme, toggleTheme] = useTheme()
  const { pathname } = useLocation()
  const [active, setActive] = useState(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mark the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== '/') {
      setActive(null)
      return undefined
    }
    const els = navItems.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => setOpen(false), [pathname])

  const onNav = (id) => {
    setOpen(false)
    goTo(id)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-paper transition-[border-color,background-color] duration-300 ${scrolled || open ? 'border-b border-rule' : 'border-b border-transparent'}`}>
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" onClick={() => goTo('top')} className="font-medium">
          {profile.name}
        </Link>

        <ul className="ml-auto mr-4 hidden items-center gap-8 md:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <button
                onClick={() => onNav(n.id)}
                aria-current={active === n.id ? 'true' : undefined}
                className={`py-1 text-[15px] transition-colors hover:text-ink ${active === n.id ? 'text-ink' : 'text-graphite'}`}
              >
                <span className="u-grow">
                  {n.label}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 md:-mr-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            className="group rounded p-2 text-graphite transition-colors hover:text-accent-ink"
          >
            <span className="block transition-transform duration-500 group-hover:rotate-[30deg]">{theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</span>
          </button>
          <button className="p-2 md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="wrap pb-4 md:hidden">
          {navItems.map((n) => (
            <li key={n.id}>
              <button onClick={() => onNav(n.id)} className="w-full border-t border-rule py-3 text-left">
                {n.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
