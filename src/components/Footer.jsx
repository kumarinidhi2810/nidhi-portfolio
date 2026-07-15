import { profile } from '../data/resumeData.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="section-inner footer__inner">
        <p>
          © {year} {profile.name}. Built with React.
        </p>
      </div>
    </footer>
  )
}
