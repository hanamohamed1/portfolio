import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__meta">
          <p className="eyebrow">Portfolio / 2025</p>
          <p className="hero__location">
            <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
            Port Said, Egypt
          </p>
        </div>

        <div className="hero__main">
          <p className="hero__kicker reveal reveal--right">
            <span className="hero__dot" aria-hidden="true" />
            Frontend Developer
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-line reveal reveal--clip">Hana</span>
            <span className="hero__title-line hero__title-line--second reveal reveal--clip">
              Mohamed
              <span className="hero__asterisk" aria-hidden="true">
                ✳
              </span>
            </span>
          </h1>

          <div className="hero__bottom">
            <p className="hero__headline reveal reveal--left">
              Building thoughtful interfaces,
              <br />
              one detail at a time.
            </p>

            <div className="hero__intro reveal reveal--blur">
              <p>
                I enjoy translating designs into responsive interfaces — the
                kind where good looks and good behaviour work together.
              </p>
              <a className="text-link" href="#work">
                View selected work
                <ArrowDownRight size={17} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <aside className="hero__aside" aria-label="Side note">
          <p className="hero__aside-note">
            <span className="hero__aside-mark" aria-hidden="true">
              ↳
            </span>
            Currently exploring frontend roles and projects.
            <span className="hero__aside-sub">Editable note · updated with my portfolio</span>
          </p>
          <div className="hero__specimen" aria-hidden="true">
            <div className="hero__specimen-top">
              <span>UI / 001</span>
              <span>✳</span>
            </div>
            <div className="hero__specimen-type">Aa</div>
            <div className="hero__specimen-lines">
              <span />
              <span />
              <span />
            </div>
            <div className="hero__specimen-bottom">
              <span>Design → Interface</span>
              <ArrowUpRight size={14} strokeWidth={1.4} />
            </div>
          </div>
        </aside>
      </div>

      <div className="hero__footer">
        <span className="eyebrow">Scroll to explore</span>
        <span className="hero__footer-line" aria-hidden="true" />
        <span className="eyebrow">01 — 04</span>
      </div>
    </section>
  )
}
