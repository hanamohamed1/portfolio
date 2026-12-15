import { SectionHeading } from '../components/SectionHeading'

const groups = [
  {
    number: '01',
    title: 'Frontend',
    note: 'Where I spend most of my time',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'TypeScript',
      'Sass',
      'Responsive Web Design',
    ],
  },
  {
    number: '02',
    title: 'Mobile Development',
    note: 'Building for smaller screens',
    items: ['Flutter', 'Dart'],
  },
  {
    number: '03',
    title: 'Additional Knowledge',
    note: 'Useful context beyond the interface',
    items: [
      'Backend Development Fundamentals',
      'Git',
      'GitHub',
      'UI Implementation',
      'Problem Solving',
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="section section--skills" aria-labelledby="skills-title">
      <SectionHeading
        number="03"
        label="Toolkit"
        title="What I work with."
        revealClass="reveal--scale"
      />
      <h2 id="skills-title" className="sr-only">
        Technical skills
      </h2>

      <div className="skills-grid">
        {groups.map((group) => (
          <div key={group.title} className="skill-group reveal reveal--scale">
            <div className="skill-group__head">
              <span className="skill-group__number">{group.number}</span>
              <h3>{group.title}</h3>
            </div>
            <p className="skill-group__note">{group.note}</p>
            <ul className="skill-group__list">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="skill-group__tick" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
