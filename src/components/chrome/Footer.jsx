import { Link } from 'react-router-dom'
import { footerCompany, site } from '../../content/site'
import { Button } from '../ui/Button'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low text-on-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-page-margin-mobile py-12 md:flex-row md:items-center md:justify-between md:px-page-margin-desktop md:py-14">
        <div className="flex max-w-md flex-col gap-4">
          <Logo size="sm" />
          <p className="max-w-sm text-pretty font-body text-body-md text-on-surface-variant">
            {site.tagline}
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {footerCompany.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="motion-link w-fit font-body text-body-sm text-on-surface-variant transition-colors hover:text-primary focus-visible:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Button to="/internships#apply" variant="secondary" className="px-4 py-2">
            Apply Now
          </Button>
          <a
            href={`mailto:${site.email}`}
            className="motion-link w-fit break-all font-mono text-mono-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            {site.email}
          </a>
        </nav>
      </div>

      <div className="border-t border-outline-variant">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-page-margin-mobile py-5 sm:flex-row sm:items-center sm:justify-between md:px-page-margin-desktop">
          <span className="font-body text-body-sm text-on-surface-variant">{site.copyright}</span>
          <span className="font-mono text-mono-sm text-secondary">LAVEXA · Engineering & Learning</span>
        </div>
      </div>
    </footer>
  )
}
