import { SectionHeading } from '../components/SectionHeading'
import { certifications } from '../data/portfolio'

export function Education() {
  return (
    <section
      id="learning"
      className="section section--learning"
      aria-labelledby="learning-title"
    >
      <SectionHeading
        number="05"
        label="Education & learning"
        title="A few stops along the way."
      />
      <h2 id="learning-title" className="sr-only">
        Education and learning
      </h2>

      <ul className="learning-list">
        {certifications.map((item, index) => (
          <li key={item.title} className="learning-list__item reveal">
            <span className="learning-list__number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="learning-list__title">{item.title}</span>
            <span className="learning-list__date">{item.date}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
