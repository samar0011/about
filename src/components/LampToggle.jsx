import { useTheme } from '../context/ThemeContext'

export default function LampToggle() {
  const { lampOn, toggleTheme } = useTheme()
  const label = lampOn ? 'Turn the lamp off' : 'Turn the lamp on'
  const hint = lampOn ? 'Click for daylight' : 'Click for night'

  return (
    <button
      type="button"
      className={`lamp ${lampOn ? 'is-on' : 'is-off'}`}
      onClick={toggleTheme}
      aria-label={label}
    >
      <span className="lamp-ceiling" />
      <span className="lamp-pivot">
        <span className="lamp-cord" />
        <span className="lamp-shade" />
        <span className="lamp-bulb" />
        <span className="lamp-glow" />
      </span>
      <span className="lamp-hint" aria-hidden="true">
        <span className="lamp-hint-bubble">{hint}</span>
      </span>
    </button>
  )
}
