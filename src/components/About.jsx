import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { aboutFacts, values } from '../data/content'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white">
      <div className="section-shell py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="About me"
                title={
                  <>
                    A student developer focused on thoughtful, useful software.
                  </>
                }
              />
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-coffee/80">
                <p>
                  I&apos;m an Information Technology student who enjoys understanding how
                  things work — from the structure of a web page to the logic behind a
                  database. My interest in technology started with curiosity, and it has
                  grown into a genuine commitment to learning the craft of software development.
                </p>
                <p>
                  Most of what I know comes from coursework and hands-on projects: building
                  simple management systems, designing interfaces, and working through
                  problems until they make sense. I care about clean layouts, clear code,
                  and solutions that feel easy to use.
                </p>
                <p>
                  Right now, I&apos;m strengthening my foundations in web development and
                  databases while exploring React and Python. I&apos;m looking for
                  opportunities to learn from real teams, contribute to meaningful work, and
                  keep improving one project at a time.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <dl className="mt-10 grid gap-4 sm:grid-cols-2">
                {aboutFacts.map((fact) => {
                  const Icon = fact.icon
                  return (
                    <div
                      key={fact.label}
                      className="group flex items-start gap-4 rounded-2xl border border-coffee/10 bg-warmwhite p-4 transition duration-300 hover:border-caramel/40 hover:shadow-soft"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream text-mocha transition group-hover:bg-caramel/20">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mocha">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium leading-snug text-espresso">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  )
                })}
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={140} className="h-full">
              <aside className="flex h-full flex-col rounded-[2rem] border border-coffee/10 bg-cream/60 p-7 sm:p-9">
                <Quote size={30} className="text-caramel" aria-hidden="true" />
                <p className="mt-6 font-display text-2xl leading-snug text-espresso">
                  &ldquo;Good technology should feel simple, useful, and human.&rdquo;
                </p>
                <p className="mt-4 text-sm text-mocha">— My approach to every project</p>

                <div className="mt-8 space-y-5 border-t border-coffee/10 pt-8">
                  {values.map((value) => {
                    const Icon = value.icon
                    return (
                      <div key={value.title} className="flex gap-3.5">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/70 text-mocha">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-sans text-sm font-semibold text-espresso">
                            {value.title}
                          </h3>
                          <p className="mt-1 text-[13px] leading-relaxed text-mocha">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
