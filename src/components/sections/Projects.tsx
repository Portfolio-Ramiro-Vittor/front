import { useRef, useState, type KeyboardEvent } from 'react'
import { CoreText } from '@/components/ui/CoreText'
import { MaskReveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { projects } from '@/data/projects'
import { ProjectShowcase } from './ProjectShowcase'

export function Projects() {
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const lastIndex = projects.length - 1

  function selectProject(index: number, moveFocus = false) {
    setActive(index)
    if (moveFocus) tabs.current[index]?.focus()
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    switch (event.key) {
      case 'ArrowLeft':
        next = index === 0 ? lastIndex : index - 1
        break
      case 'ArrowRight':
        next = index === lastIndex ? 0 : index + 1
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = lastIndex
        break
      default:
        return
    }
    event.preventDefault()
    selectProject(next, true)
  }

  return (
    <Section id="projects" className="[&>.shell]:@container" wide>
      <h2 className="font-display text-[clamp(1.9rem,5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.02em]">
        <MaskReveal>
          <CoreText text="Proyectos" />
        </MaskReveal>
      </h2>

      <div className="mt-8 w-fit max-w-full space-y-3">
        <div
          role="tablist"
          aria-label="Elegir un proyecto"
          className="grid grid-cols-1 gap-3 @min-[calc(28.75rem+4px)]:grid-cols-2 @min-[calc(58.25rem+8px)]:grid-cols-4"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              ref={(tab) => {
                tabs.current[index] = tab
              }}
              type="button"
              role="tab"
              id={`project-tab-${project.id}`}
              aria-controls={`project-panel-${project.id}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => selectProject(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className="flex w-[calc(14rem+2px)] max-w-full items-start gap-3 border border-line bg-panel/70 px-4 py-[calc(0.75rem+1px)] text-left hover:border-accent aria-selected:border-accent aria-selected:bg-accent-soft/40"
            >
              <span
                aria-hidden="true"
                className={active === index ? 'node-dot mt-2 shrink-0' : 'mt-2 size-2 shrink-0 rounded-full border border-muted'}
              />
              <span className="min-w-0 wrap-break-word">
                <span className="block font-display text-base/5 font-semibold">{project.name}</span>
                <span className="mt-0.5 block text-sm/4 text-muted">{project.category}</span>
              </span>
            </button>
          ))}
        </div>

        {lastIndex > 0 && (
          <div className="flex justify-center gap-4 text-sm">
            <button
              type="button"
              disabled={active === 0}
              onClick={() => selectProject(active - 1)}
              className="link-underline text-accent-ink disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              type="button"
              disabled={active === lastIndex}
              onClick={() => selectProject(active + 1)}
              className="link-underline text-accent-ink disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>

      {projects.map((project, index) => (
        <article
          key={project.id}
          id={`project-panel-${project.id}`}
          role="tabpanel"
          aria-labelledby={`project-tab-${project.id}`}
          hidden={active !== index}
          tabIndex={0}
          className="panel mt-5 px-5 py-6 sm:p-8 lg:p-10"
        >
          <ProjectShowcase project={project} />
        </article>
      ))}
    </Section>
  )
}
