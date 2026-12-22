import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { goToSection } from '../lib/jump'

export default function Hero() {
  const [line, setLine] = useState(0)
  const [text, setText] = useState('')

  useEffect(() => {
    const full = profile.heroLines[line]
    let i = 0
    setText('')
    const type = setInterval(() => {
      i += 1
      setText(full.slice(0, i))
      if (i >= full.length) clearInterval(type)
    }, 28)
    const next = setTimeout(() => {
      setLine((n) => (n + 1) % profile.heroLines.length)
    }, full.length * 28 + 2200)
    return () => {
      clearInterval(type)
      clearTimeout(next)
    }
  }, [line])

  return (
    <section className="hero" id="top">
      <div className="hero-copyblock">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        // {profile.location} · available for conversations
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7 }}
      >
        {profile.name.split(' ').map((word) => (
          <span key={word} className="hero-word">
            {word}
          </span>
        ))}
      </motion.h1>
      <motion.p
        className="hero-role"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {profile.title}
      </motion.p>
      <p className="hero-type">
        <span className="prompt">~/lab</span>
        <span> {text}</span>
        <span className="caret" />
      </p>
      <p className="hero-copy">{profile.summary}</p>
      <div className="hero-actions">
        <a className="btn primary" href="#terminal" onClick={(event) => goToSection(event, 'terminal')}>
          Open terminal
        </a>
        <a className="btn ghost" href={profile.resume} download>
          Download resume
        </a>
      </div>
      </div>
      <ul className="hero-stats">
        {profile.stats.map((item) => (
          <li key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
