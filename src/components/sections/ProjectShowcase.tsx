import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'

export function ProjectShowcase({ project }: { project: Project }) {
  const [active, setActive] = useState(0)
  const workflowRef = useRef<HTMLDivElement>(null)
  const stageCount = project.workflow.length
  const last = stageCount - 1
  const stageId = `project-stage-${project.id}`

  function selectStage(index: number) {
    if (index < 0 || index > last || index === active) return
    setActive(index)

    const rail = workflowRef.current
    const step = rail?.querySelectorAll('li')[index]
    if (!rail || !step) return

    const railBounds = rail.getBoundingClientRect()
    const stepBounds = step.getBoundingClientRect()
    if (stepBounds.left < railBounds.left || stepBounds.right > railBounds.right) {
      rail.scrollTo({ left: rail.scrollLeft + stepBounds.left - railBounds.left - 4 })
    }
  }

  return (
    <>
      <div className="relative @container">
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {active + 1} de {stageCount}: {project.workflow[active].label}
        </p>
        <div id={stageId} className="grid md:mx-14 lg:mx-[4.5rem]">
              {project.workflow.map((stage, index) => {
              const selected = index === active
              const isIntroduction = index === 0
              const linkHref = stage.source?.href ?? project.href
              const linkLabel = stage.source?.label ?? project.linkLabel ?? `Visitar ${project.name}`
            const image = (
              <img
                src={stage.preview.src}
                alt={stage.preview.alt}
                width={stage.preview.width}
                height={stage.preview.height}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            )

            return (
              <div
                key={stage.label}
                inert={!selected}
                aria-hidden={!selected}
                className={cn(
                  'col-start-1 row-start-1 grid min-w-0 items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10',
                  'motion-safe:transition-[opacity,translate] motion-safe:ease-out',
                  selected
                    ? 'z-10 opacity-100 motion-safe:delay-150 motion-safe:duration-700'
                    : 'opacity-0 motion-safe:translate-y-2 motion-safe:duration-300',
                )}
              >
                <div>
                  <p className="text-sm text-muted">{project.category}</p>
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                    {isIntroduction ? project.name : stage.label}
                  </h3>
                  <p className="mt-4 max-w-sm leading-relaxed text-ink-soft">{stage.description}</p>
                  {linkHref && (
                    <a
                      href={linkHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-underline mt-5 py-1 text-sm font-medium text-accent-ink"
                    >
                      {linkLabel}
                    </a>
                  )}
                </div>

                <div className="relative aspect-[8/5] w-full min-w-0 self-end md:max-h-[min(56vh,30rem)] md:self-center">
                  {isIntroduction && linkHref ? (
                    <div className="absolute inset-0 flex items-center justify-center">{image}</div>
                  ) : (
                    <a
                      href={stage.preview.src}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Abrir captura de ${stage.label.toLowerCase()} en otra pestaña`}
                      className="absolute inset-0 flex items-center justify-center border border-line bg-paper/60 p-2 hover:border-accent sm:p-4"
                    >
                      {image}
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 grid size-7 place-items-center border border-line bg-panel text-accent-ink"
                      >
                        ↗
                      </span>
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {last > 0 &&
          [
            { label: 'Etapa anterior', Icon: ChevronLeft, index: active - 1, position: '-left-3 md:left-0' },
            { label: 'Etapa siguiente', Icon: ChevronRight, index: active + 1, position: '-right-3 md:right-0' },
          ].map(({ label, Icon, index, position }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-controls={stageId}
              aria-disabled={index < 0 || index > last}
              onClick={() => selectStage(index)}
              className={cn(
                'absolute bottom-[31.25cqw] z-20 grid size-11 translate-y-1/2 place-items-center border border-accent bg-panel text-accent-ink md:bottom-1/2 lg:size-14',
                'aria-disabled:border-line aria-disabled:text-muted aria-disabled:opacity-60 hover:not-aria-disabled:bg-accent-soft motion-safe:transition-colors',
                position,
              )}
            >
              <Icon aria-hidden="true" className="size-7 lg:size-9" />
            </button>
          ))}
      </div>

      <div className="mt-6 border-t border-line pt-5 sm:mt-8">
        <h4 id={`${stageId}-workflow`} className="font-display text-sm font-medium text-muted">
          Flujo de trabajo
        </h4>
        <div
          ref={workflowRef}
          data-lenis-prevent-horizontal
          className="-mx-1 mt-3 overflow-x-auto px-1 py-2 motion-safe:scroll-smooth"
        >
          <div className="relative" style={{ minWidth: `${stageCount * 8}rem` }}>
            {last > 0 && (
              <div
                aria-hidden="true"
                className="absolute left-1 top-[15px] h-px bg-line"
                style={{ width: `${(last / stageCount) * 100}%` }}
              >
                <div
                  className="h-full origin-left bg-accent motion-safe:transition-transform motion-safe:duration-[850ms] motion-safe:ease-out"
                  style={{ transform: `scaleX(${active / last})` }}
                />
              </div>
            )}
            <ol aria-labelledby={`${stageId}-workflow`} className="relative flex">
              {project.workflow.map((step, index) => {
                const selected = index === active
                return (
                  <li key={step.label} className="min-w-0 flex-1">
                    <button
                      type="button"
                      aria-pressed={selected}
                      aria-controls={stageId}
                      onClick={() => selectStage(index)}
                      className={cn(
                        'flex min-h-16 w-full flex-col items-start gap-2 pb-1 pr-3 pt-3 text-left font-display text-sm font-medium leading-snug hover:text-accent-ink',
                        selected ? 'text-accent-ink' : 'text-ink-soft',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={selected ? 'node-dot' : cn('size-2 rounded-full border', index < active ? 'border-accent bg-accent' : 'border-muted bg-panel')}
                      />
                      {step.label}
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </>
  )
}
