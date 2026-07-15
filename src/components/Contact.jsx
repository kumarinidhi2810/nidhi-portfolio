import { profile } from '../data/resumeData.js'

function isPlaceholder(url) {
  return !url || url.startsWith('ADD_YOUR_')
}

function SocialLink({ label, url }) {
  if (isPlaceholder(url)) {
    return (
      <span className="social-link social-link--placeholder" title={`Add your ${label} URL in resumeData.js`}>
        {label} <em>(add link)</em>
      </span>
    )
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="social-link">
      {label}
    </a>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <p className="eyebrow">07 — Contact</p>
        <h2 className="section-title">Let's Connect</h2>
        <p className="contact__lead">
          I'm open to frontend and full-stack developer roles, internships, and collaboration
          opportunities. Feel free to reach out.
        </p>

        <div className="contact__card glass">
          <div className="contact__row">
            <a href={`mailto:${profile.email}`} className="btn btn--primary">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="btn btn--ghost">
              {profile.phone}
            </a>
          </div>

          <div className="contact__socials">
            <SocialLink label="LinkedIn" url="https://www.linkedin.com/in/nidhi-k28/" />
            <SocialLink label="GitHub" url="https://github.com/kumarinidhi2810 "/>
            <SocialLink label="HackerRank" url="https://www.hackerrank.com/profile/nidhibhardwaj282" />
          </div>
        </div>
      </div>
    </section>
  )
}
