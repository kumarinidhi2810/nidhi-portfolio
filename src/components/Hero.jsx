import { profile } from '../data/resumeData.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="section-inner hero__inner">
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__title">{profile.title}</p>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">
            View My Work
          </a>
          <a href={profile.resumeFile} download className="btn btn--ghost">
            Download Resume
          </a>
        </div>

        <div className="hero__workflow" aria-hidden="true">
          <span className="hero__workflow-dot" />
          <span className="hero__workflow-line" />
          <span className="hero__workflow-dot" />
          <span className="hero__workflow-line" />
          <span className="hero__workflow-dot" />
          <span className="hero__workflow-line" />
          <span className="hero__workflow-dot" />
        </div>
      </div>
    </section>
  )
}
