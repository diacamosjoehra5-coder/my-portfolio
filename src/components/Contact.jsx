import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Info, Send } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile, socials } from '../data/content'

const emptyForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (sent) setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    setForm(emptyForm)
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-white">
      <div aria-hidden="true" className="contact-glow pointer-events-none absolute inset-0" />

      <div className="section-shell relative py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Contact"
                title="Let's create something useful together."
                description="Whether it's an internship, a student project, or a chance to learn from your team — I'd be glad to hear from you."
              />
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 space-y-3">
                {socials.map((social) => {
                  const Icon = social.icon
                  const external = social.href.startsWith('http')
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-coffee/10 bg-warmwhite p-4 transition duration-300 hover:-translate-y-0.5 hover:border-caramel/50 hover:bg-cream/50"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-mocha transition group-hover:bg-caramel/25">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-mocha">
                          {social.label}
                          {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-medium text-espresso">
                          {social.handle}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                        className="ml-auto shrink-0 text-mocha opacity-40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  )
                })}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 border-l-2 border-caramel/60 pl-5">
                <p className="font-display text-lg italic leading-relaxed text-espresso">
                  Thank you for taking the time to visit. I&apos;m excited about what I&apos;m
                  learning — and about what we could build next.
                </p>
                <p className="mt-2 text-sm text-mocha">— {profile.name}</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="rounded-3xl border border-coffee/10 bg-cream/50 p-6 shadow-soft sm:p-8">
              <h3 className="font-display text-xl text-espresso">Send a message</h3>
              <p className="mt-1.5 text-[13px] text-mocha">
                Share a little about your idea, question, or opportunity.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-mocha"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="field"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-mocha"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="field"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-mocha"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className="field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-mocha"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="field resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send size={16} aria-hidden="true" />
                  Send Message
                </button>

                <div aria-live="polite" role="status">
                  {sent ? (
                    <div className="flex items-start gap-2.5 rounded-xl border border-caramel/40 bg-caramel/10 p-3.5 text-[13px] leading-relaxed text-espresso">
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-mocha"
                        aria-hidden="true"
                      />
                      <p>
                        Thanks for reaching out! This form is a front-end demo, so your
                        message wasn&apos;t sent. Please email me directly at{' '}
                        <a
                          href={`mailto:${profile.email}`}
                          className="font-semibold underline decoration-caramel underline-offset-2"
                        >
                          {profile.email}
                        </a>
                        .
                      </p>
                    </div>
                  ) : null}
                </div>

                <p className="flex items-start gap-2 text-[11px] leading-relaxed text-mocha">
                  <Info size={14} className="mt-0.5 shrink-0 text-caramel" aria-hidden="true" />
                  Demo form only — no messages are delivered. For now, reach me by email or
                  through my social profiles.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
