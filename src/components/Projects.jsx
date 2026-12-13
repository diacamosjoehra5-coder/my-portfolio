import { useCallback, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import ProjectModal from './ProjectModal'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/content'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" className="scroll-mt-24 bg-warmwhite">
      <div className="section-shell py-20 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Projects"
              title="My public GitHub repositories."
              description="Browse my public repositories, source code, and README files on GitHub."
            />
          </Reveal>
          <Reveal delay={120}>
            <span className="inline-flex items-center gap-2 rounded-full border border-coffee/10 bg-cream/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-mocha">
              {projects.length} public repositories
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <Reveal key={project.id} delay={(index % 2) * 100}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-coffee/10 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-caramel/40 hover:shadow-lift">
                  <div
                    className={`relative aspect-[16/10] overflow-hidden ${project.image ? '' : 'bg-gradient-to-br'} ${project.visual}`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="absolute inset-0 w-full h-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <div className="bg-dots absolute inset-0 opacity-70" aria-hidden="true" />
                        <span
                          aria-hidden="true"
                          className="absolute -right-4 -top-10 font-display text-[9rem] leading-none text-white/30"
                        >
                          0{index + 1}
                        </span>

                        <span className="absolute left-5 top-5 rounded-full bg-warmwhite/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-mocha backdrop-blur">
                          {project.category}
                        </span>

                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/80 bg-warmwhite/80 text-espresso shadow-soft backdrop-blur-sm transition duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
                            <Icon size={34} strokeWidth={1.5} aria-hidden="true" />
                          </span>
                        </div>

                        <span className="absolute bottom-4 right-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-mocha/80">
                          {project.year}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl leading-snug text-espresso">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-coffee/80">
                      {project.summary}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-coffee/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-espresso transition hover:text-mocha"
                      >
                        View details
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="transition duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                        />
                      </button>
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-coffee/15 text-mocha transition hover:border-caramel hover:bg-caramel hover:text-espresso"
                      >
                        <Github size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120} className="mt-12 flex justify-center">
          <a
            href="https://github.com/diacamosjoehra5-coder"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <Github size={16} aria-hidden="true" />
            View more on GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  )
}
