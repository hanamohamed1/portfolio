interface SectionHeadingProps {
  number: string
  label: string
  title: string
  aside?: string
  className?: string
  revealClass?: string
}

export function SectionHeading({
  number,
  label,
  title,
  aside,
  className = '',
  revealClass = '',
}: SectionHeadingProps) {
  const reveal = revealClass ? ` ${revealClass}` : ''

  return (
    <div className={`section-heading ${className}`.trim()}>
      <p className={`section-heading__eyebrow reveal${reveal}`}>
        <span className="section-heading__number">{number}</span>
        <span className="section-heading__rule" aria-hidden="true" />
        {label}
      </p>
      <div className="section-heading__body">
        <h2 className={`section-heading__title reveal${reveal}`}>{title}</h2>
        {aside && <p className={`section-heading__aside reveal${reveal}`}>{aside}</p>}
      </div>
    </div>
  )
}
