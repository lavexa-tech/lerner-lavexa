import { Link } from 'react-router-dom'
import { site } from '../../content/site'

export function Logo({ size = 'md', tone = 'dark', className = '' }) {
  const markSize = size === 'sm' ? 'h-8 w-8 text-body-sm' : 'h-9 w-9 text-title-md'
  const wordmarkColor = tone === 'light' ? 'text-white' : 'text-on-surface'

  return (
    <Link
      to="/"
      aria-label="LAVEXA home"
      className={`inline-flex items-center gap-3 ${wordmarkColor} ${className}`}
    >
      <span
        className={`${markSize} flex items-center justify-center rounded-md border border-primary bg-primary font-display font-bold text-on-primary`}
        aria-hidden="true"
      >
        L
      </span>
      <span className="font-display text-headline-sm tracking-[0.08em]">
        {site.name}
      </span>
    </Link>
  )
}
