import { Expand } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Project } from '../data/portfolio'

interface ProjectVisualProps {
  project: Project
  onEnlarge: () => void
}

export function ProjectVisual({ project, onEnlarge }: ProjectVisualProps) {
  const frameStyle = {
    '--image-ratio': `${project.imageWidth} / ${project.imageHeight}`,
  } as CSSProperties

  return (
    <figure className={`project-visual project-visual--${project.visual}`}>
      <div className="project-visual__frame" style={frameStyle}>
        <img
          className="project-visual__image"
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <button
          className="project-visual__enlarge"
          type="button"
          onClick={onEnlarge}
          aria-label={`Enlarge preview of ${project.name}`}
        >
          <Expand size={15} strokeWidth={1.6} aria-hidden="true" />
          Enlarge
        </button>
      </div>
      <figcaption className="project-visual__caption">
        Preview · click to enlarge
      </figcaption>
    </figure>
  )
}
