import { projects } from '../data/resumeData.js'

export default function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="section-inner">
        <p className="eyebrow">04 — Projects</p>
        <h2 className="section-title">Featured Projects</h2>

        <div className="projects__list">
          {projects.map((project) => (
            <article
              className={`project-card glass ${project.featured ? 'project-card--featured' : ''}`}
              key={project.name}
            >
              {project.featured && <span className="project-card__tag">Enterprise Project</span>}

              <div className="project-card__head">
                <h3>{project.name}</h3>
                <p className="project-card__subtitle">{project.subtitle}</p>
              </div>

              <div className="project-card__body">
                <div>
                  <h4>Problem</h4>
                  <p>{project.problem}</p>
                </div>
                <div>
                  <h4>Solution</h4>
                  <p>{project.solution}</p>
                </div>
              </div>

              <div className="project-card__features">
                <h4>Key Features</h4>
                <ul>
                  {project.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="project-card__tech">
                {project.tech.map((t) => (
                  <span key={t} className="pill pill--mono">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
