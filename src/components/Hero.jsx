import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Image as ImageIcon,
  Mail,
  Sparkles,
} from 'lucide-react'
import Reveal from './Reveal'
import { heroFacts, profile, socials } from '../data/content'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-glow absolute inset-0" />
        <div className="bg-grid absolute inset-0 opacity-70" />
      </div>

      <div className="section-shell relative flex flex-col justify-center pb-16 pt-14 sm:pt-20 lg:min-h-[calc(100svh-5rem)] lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-coffee/10 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-mocha backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-caramel opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-caramel" />
                </span>
                Open to internships &amp; collaborations
              </span>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-mocha">
                Hello, I&apos;m <span className="text-espresso">{profile.name}</span>.
              </p>
              <h1 className="mt-4 max-w-xl text-balance text-4xl leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.75rem]">
                Future IT Professional
                <span className="mt-1 block italic text-mocha">&amp; Aspiring Developer.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-mocha sm:text-base">
                An Information Technology student with a growing love for technology,
                programming, and the craft of building digital solutions. I&apos;m learning
                by creating — turning ideas into clean, useful experiences one project at a time.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary">
                  View My Projects
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <a href="#contact" className="btn-secondary">
                  <Mail size={16} aria-hidden="true" />
                  Contact Me
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mocha">
                  Connect
                </span>
                <span aria-hidden="true" className="hidden h-px w-8 bg-coffee/15 sm:block" />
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
                        aria-label={
                          external ? `${social.label} (opens in a new tab)` : social.label
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-coffee/15 bg-white/60 text-mocha transition duration-300 hover:-translate-y-0.5 hover:border-caramel hover:bg-caramel hover:text-espresso"
                      >
                        <Icon size={16} aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={200} className="relative mx-auto w-full max-w-sm lg:max-w-md">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] border border-caramel/40"
              />

              <div
                role="img"
                aria-label={`Portrait placeholder for ${profile.name}`}
                className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-gradient-to-br from-cream via-beige to-[#e4d3c1] shadow-lift"
              >
                <div className="bg-dots absolute inset-0 opacity-40" aria-hidden="true" />

                <div className="relative flex aspect-[4/5] w-full flex-col justify-between p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/70 bg-warmwhite/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-mocha backdrop-blur">
                      Portfolio · 2026
                    </span>
                    <ImageIcon size={18} className="text-mocha/70" aria-hidden="true" />
                  </div>

                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/80 bg-warmwhite/80 font-display text-5xl font-medium text-espresso shadow-soft backdrop-blur">
                      {profile.name.charAt(0)}
                    </div>
                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-mocha">
                      Profile photo coming soon
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-warmwhite/85 p-4 shadow-soft backdrop-blur">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-caramel/20 text-mocha">
                      <GraduationCap size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold leading-snug text-espresso">
                        BS Information Technology
                      </p>
                      <p className="mt-0.5 text-[11px] text-mocha">
                        Student · Aspiring developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-2 top-16 hidden rotate-3 items-center gap-2 rounded-2xl bg-espresso px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-warmwhite shadow-lift sm:flex lg:-right-5">
                <Sparkles size={14} className="text-caramel" aria-hidden="true" />
                Learning React
              </div>

              <a
                href="#projects"
                aria-label="Jump to projects"
                className="absolute -bottom-5 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-coffee/15 bg-warmwhite text-espresso shadow-soft transition hover:-translate-y-0.5 hover:border-caramel hover:bg-caramel sm:right-8"
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={380} className="mt-14 border-t border-coffee/10 pt-6 lg:mt-20">
          <dl className="grid gap-4 sm:grid-cols-3">
            {heroFacts.map((fact, index) => (
              <div
                key={fact.label}
                className={`flex flex-col gap-1 ${
                  index > 0 ? 'sm:border-l sm:border-coffee/10 sm:pl-6' : ''
                }`}
              >
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mocha">
                  {fact.label}
                </dt>
                <dd className="text-sm font-semibold text-espresso">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
