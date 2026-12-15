import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Link2Off, X } from 'lucide-react'
import { ProjectVisual } from '../components/ProjectVisual'
import { SectionHeading } from '../components/SectionHeading'
import { projects, type Project } from '../data/portfolio'

export function Work() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    if (selected && !dialogRef.current?.open) dialogRef.current?.showModal()
  }, [selected])

  return (
    <section id="work" className="section section--work" aria-labelledby="work-title">
      <SectionHeading
        number="02"
        label="Selected work"
        title="Five things I helped bring to life."
        aside="Websites, a mobile app, and a graduation project — each one a different kind of learning. Click any preview to see it larger."
        revealClass="reveal--clip"
      />
      <h2 id="work-title" className="sr-only">
        Selected work
      </h2>

      <div className="project-list">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`project ${index % 2 === 1 ? 'project--reverse' : ''}`}
          >
            <div className="project__visual reveal reveal--scale">
              <ProjectVisual project={project} onEnlarge={() => setSelected(project)} />
            </div>

            <div
              className={`project__info reveal ${index % 2 === 1 ? 'reveal--left' : 'reveal--right'}`}
            >
              <div className="project__top">
                <span className="project__number">{project.number} / 05</span>
                <span className="project__category">{project.category}</span>
              </div>

              <h3 className="project__name">{project.name}</h3>
              <p className="project__description">{project.description}</p>

              <ul className="project__tech" aria-label="Technologies">
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project__availability">
                <span className="project__availability-label">
                  <Link2Off size={14} strokeWidth={1.5} aria-hidden="true" />
                  Live demo / source code
                </span>
                <span className="project__availability-value">
                  {project.availability}
                </span>
              </div>

              <a
                className="text-link project__ask"
                href={`mailto:hm4189734@gmail.com?subject=${encodeURIComponent(`Question about ${project.name}`)}`}
              >
                Ask me about this project
                <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close()
        }}
        aria-label={selected ? `${selected.name} preview` : 'Project preview'}
      >
        {selected && (
          <div className="project-dialog__inner">
            <div className="project-dialog__top">
              <div>
                <p className="project-dialog__eyebrow">Fig. {selected.number} / Preview</p>
                <h3>{selected.name}</h3>
              </div>
              <button
                className="project-dialog__close"
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close preview"
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <img
              src={selected.image}
              alt={selected.imageAlt}
              width={selected.imageWidth}
              height={selected.imageHeight}
              className={`project-dialog__image${selected.visual === 'nabd-mobile' || selected.visual === 'femora' ? ' project-dialog__image--mobile' : ''}`}
            />
            <p className="project-dialog__note">
              {selected.category} · {selected.tech.join(', ')}
            </p>
          </div>
        )}
      </dialog>
    </section>
  )
}
