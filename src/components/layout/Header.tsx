import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, Phone } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import Logo from '@/components/ui/Logo'
import { buttonClass } from '@/components/ui/Button'
import { company } from '@/data/projects'
import { telHref } from '@/lib/text'
import MegaMenu from './MegaMenu'
import MobileMenu from './MobileMenu'
import { NAV_LINKS, hasOverlayHero, isProjectPage } from './nav'

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const megaRef = useRef<HTMLLIElement>(null)
  const hoverTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation (incl. back/forward), adjusting state during render.
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setMegaOpen(false)
    setMobileOpen(false)
  }

  // Escape + outside click close the mega-menu.
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        megaRef.current?.querySelector('button')?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [megaOpen])

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const solid = !hasOverlayHero(pathname) || scrolled || megaOpen
  const invert = !solid
  const enquireHref = isProjectPage(pathname) ? `${pathname}#enquire` : '/contact#enquire'
  const phone = company.phones[0]

  const hoverOpen = (open: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setMegaOpen(open), open ? 80 : 180)
  }

  const linkClass = (active: boolean) =>
    `relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      invert ? 'text-white/90 hover:text-white' : 'text-ink-soft hover:text-ink'
    } ${active ? (invert ? 'text-white' : 'text-brand') : ''}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-300 ${
        solid
          ? 'bg-surface/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md'
          : 'bg-gradient-to-b from-black/45 to-transparent'
      }`}
    >
      <div className="container-site flex h-18 items-center justify-between gap-4">
        <Link to="/" aria-label={`${company.name} home`} className="shrink-0">
          <Logo invert={invert} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              'mega' in link ? (
                <li
                  key={link.to}
                  ref={megaRef}
                  onPointerEnter={hoverOpen(true)}
                  onPointerLeave={hoverOpen(false)}
                >
                  <button
                    type="button"
                    className={`${linkClass(pathname.startsWith('/projects'))} inline-flex items-center gap-1`}
                    aria-expanded={megaOpen}
                    aria-controls="mega-menu"
                    onClick={() => setMegaOpen((v) => !v)}
                  >
                    Projects
                    <ChevronDown
                      className={`size-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence>
                    {megaOpen && <MegaMenu id="mega-menu" onNavigate={() => setMegaOpen(false)} />}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={link.to}>
                  <NavLink to={link.to} end className={({ isActive }) => linkClass(isActive)}>
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {phone && (
            <a
              href={telHref(phone)}
              className={`grid size-11 place-items-center rounded-full transition-colors ${
                invert ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-ink/5'
              }`}
              aria-label={`Call ${phone}`}
            >
              <Phone className="size-5" aria-hidden="true" />
            </a>
          )}
          <Link
            to={enquireHref}
            className={`${buttonClass(invert ? 'light' : 'primary', 'md')} hidden sm:inline-flex`}
          >
            Enquire
          </Link>
          <button
            type="button"
            className={`grid size-11 place-items-center rounded-full lg:hidden ${
              invert ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-ink/5'
            }`}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && <MobileMenu id="mobile-menu" onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </header>
  )
}
