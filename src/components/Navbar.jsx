import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../data/content'

const sectionIds = navLinks.map((link) => link.id)

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    ids.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [ids])

  return active
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-coffee/10 bg-warmwhite/85 shadow-[0_1px_0_rgba(48,35,29,0.04)] backdrop-blur-xl'
          : 'border-b border-transparent bg-warmwhite/60 backdrop-blur-md'
      }`}
    >
      <div className="section-shell flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label="Joehra — back to home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-espresso font-display text-lg font-semibold text-warmwhite shadow-soft transition group-hover:bg-coffee">
            J
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-espresso">
            Joehra<span className="text-caramel">.</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-coffee/10 bg-white/50 p-1 backdrop-blur md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? 'true' : undefined}
              className={`rounded-full px-4 py-2 text-sm transition duration-200 ${
                active === link.id
                  ? 'bg-cream font-semibold text-espresso'
                  : 'font-medium text-mocha hover:bg-cream/70 hover:text-espresso'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-primary hidden px-5 py-2.5 md:inline-flex">
            Let&apos;s talk
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-coffee/15 bg-white/60 text-espresso transition hover:border-caramel hover:bg-cream md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-coffee/10 bg-warmwhite/95 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile" className="section-shell flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.id ? 'true' : undefined}
                className={`rounded-xl px-4 py-3 text-sm transition ${
                  active === link.id
                    ? 'bg-cream font-semibold text-espresso'
                    : 'font-medium text-coffee hover:bg-cream/60'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-3">
              Let&apos;s talk
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
