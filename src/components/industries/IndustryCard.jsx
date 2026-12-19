import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'

export function IndustryCard({ industry, index = 0 }) {
  return (
    <Card
      data-reveal="card"
      style={{ '--reveal-index': index }}
      className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm"
    >
      <img
        src={industry.image}
        alt={industry.imageAlt}
        loading="lazy"
        width={640}
        height={400}
        className="industry-image h-48 w-full object-cover md:h-56"
      />
      <div className="flex h-full flex-col justify-between gap-6 p-5 md:p-7">
        <div className="flex flex-col gap-3">
          <header className="flex items-center justify-between gap-3">
            <span className="font-mono text-mono-sm text-secondary">{industry.code}</span>
            <Icon name={industry.icon} className="text-[24px] text-secondary" />
          </header>
          <h2 className="font-headline text-headline-md text-charcoal">{industry.title}</h2>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">
            {industry.body}
          </p>
        </div>
        <footer className="flex flex-col gap-4 border-t border-outline-variant pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-mono-sm text-on-surface-variant">
            {industry.compliance}
          </span>
          <Link
            to="/start-a-project"
            className="motion-link inline-flex min-h-11 items-center gap-1 font-label text-label-lg text-secondary hover:text-primary"
          >
            <span>{industry.ctaLabel}</span>
            <Icon name="arrow_forward" className="text-[16px]" />
          </Link>
        </footer>
      </div>
    </Card>
  )
}
