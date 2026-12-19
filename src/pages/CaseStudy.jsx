import { Link, useParams } from 'react-router-dom'
import { ContentCard } from '../components/insights/ContentCard'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { getPublishedCaseStudy, publishedCaseStudies } from '../content/caseStudies'
import { NotFound } from './NotFound'

export function CaseStudy() {
  const { slug } = useParams()
  const caseStudy = getPublishedCaseStudy(slug)
  if (!caseStudy) return <NotFound />
  const relatedCaseStudies = (caseStudy.relatedSlugs || [])
    .map((relatedSlug) => publishedCaseStudies.find((item) => item.slug === relatedSlug))
    .filter(Boolean)
  const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '')
  const caseStudyUrl = siteUrl
    ? new URL(window.location.pathname, `${siteUrl}/`).href
    : undefined
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: caseStudy.title,
    description: caseStudy.description || caseStudy.excerpt,
    ...(caseStudyUrl ? { mainEntityOfPage: caseStudyUrl } : {}),
    publisher: { '@type': 'Organization', name: 'LAVEXA' },
  }

  return (
    <>
      <PageMeta
        title={`${caseStudy.title} — LAVEXA`}
        description={caseStudy.description || caseStudy.excerpt}
        type="article"
        jsonLd={jsonLd}
      />
      <article>
        <header data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
          <Container className="flex flex-col gap-5 py-14 md:py-20">
            <Link
              className="motion-link w-fit font-label text-label-md text-secondary underline-offset-4 hover:underline"
              to="/case-studies"
            >
              ← All case studies
            </Link>
            <SectionMarker>{caseStudy.industry || 'Product engineering'}</SectionMarker>
            <h1 className="max-w-4xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
              {caseStudy.title}
            </h1>
            <p className="max-w-3xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              {caseStudy.excerpt}
            </p>
            <p className="w-fit rounded-full border border-secondary/30 bg-secondary/5 px-3 py-1.5 font-mono text-mono-sm text-primary">
              {caseStudy.label}
            </p>
          </Container>
        </header>
        {caseStudy.heroImage ? (
          <div className="bg-paper">
            <Container className="py-8 md:py-12">
              <img
                className="h-auto max-h-[34rem] w-full rounded-xl border border-outline-variant object-cover"
                src={caseStudy.heroImage}
                alt={caseStudy.heroImageAlt || ''}
                width="1200"
                height="640"
              />
            </Container>
          </div>
        ) : null}
        <div className="bg-paper">
          <Container className="grid gap-10 py-12 md:grid-cols-12 md:py-16">
            <div className="flex flex-col gap-8 md:col-span-8 md:col-start-3">
              <p className="rounded-xl border border-secondary/30 bg-secondary/5 p-5 font-body text-body-md leading-relaxed text-primary">
                Illustrative learning concept only. This is not a real client engagement, production
                deployment, testimonial, or verified business result.
              </p>
              <section>
                <h2 className="mb-3 font-headline text-headline-sm text-charcoal">Overview</h2>
                <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
                  {caseStudy.overview}
                </p>
              </section>
              <section>
                <h2 className="mb-3 font-headline text-headline-sm text-charcoal">Challenge</h2>
                <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
                  {caseStudy.challenge}
                </p>
              </section>
              <section>
                <h2 className="mb-3 font-headline text-headline-sm text-charcoal">Objectives</h2>
                <ul className="list-disc space-y-2 pl-6 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {caseStudy.objectives.map((objective) => <li key={objective}>{objective}</li>)}
                </ul>
              </section>
              <section>
                <h2 className="mb-3 font-headline text-headline-sm text-charcoal">Solution</h2>
                <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
                  {caseStudy.solution}
                </p>
              </section>
              <section>
                <h2 className="mb-4 font-headline text-headline-sm text-charcoal">
                  Example Technology Stack
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {caseStudy.technologyStack.map((technology) => (
                    <li
                      key={technology.name}
                      className="rounded-lg border border-outline-variant bg-white p-4"
                    >
                      <h3 className="font-label text-label-lg text-charcoal">{technology.name}</h3>
                      <p className="mt-1 font-body text-body-sm leading-relaxed text-on-surface-variant">
                        {technology.purpose}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="mb-4 font-headline text-headline-sm text-charcoal">
                  Conceptual Architecture
                </h2>
                <ol className="flex flex-col gap-3">
                  {caseStudy.architecture.map((layer, index) => (
                    <li
                      key={layer.name}
                      className="grid gap-2 rounded-lg border border-outline-variant bg-white p-4 sm:grid-cols-[minmax(8rem,0.35fr)_1fr] sm:items-start"
                    >
                      <h3 className="font-label text-label-lg text-charcoal">
                        {String(index + 1).padStart(2, '0')} · {layer.name}
                      </h3>
                      <p className="font-body text-body-md leading-relaxed text-on-surface-variant">
                        {layer.role}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
              <section>
                <h2 className="mb-3 font-headline text-headline-sm text-charcoal">
                  Implementation Outline
                </h2>
                <ol className="list-decimal space-y-2 pl-6 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {caseStudy.implementation.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </section>
              <section>
                <h2 className="mb-3 font-headline text-headline-sm text-charcoal">
                  Learning Outcomes
                </h2>
                <ul className="list-disc space-y-2 pl-6 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {caseStudy.learningOutcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                </ul>
              </section>
              {relatedCaseStudies.length ? (
                <section aria-labelledby="related-demo-concepts">
                  <h2 id="related-demo-concepts" className="mb-4 font-headline text-headline-sm text-charcoal">
                    Related Demo Concepts
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {relatedCaseStudies.map((related) => (
                      <ContentCard
                        key={related.slug}
                        item={related}
                        to={`/case-studies/${related.slug}`}
                      />
                    ))}
                  </div>
                </section>
              ) : null}
              <Link
                className="motion-link w-fit font-label text-label-lg text-secondary underline-offset-4 hover:underline"
                to="/case-studies"
              >
                Back to case studies
              </Link>
            </div>
          </Container>
        </div>
      </article>
    </>
  )
}
