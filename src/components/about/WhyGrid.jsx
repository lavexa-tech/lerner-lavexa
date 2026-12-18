import { Card } from '../ui/Card'

export function WhyGrid({ cards }) {
  return (
    <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
      {cards.map((card) => (
        <Card
          key={card.title}
          className="flex h-full flex-col gap-2 bg-white p-6 transition-colors hover:border-forest"
        >
          <h3 className="font-title text-title-lg text-charcoal">{card.title}</h3>
          <p className="text-pretty font-body text-body-md text-on-surface-variant">{card.body}</p>
        </Card>
      ))}
    </div>
  )
}
