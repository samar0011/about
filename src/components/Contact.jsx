import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { profile } from '../data/profile'

const empty = { name: '', email: '', subject: '', message: '' }

const channels = [
  {
    id: 'email',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#4CAF50" d="M45 16.2 40 18.95 35 23.7V40h7a3 3 0 0 0 3-3V16.2z" />
        <path fill="#1E88E5" d="M3 16.2 6.614 17.91 13 23.25V40H6a3 3 0 0 1-3-3V16.2z" />
        <polygon fill="#E53935" points="35,11.2 24,19.35 13,11.2 12,17 13,23.25 24,31.4 35,23.25 36,17" />
        <path fill="#C62828" d="M3 12.3V16.2l10 7.05V11.2L9.876 8.273A4.5 4.5 0 0 0 5.66 8.4C3.73 9.71 3 11.82 3 12.3z" />
        <path fill="#FFC107" d="M45 12.3V16.2l-10 7.05V11.2l3.124-2.927a4.5 4.5 0 0 1 4.215.128C44.266 9.71 45 11.82 45 12.3z" />
      </svg>
    ),
  },
  {
    id: 'phone',
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone}`,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#fff"
          d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
        />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'samarjeet-kumar',
    href: profile.links.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#fff"
          d="M7.12 9.15H4.9V19h2.22V9.15zM6 4.4a1.29 1.29 0 1 0 .02 2.58A1.29 1.29 0 0 0 6 4.4zM19.1 19h-2.22v-5.35c0-1.27-.45-2.14-1.59-2.14-.87 0-1.38.58-1.61 1.15-.08.2-.1.47-.1.75V19h-2.22s.03-8.78 0-9.85h2.22v1.4c.3-.45 1.3-1.54 3.17-1.54 2.31 0 4.05 1.51 4.05 4.76V19z"
        />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'samar0011',
    href: profile.links.github,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#181717"
          d="M12 .3C5.37.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58 0-.28-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.61-.01 2.9-.01 3.3 0 .32.21.69.82.57C20.56 22.1 24 17.6 24 12.3 24 5.67 18.63.3 12 .3z"
        />
      </svg>
    ),
  },
]

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

async function deliver({ name, email, subject, message }) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || window.EMAILJS?.serviceId
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || window.EMAILJS?.templateId
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || window.EMAILJS?.publicKey
  const payload = {
    name,
    email,
    title: subject.trim() || 'Portfolio message',
    message,
  }

  if (serviceId && templateId && publicKey) {
    await emailjs.send(serviceId, templateId, payload, { publicKey })
    return
  }

  const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      subject: payload.title,
      message,
      _captcha: 'false',
      _template: 'table',
    }),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok || data.success === 'false' || data.success === false) {
    throw new Error(data.message || 'Could not send the message')
  }
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [active, setActive] = useState('email')

  function update(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: '' }))
    }
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!isEmail(form.email.trim())) next.email = 'Enter a valid email'
    if (!form.message.trim()) next.message = 'Message is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function onSubmit(event) {
    event.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      await deliver(form)
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section talk" id="contact">
      <p className="talk-badge">Contact</p>
      <h2 className="talk-title">Let’s Talk</h2>
      <p className="talk-lede">
        Open to conversations about full-stack systems, performance, and AI-augmented
        engineering.
      </p>

      <div className="talk-layout">
        <ul className="talk-channels">
          {channels.map((item) => (
            <li key={item.id}>
              <a
                className={`talk-channel ${active === item.id ? 'is-active' : ''}`}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                onMouseEnter={() => setActive(item.id)}
                onFocus={() => setActive(item.id)}
              >
                <span className={`talk-channel-icon talk-channel-icon--${item.id}`}>{item.icon}</span>
                <span className="talk-channel-copy">
                  <strong>{active === item.id ? item.value : item.label}</strong>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <form className="talk-form" onSubmit={onSubmit} noValidate>
          <div className="talk-row">
            <label className={`talk-field ${errors.name ? 'has-error' : ''}`}>
              <span>
                Name <em>*</em>
              </span>
              <input
                name="name"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={update('name')}
              />
              {errors.name ? <small>{errors.name}</small> : null}
            </label>
            <label className={`talk-field ${errors.email ? 'has-error' : ''}`}>
              <span>
                Email <em>*</em>
              </span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={update('email')}
              />
              {errors.email ? <small>{errors.email}</small> : null}
            </label>
          </div>

          <label className="talk-field">
            <span>Subject</span>
            <input
              name="subject"
              placeholder="What's this about?"
              value={form.subject}
              onChange={update('subject')}
            />
          </label>

          <label className={`talk-field ${errors.message ? 'has-error' : ''}`}>
            <span>
              Message <em>*</em>
            </span>
            <textarea
              name="message"
              rows="6"
              placeholder="Your message…"
              value={form.message}
              onChange={update('message')}
            />
            {errors.message ? <small>{errors.message}</small> : null}
          </label>

          <button className="talk-send" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'sent' ? (
            <p className="talk-status is-ok">Message sent. I’ll get back to you soon.</p>
          ) : null}
          {status === 'error' ? (
            <p className="talk-status is-err">
              Couldn’t send right now. Email me directly at {profile.email}.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
