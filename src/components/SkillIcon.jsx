const icons = {
  python: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#3776AB" d="M24 6c-8 0-7.5 3.5-7.5 3.5v4h7.6v1.2H13S6 13.4 6 24.2c0 10.7 6 10.3 6 10.3h3.6v-5s-.2-6 6.2-6h8.7s6 .1 6-5.8V10S31.4 6 24 6zm-4.1 2.4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" />
      <path fill="#FFD43B" d="M24 42c8 0 7.5-3.5 7.5-3.5v-4h-7.6v-1.2H35s7 1.3 7-9.5c0-10.7-6-10.3-6-10.3h-3.6v5s.2 6-6.2 6h-8.7s-6-.1-6 5.8V38S16.6 42 24 42zm4.1-2.4a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="8" fill="#F7DF1E" />
      <path d="M20 34.8c0 4.2-2.5 7.2-7.3 7.2-3.7 0-6.2-1.9-7.4-4.3l4-2.4c.7 1.3 1.5 2.3 3.1 2.3 1.4 0 2.3-.7 2.3-3.3V22h5.3v12.8zm7.3 6.9c-4.3 0-7.1-2-8.5-4.7l4-2.3c1 1.7 2.3 3 4.6 3 1.9 0 3.1-.9 3.1-2.3 0-1.6-1.3-2.2-3.6-3.2l-1.2-.5c-3.6-1.5-6-3.5-6-7.6 0-3.8 2.9-6.6 7.4-6.6 3.2 0 5.5 1.1 7.2 4l-3.9 2.5c-.9-1.6-1.8-2.2-3.3-2.2-1.5 0-2.4.9-2.4 2.2 0 1.5 1 2.1 3.2 3.1l1.2.5c4.2 1.8 6.6 3.7 6.6 7.9 0 4.5-3.5 6.9-8.4 6.9z" fill="#111" />
    </svg>
  ),
  cpp: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#00599C" />
      <text x="15" y="30" fill="#fff" fontSize="13" fontFamily="Outfit, sans-serif" fontWeight="700">
        C++
      </text>
    </svg>
  ),
  sql: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="14" rx="14" ry="6" fill="#336791" />
      <path d="M10 14v16c0 3.3 6.3 6 14 6s14-2.7 14-6V14" fill="none" stroke="#336791" strokeWidth="4" />
      <path d="M10 22c0 3.3 6.3 6 14 6s14-2.7 14-6" fill="none" stroke="#336791" strokeWidth="4" />
    </svg>
  ),
  llm: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="16" fill="#7C3AED" />
      <path d="M16 26c1.5 4 14.5 4 16 0M18 20h.01M30 20h.01" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 12v4M24 32v4M12 24h4M32 24h4" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  rag: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="14" width="20" height="22" rx="3" fill="#0EA5E9" />
      <path d="M12 20h12M12 25h12M12 30h8" stroke="#fff" strokeWidth="2" />
      <circle cx="34" cy="16" r="8" fill="#F59E0B" />
      <path d="M34 12v8M30 16h8" stroke="#111" strokeWidth="2" />
    </svg>
  ),
  genai: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 6l3 11 11 3-11 3-3 11-3-11-11-3 11-3z" fill="#22D3EE" />
      <path d="M36 28l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#A78BFA" />
    </svg>
  ),
  prompt: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="7" y="10" width="34" height="24" rx="6" fill="#10B981" />
      <path d="M16 34l4-6h16" fill="#10B981" />
      <text x="13" y="26" fill="#052e1c" fontSize="12" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
        &gt;_
      </text>
    </svg>
  ),
  skillsfile: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M12 8h16l8 8v24H12z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
      <path d="M28 8v8h8" fill="#CBD5E1" />
      <path d="M18 24h12M18 29h12M18 34h8" stroke="#7C3AED" strokeWidth="2" />
    </svg>
  ),
  mcp: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="12" width="32" height="22" rx="4" fill="#111827" />
      <circle cx="16" cy="23" r="3" fill="#9dffb8" />
      <circle cx="24" cy="23" r="3" fill="#60A5FA" />
      <circle cx="32" cy="23" r="3" fill="#F59E0B" />
      <path d="M18 34h12" stroke="#9dffb8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  fastapi: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#009688" />
      <path d="M20 14l12 10H24l4 10-12-10h8z" fill="#fff" />
    </svg>
  ),
  rest: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="6" y="14" width="36" height="20" rx="6" fill="#2563EB" />
      <text x="10" y="28" fill="#fff" fontSize="11" fontFamily="Outfit, sans-serif" fontWeight="700">
        REST
      </text>
    </svg>
  ),
  websocket: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 24c8-12 20-12 28 0M14 24c6-8 14-8 20 0" fill="none" stroke="#38BDF8" strokeWidth="3" />
      <circle cx="24" cy="24" r="4" fill="#38BDF8" />
    </svg>
  ),
  socketio: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="18" fill="#111" />
      <circle cx="24" cy="24" r="8" fill="#fff" />
    </svg>
  ),
  jwt: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="16" fill="#FB7185" />
      <path d="M24 14v20M16 20h16M16 28h16" stroke="#fff" strokeWidth="2.4" />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="4" fill="#22D3EE" />
      <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="#22D3EE" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="#22D3EE" strokeWidth="2" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="18" ry="7" fill="none" stroke="#22D3EE" strokeWidth="2" transform="rotate(120 24 24)" />
    </svg>
  ),
  redux: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14 30a10 10 0 1 1 6-18" fill="none" stroke="#764ABC" strokeWidth="4" />
      <path d="M34 18a10 10 0 1 1-6 18" fill="none" stroke="#764ABC" strokeWidth="4" />
      <circle cx="16" cy="14" r="3" fill="#764ABC" />
      <circle cx="32" cy="34" r="3" fill="#764ABC" />
    </svg>
  ),
  router: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 34V14l12 10 12-10v20" fill="none" stroke="#F44250" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="10" cy="14" r="3" fill="#F44250" />
      <circle cx="38" cy="34" r="3" fill="#F44250" />
    </svg>
  ),
  federation: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="8" width="14" height="14" rx="3" fill="#8B5CF6" />
      <rect x="26" y="8" width="14" height="14" rx="3" fill="#6366F1" />
      <rect x="8" y="26" width="14" height="14" rx="3" fill="#6366F1" />
      <rect x="26" y="26" width="14" height="14" rx="3" fill="#8B5CF6" />
    </svg>
  ),
  mui: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M8 30V16l8 6v8l-8 6zm16-18v12l8-6V12l-8-6zM24 28v12l16-10V18z" fill="#007FFF" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 72 72" aria-hidden="true">
      <path
        d="M12 49.988 19 50h4v-4l3.992-4L12 41.953v8.035ZM22 38h9l4 .002V34l4-4H22v8ZM17 18h30v8H17z"
        fill="#b4bbbf"
      />
      <path d="M19 50.01 23 46h14v8H19v-3.99Z" fill="#f00" />
      <path d="M49 42v-7.995H35L26.992 42H49Z" fill="#ff8b00" />
      <path d="M64 22H47l-8 8h25v-8Z" fill="#55b2c6" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14 22c2-8 6-12 12-12 9 0 10 7 14 8 3 .8 6-.4 8-4-2 8-6 12-12 12-9 0-10-7-14-8-3-.8-6 .4-8 4zm-8 12c2-8 6-12 12-12 9 0 10 7 14 8 3 .8 6-.4 8-4-2 8-6 12-12 12-9 0-10-7-14-8-3-.8-6 .4-8 4z" fill="#38BDF8" />
    </svg>
  ),
  radix: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#111" />
      <circle cx="16" cy="16" r="7" fill="#fff" />
      <rect x="25" y="9" width="14" height="14" rx="3" fill="#fff" />
      <path d="M16 27c0 8 7 14 0 14s-7-6 0-14z" fill="#fff" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="8" y="26" width="7" height="14" fill="#8085E9" />
      <rect x="20" y="16" width="7" height="24" fill="#F45B5B" />
      <rect x="32" y="10" width="7" height="30" fill="#2B908F" />
    </svg>
  ),
  vite: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 6l20 36H4z" fill="#BD34FE" />
      <path d="M24 6l8 36H16z" fill="#FFD02F" />
    </svg>
  ),
  aws: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14 18l10-8 10 8v4l-10 6-10-6z" fill="#FF9900" />
      <path d="M12 32c8 8 16 8 24 0" fill="none" stroke="#FF9900" strokeWidth="3" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="10" y="20" width="8" height="7" fill="#2496ED" />
      <rect x="19" y="20" width="8" height="7" fill="#2496ED" />
      <rect x="28" y="20" width="8" height="7" fill="#2496ED" />
      <rect x="19" y="12" width="8" height="7" fill="#2496ED" />
      <path d="M8 28c2 8 30 10 34 0H8z" fill="#2496ED" />
    </svg>
  ),
  kubernetes: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="24,6 38,14 38,34 24,42 10,34 10,14" fill="#326CE5" />
      <circle cx="24" cy="24" r="6" fill="#fff" />
    </svg>
  ),
  postgres: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="14" ry="16" fill="#336791" />
      <path d="M20 16c8 0 10 6 6 12-3 5-2 10-2 10" stroke="#fff" strokeWidth="2.2" fill="none" />
      <circle cx="21" cy="18" r="1.6" fill="#fff" />
    </svg>
  ),
  redis: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="24,10 40,18 24,26 8,18" fill="#DC382D" />
      <polygon points="8,22 24,30 40,22 40,26 24,34 8,26" fill="#A41E11" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#F05032" />
      <path d="M24 12l12 12-12 12L12 24z" fill="#fff" />
      <circle cx="24" cy="18" r="2.4" fill="#F05032" />
      <circle cx="30" cy="24" r="2.4" fill="#F05032" />
    </svg>
  ),
  linux: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="20" rx="10" ry="11" fill="#FDE68A" />
      <ellipse cx="20" cy="18" rx="2" ry="3" fill="#111" />
      <ellipse cx="28" cy="18" rx="2" ry="3" fill="#111" />
      <path d="M16 28c2 8 14 8 16 0" fill="#111" />
      <ellipse cx="20" cy="19" rx="1" ry="1.4" fill="#fff" />
      <ellipse cx="28" cy="19" rx="1" ry="1.4" fill="#fff" />
    </svg>
  ),
}

export default function SkillIcon({ name }) {
  return <span className="skill-icon">{icons[name]}</span>
}
