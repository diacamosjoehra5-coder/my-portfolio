import { Info } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-coffee/5 bg-cream/40">
      <div className="section-shell py-20 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Skills"
              title="Tools I'm learning and building with."
              description="A snapshot of the languages, tools, and disciplines I've encountered through coursework and personal practice."
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="flex max-w-xs items-start gap-2.5 rounded-2xl border border-coffee/10 bg-warmwhite/70 p-4 text-[12px] leading-relaxed text-mocha">
              <Info size={16} className="mt-0.5 shrink-0 text-caramel" aria-hidden="true" />
              Levels reflect academic work and self-study — not professional certification or
              expertise.
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <Reveal key={skill.name} delay={(index % 3) * 70}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-coffee/10 bg-warmwhite p-6 transition duration-300 hover:-translate-y-1 hover:border-caramel/40 hover:shadow-soft">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-mocha transition duration-300 group-hover:bg-caramel group-hover:text-espresso">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-caramel/30 bg-caramel/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-mocha">
                      {skill.level}
                    </span>
                  </div>
                  <h3 className="mt-5 font-sans text-base font-semibold text-espresso">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-mocha">{skill.note}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
