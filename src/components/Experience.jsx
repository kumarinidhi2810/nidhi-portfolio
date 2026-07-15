import { experience } from '../data/resumeData.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <p className="eyebrow">03 — Experience</p>
        <h2 className="section-title">Where I've Worked</h2>

        <div className="timeline">
          {experience.map((job) => (
            <div className="timeline__item" key={job.company}>
              <div className="timeline__marker">
                <span className={`timeline__dot ${job.current ? 'timeline__dot--current' : ''}`} />
                <span className="timeline__track" />
              </div>

              <div className="timeline__card glass">
                <div className="timeline__head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <span className="timeline__period">
                    {job.period}
                    {job.current && <span className="badge">Current</span>}
                  </span>
                </div>
                <ul className="timeline__bullets">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
