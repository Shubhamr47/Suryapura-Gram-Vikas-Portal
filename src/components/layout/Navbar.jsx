import { useEffect, useState } from 'react'
import { Menu, Sprout } from 'lucide-react'
import { NAV_LINKS, SITE } from '../../constants/site'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { scrollToSection } from '../../utils/scrollToSection'
import MobileMenu from './MobileMenu'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(NAV_LINKS.map((link) => link.href))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-white/88 shadow-lg shadow-slate-900/8 backdrop-blur-xl' : 'bg-white/15 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex min-w-0 items-center gap-3 text-left"
            aria-label="Go to home"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-700/25 transition hover:scale-105">
              <Sprout size={23} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-emerald-700">{SITE.shortName}</span>
              <span className="block truncate text-base font-extrabold text-slate-950 sm:text-lg">{SITE.name}</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/65 p-1 shadow-sm backdrop-blur-xl lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollToSection(link.href)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeId === link.href
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-700/20'
                    : 'text-slate-700 hover:bg-white hover:text-emerald-700'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('volunteer')}
              className="hidden rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600 md:inline-flex"
            >
              विकास मिशन से जुड़ें
            </button>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-slate-200 bg-white/85 text-slate-800 shadow-sm lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

export default Navbar
