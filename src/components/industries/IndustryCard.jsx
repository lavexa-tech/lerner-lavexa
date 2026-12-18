import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'

export function IndustryCard({ industry }) {
  return (
    <Card className="flex h-full flex-col justify-between gap-6 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-forest md:p-7">
      <div className="flex flex-col gap-3">
        <header className="flex items-center justify-between">
          <span className="font-mono text-mono-sm text-forest">{industry.code}</span>
          <Icon name={industry.icon} className="text-[24px] text-forest" />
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
          className="inline-flex min-h-11 items-center gap-1 font-label text-label-lg text-forest hover:text-forest-bright"
        >
          <span>{industry.ctaLabel}</span>
          <Icon name="arrow_forward" className="text-[16px]" />
        </Link>
      </footer>
    </Card>
  )
}
