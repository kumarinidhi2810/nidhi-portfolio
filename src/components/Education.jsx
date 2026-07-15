import { education } from '../data/resumeData.js'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-inner">
        <p className="eyebrow">05 — Education</p>
        <h2 className="section-title">Academic Background</h2>

        <div className="education__grid">
          {education.map((edu) => (
            <div className="education__card glass" key={edu.degree}>
              <h3>{edu.degree}</h3>
              <p className="education__school">{edu.school}</p>
              <p className="education__period">{edu.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
