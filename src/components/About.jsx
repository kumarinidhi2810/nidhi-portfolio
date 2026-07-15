import { about, profile } from '../data/resumeData.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <p className="eyebrow">01 — About</p>
        <h2 className="section-title">A little about my journey</h2>

        <div className="about__grid">
          <div className="about__text">
            {about.summary.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="about__card glass">
            <h3>Quick Facts</h3>
            <ul className="about__facts">
              <li>
                <span>Currently</span>
                <span>Frontend Developer Intern @ DFCCIL</span>
              </li>
              <li>
                <span>Education</span>
                <span>MCA @ Brindavan Group of Institution</span>
              </li>
              <li>
                <span>Focus</span>
                <span>React.js &amp; Full-Stack Development</span>
              </li>
              <li>
                <span>Languages</span>
                <span>{profile.languages.join(', ')}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
