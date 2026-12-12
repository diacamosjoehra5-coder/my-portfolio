import { ArrowUp } from 'lucide-react'
import { navLinks, profile, socials } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-espresso text-cream">
      <div className="section-shell py-10 lg:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#home"
              className="inline-flex items-baseline gap-1 font-display text-2xl font-semibold tracking-tight text-warmwhite"
            >
              {profile.name}
              <span className="text-caramel">.</span>
            </a>
            <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-cream/70">
              IT student &amp; aspiring developer — learning in public, building with care.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-[13px] font-medium text-cream/70 transition hover:text-warmwhite"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map((social) => {
              const Icon = social.icon
              const external = social.href.startsWith('http')
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={external ? `${social.label} (opens in a new tab)` : social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-cream/80 transition hover:border-caramel hover:bg-white/10 hover:text-warmwhite"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-cream/60">
            © {year} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/70 transition hover:text-warmwhite"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
              <ArrowUp size={14} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
