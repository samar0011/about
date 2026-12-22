const icons = {
  dsa: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#1F2937" />
      <path d="M16 14l-8 10 8 10M32 14l8 10-8 10M26 12l-4 24" fill="none" stroke="#9dffb8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  codeforces: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#1A1A1A" />
      <rect x="8" y="22" width="8" height="18" rx="2" fill="#EF4743" />
      <rect x="20" y="8" width="8" height="32" rx="2" fill="#FFC01E" />
      <rect x="32" y="16" width="8" height="24" rx="2" fill="#3B82F6" />
    </svg>
  ),
  codechef: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#5B2C0C" />
      <path d="M14 20c0-8 20-8 20 0v2H14z" fill="#F4C430" />
      <ellipse cx="24" cy="30" rx="11" ry="9" fill="#F4C430" />
      <circle cx="20" cy="29" r="1.6" fill="#3B1D0A" />
      <circle cx="28" cy="29" r="1.6" fill="#3B1D0A" />
      <path d="M21 34c2 1.6 4 1.6 6 0" fill="none" stroke="#3B1D0A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  leetcode: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#1A1A1A" />
      <path d="M28 10l-10 14 10 14" fill="none" stroke="#FFA116" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 24h14" fill="none" stroke="#FFA116" strokeWidth="4" strokeLinecap="round" />
      <path d="M16 16c-6 8-6 16 0 24" fill="none" stroke="#E6E6E6" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  ),
  gfg: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#0F172A" />
      <path d="M24 8l14 8v16l-14 8-14-8V16z" fill="#2F8D46" />
      <path d="M18 24h12M20 20l-5 4 5 4M28 20l5 4-5 4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export default function ArenaIcon({ name }) {
  return <span className="arena-icon">{icons[name]}</span>
}
