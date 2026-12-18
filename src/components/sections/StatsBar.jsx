import { metrics } from '../../content/metrics'
import { Container } from '../ui/Container'

export function StatsBar() {
  return (
    <section data-reveal="section" className="border-b border-outline-variant bg-paper">
      <Container className="grid grid-cols-2 gap-3 py-8 md:grid-cols-4 md:gap-8 md:py-10">
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            data-reveal="card"
            style={{ '--reveal-index': index }}
            className={`motion-card flex flex-col gap-1 rounded border border-outline-variant bg-surface-container-lowest p-4 md:rounded-none md:border-0 md:bg-transparent md:p-0 ${
              index < metrics.length - 1 ? 'md:border-r md:border-outline-variant md:pr-8' : ''
            }`}
          >
            <span className="font-display text-display-md-mobile text-electric-blue-bright tabular-nums md:text-display-md">
              {metric.value}
            </span>
            <span className="font-label text-label-md text-charcoal md:text-label-lg">
              {metric.label}
            </span>
            <span className="hidden max-w-48 font-body text-body-sm text-on-surface-variant md:block">
              {metric.detail}
            </span>
          </div>
        ))}
      </Container>
    </section>
  )
}
