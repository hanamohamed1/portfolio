import { SectionHeading } from '../components/SectionHeading'

export function About() {
  return (
    <section id="about" className="section section--about" aria-labelledby="about-title">
      <SectionHeading
        number="01"
        label="About"
        title="An eye for detail, a mind for how things work."
        className="section--about__heading"
        revealClass="reveal--left"
      />
      <h2 id="about-title" className="sr-only">
        About Hana Mohamed
      </h2>

      <div className="about-grid">
        <p className="about-grid__lead reveal reveal--left">
          I'm Hana, a frontend developer who likes the moment an idea stops
          being a design file and becomes something you can actually use.
        </p>
        <div className="about-grid__copy reveal">
          <p>
            My focus is building interfaces with React, TypeScript, JavaScript,
            HTML, CSS and Sass. I care about the small choices — spacing, type,
            how a button responds — because they're what make an interface feel
            considered rather than assembled.
          </p>
          <p>
            I've worked on website implementations, contributed to Flutter
            mobile projects, and spent time in teams coordinating tasks,
            reviewing work and following delivery through. Those stages taught
            me that good work is a conversation, not a solo act.
          </p>
        </div>
        <aside className="about-grid__note reveal reveal--right" aria-label="Personal note">
          <p className="about-grid__note-label">A note</p>
          <p className="about-grid__note-text">
            “I like making the details feel
            <em> inevitable.</em>”
          </p>
          <p className="about-grid__note-sign">— Hana</p>
        </aside>
      </div>
    </section>
  )
}
