import { certifications } from '../data/resumeData.js'

export default function Certifications() {
  return (
    <section id="certifications" className="section section--alt">
      <div className="section-inner">
        <p className="eyebrow">06 — Certifications</p>
        <h2 className="section-title">Certifications</h2>

        <div className="certs__grid">
          {certifications.map((cert) => (
            <div className="cert-card glass" key={cert.name}>
              <span className="cert-card__icon" aria-hidden="true">
                ✓
              </span>
              <div>
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
