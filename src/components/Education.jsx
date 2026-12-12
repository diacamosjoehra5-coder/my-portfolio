import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { education, profile } from '../data/content'

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-y border-coffee/5 bg-cream/40">
      <div className="section-shell py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading
                eyebrow="Education"
                title="A steady path of learning."
                description="Where I'm studying, what I've completed, and how I keep building on the basics."
              />
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 rounded-2xl border border-coffee/10 bg-warmwhite/80 p-5">
                <div className="flex items-center gap-2.5 text-mocha">
                  <GraduationCap size={18} aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                    Currently pursuing
                  </span>
                </div>
                <p className="mt-3 font-display text-lg leading-snug text-espresso">
                  BS Information Technology
                </p>
                <p className="mt-1 text-[13px] text-mocha">
                  {profile.university} · Expected 20XX
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-8 border-l border-coffee/15 pl-8 sm:pl-10">
              {education.map((item, index) => (
                <li key={`${item.period}-${item.title}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[41px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-caramel bg-warmwhite sm:-left-[49px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-caramel" />
                  </span>

                  <Reveal delay={index * 80}>
                    <article className="rounded-2xl border border-coffee/10 bg-white/70 p-5 transition duration-300 hover:border-caramel/40 hover:bg-white hover:shadow-soft sm:p-6">
                      <span className="inline-flex rounded-full bg-cream/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-mocha">
                        {item.period}
                      </span>
                      <h3 className="mt-3 font-display text-lg leading-snug text-espresso sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] font-medium text-mocha">{item.place}</p>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-coffee/80">
                        {item.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li key={tag} className="tag bg-white/70">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
