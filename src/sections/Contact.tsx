import { ArrowUpRight, Code2, ContactRound, Mail } from 'lucide-react'

const links = [
  {
    label: 'Email',
    value: 'hm4189734@gmail.com',
    href: 'mailto:hm4189734@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/hanamohamed1',
    href: 'https://github.com/hanamohamed1',
    icon: Code2,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/hana-mohamed-304484321',
    href: 'https://www.linkedin.com/in/hana-mohamed-304484321',
    icon: ContactRound,
    external: true,
  },
]

export function Contact() {
  return (
    <footer id="contact" className="section section--contact" aria-labelledby="contact-title">
      <p className="section--contact__eyebrow eyebrow reveal">06 / Contact</p>
      <h2 id="contact-title" className="section--contact__title reveal">
        Have something
        <br />
        <em>interesting</em> in mind?
      </h2>

      <div className="section--contact__grid">
        <p className="section--contact__intro reveal">
          I'm always glad to hear about a new idea, a project, or a frontend
          role. My inbox is open — say hello.
        </p>
        <a className="section--contact__cta reveal" href="mailto:hm4189734@gmail.com">
          <span>Start a conversation</span>
          <ArrowUpRight size={22} strokeWidth={1.4} aria-hidden="true" />
        </a>
      </div>

      <div className="contact-links">
        {links.map((link) => {
          const Icon = link.icon
          return (
            <a
              key={link.label}
              className="contact-link reveal"
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
              <span className="contact-link__label">{link.label}</span>
              <span className="contact-link__value">{link.value}</span>
              <ArrowUpRight
                className="contact-link__arrow"
                size={15}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          )
        })}
      </div>

      <div className="site-footer">
        <span>© 2026 Hana Mohamed</span>
        <span>Port Said, Egypt · Frontend Development</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
