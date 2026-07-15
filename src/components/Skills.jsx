import { skills, professionalSkills } from '../data/resumeData.js'

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="section-inner">
        <p className="eyebrow">02 — Skills</p>
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills__grid">
          {skills.map((group) => (
            <div className="skills__card glass" key={group.category}>
              <h3>{group.category}</h3>
              <div className="skills__pills">
                {group.items.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills__soft">
          <h3>Professional Skills</h3>
          <div className="skills__pills">
            {professionalSkills.map((item) => (
              <span key={item} className="pill pill--soft">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
