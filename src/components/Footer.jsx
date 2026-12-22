import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed & engineered by {profile.name}
        <span className="footer-sep">·</span>
        {new Date().getFullYear()}
      </p>
      <p className="footer-hint">Lamp toggles day / night</p>
    </footer>
  )
}
