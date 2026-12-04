import { site } from '../data/site'

export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="var(--yellow)" />
        <path d="M18 36a8 8 0 0 1 3-15 11 11 0 0 1 22 0 8 8 0 0 1 3 15v9H18z" fill="var(--magenta)" />
        <rect x="18" y="41" width="28" height="4" fill="var(--yellow)" opacity=".9" />
      </svg>
      <span className="logo__text">
        <strong>{site.name}</strong>
        <span className="logo__ta" lang="ta">{site.nameTa}</span>
      </span>
    </span>
  )
}
