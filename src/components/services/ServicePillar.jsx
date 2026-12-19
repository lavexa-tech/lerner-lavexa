import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'
import { Tag } from '../ui/Tag'

export function ServicePillar({ service, index = 0 }) {
  return (
    <article
      data-reveal="card"
      style={{ '--reveal-index': index }}
      className="motion-card grid grid-cols-1 items-start gap-8 rounded border border-outline-variant bg-surface-container-lowest p-5 md:grid-cols-12 md:gap-10 md:p-8"
    >
      <div className="flex flex-col gap-gutter-sm md:col-span-5">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-mono-sm text-electric-blue-bright">{service.code}</span>
          <Icon name={service.icon} className="text-[24px] text-electric-blue-bright" />
        </div>
        <h2 className="font-headline text-headline-md text-charcoal">{service.title}</h2>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          {service.body}
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {service.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 md:col-span-7">
        {service.capabilities.map((capability, capabilityIndex) => (
          <Card
            key={capability.title}
            data-reveal="card"
            style={{ '--reveal-index': capabilityIndex }}
            className="flex flex-col gap-2 border-outline-variant bg-paper p-4"
          >
            <span className="font-title text-title-md text-charcoal">{capability.title}</span>
            <span className="font-body text-body-sm text-on-surface-variant">
              {capability.body}
            </span>
          </Card>
        ))}
      </div>
    </article>
  )
}
