import { SectionHeading } from '../components/SectionHeading'

const entries = [
  {
    number: '01',
    period: '2025',
    role: 'EZ TECH',
    title: 'Training & Projects',
    body: 'Participated in frontend and mobile development projects. Implemented website interfaces with React, TypeScript, HTML, CSS and JavaScript, and contributed to Flutter mobile projects.',
    current: true,
  },
  {
    number: '02',
    period: 'Leadership',
    role: 'Team Coordination',
    title: 'Leading by keeping things moving',
    body: 'Received leadership training and led a team of four. Distributed tasks, followed up on progress, reviewed submitted work, requested revisions when needed and coordinated final delivery with a higher-level team leader.',
    current: false,
  },
  {
    number: '03',
    period: '2026',
    role: 'ITI',
    title: 'Six-Month Program',
    body: 'Completed the six-month ITI program in 2026. Graduation project: SmartMeet, developed in a team of five.',
    current: false,
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      className="section section--experience"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        number="04"
        label="Experience"
        title="Working with people, shipping the work."
      />
      <h2 id="experience-title" className="sr-only">
        Experience and leadership
      </h2>

      <div className="timeline">
        {entries.map((entry) => (
          <article key={entry.number} className="timeline__entry reveal">
            <div className="timeline__index">
              <span className="timeline__number">{entry.number}</span>
              <span className="timeline__dot" aria-hidden="true" />
            </div>
            <div className="timeline__period">{entry.period}</div>
            <div className="timeline__content">
              <p className="timeline__role">{entry.role}</p>
              <h3 className="timeline__title">{entry.title}</h3>
              <p className="timeline__body">{entry.body}</p>
            </div>
            {entry.current && (
              <span className="timeline__tag">hands-on</span>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
