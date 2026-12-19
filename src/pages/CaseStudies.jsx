import { ContentCard } from '../components/insights/ContentCard'
import { ProjectCta } from '../components/sections/ProjectCta'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { publishedCaseStudies } from '../content/caseStudies'
import { pageMeta } from '../content/site'

export function CaseStudies() {
  return (
    <>
      <PageMeta
        title={pageMeta.caseStudies.title}
        description={pageMeta.caseStudies.description}
        noIndex={!publishedCaseStudies.length}
      />
      <section data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-5 py-14 md:py-20">
          <SectionMarker>// Selected work</SectionMarker>
          <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            Case Studies
          </h1>
          <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
            The examples below are illustrative project concepts for learning and discussion. They
            are not client engagements or verified delivery outcomes.
          </p>
        </Container>
      </section>
      <section data-reveal="section" className="bg-paper">
        <Container className="py-12 md:py-16">
          {publishedCaseStudies.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {publishedCaseStudies.map((caseStudy, index) => (
                <div key={caseStudy.slug} style={{ '--reveal-index': index }}>
                  <ContentCard
                    item={caseStudy}
                    to={`/case-studies/${caseStudy.slug}`}
                    meta={caseStudy.industry}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-outline-variant bg-white p-7 md:p-10">
              <p className="font-mono text-mono-sm uppercase tracking-[0.1em] text-secondary">
                Published work
              </p>
              <h2 className="mt-3 font-headline text-headline-md text-charcoal">
                No case studies are published yet.
              </h2>
              <p className="mt-3 max-w-2xl font-body text-body-md leading-relaxed text-on-surface-variant">
                Approved illustrative concepts or verified client stories will appear here with
                their status clearly identified.
              </p>
            </div>
          )}
        </Container>
      </section>
      <ProjectCta />
    </>
  )
}
