import { useCallback, useEffect, useRef } from 'react'
import { ArrowUpRight, Check, Github, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!project) return

    const previouslyFocused = document.activeElement
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [project, onClose])

  if (!project) return null

  const Icon = project.icon

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="absolute inset-0 animate-fade-in bg-espresso/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative max-h-[92svh] w-full max-w-2xl animate-slide-up overflow-y-auto rounded-t-3xl bg-warmwhite shadow-lift sm:rounded-3xl">
        <div className={`relative overflow-hidden ${project.image ? '' : 'bg-gradient-to-br'} ${project.visual} px-6 py-7 sm:px-8`}>
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              aria-hidden="true"
            />
          ) : (
            <>
              <div className="bg-dots absolute inset-0 opacity-60" aria-hidden="true" />
            </>
          )}
          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/70 bg-warmwhite/80 text-espresso shadow-soft">
                <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mocha">
                  {project.category} · {project.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl leading-tight text-espresso sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/70 bg-warmwhite/70 text-espresso transition hover:border-caramel hover:bg-caramel"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">
          <p className="text-sm leading-relaxed text-coffee/80">{project.description}</p>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mocha">
              Highlights
            </h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] text-coffee/80">
                  <Check size={15} className="mt-0.5 shrink-0 text-caramel" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mocha">
              Technologies
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-coffee/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-mocha">{project.status}</span>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={project.source}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary px-4 py-2.5 text-xs"
              >
                <Github size={15} aria-hidden="true" />
                Source code
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary px-4 py-2.5 text-xs"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
