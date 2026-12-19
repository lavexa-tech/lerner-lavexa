import { Link } from 'react-router-dom'

export function ContentCard({ item, to, meta, label = item.label }) {
  return (
    <article
      data-reveal="card"
      className="motion-card flex h-full flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm"
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {label ? (
          <span className="rounded-full border border-secondary/30 bg-secondary/5 px-2.5 py-1 font-mono text-mono-sm text-primary">
            {label}
          </span>
        ) : null}
        {item.category ? (
          <span className="font-mono text-mono-sm uppercase tracking-[0.1em] text-secondary">
            {item.category}
          </span>
        ) : null}
      </div>
      <h2 className="font-headline text-headline-sm text-charcoal">
        <Link className="motion-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary" to={to}>
          {item.title}
        </Link>
      </h2>
      {meta ? <p className="mt-2 font-body text-body-sm text-on-surface-variant">{meta}</p> : null}
      <p className="mt-4 flex-1 font-body text-body-md leading-relaxed text-on-surface-variant">
        {item.excerpt}
      </p>
      <Link
        className="motion-link mt-6 inline-flex w-fit items-center gap-2 font-label text-label-lg text-secondary underline-offset-4 hover:underline"
        to={to}
      >
        Read more <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
