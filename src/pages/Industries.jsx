import { IndustryCard } from '../components/industries/IndustryCard'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { ProjectCta } from '../components/sections/ProjectCta'
import { industries } from '../content/industries'
import { pageMeta } from '../content/site'

export function Industries() {
  return (
    <>
      <PageMeta title={pageMeta.industries.title} description={pageMeta.industries.description} />

      <section data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-5 py-14 md:py-20">
          <SectionMarker>// Industries We Serve</SectionMarker>
          <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            Built for industries where downtime isn&apos;t an option.
          </h1>
          <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
            We bring deep domain context, regulatory awareness, and production-proven patterns to
            every sector we engineer for.
          </p>
        </Container>
      </section>

      <section data-reveal="section" className="border-b border-outline-variant bg-paper">
        <Container className="grid grid-cols-1 gap-5 py-10 md:grid-cols-2 md:gap-6 md:py-16">
          {industries.map((industry, index) => (
            <IndustryCard key={industry.id} industry={industry} index={index} />
          ))}
        </Container>
      </section>
      <ProjectCta />
    </>
  )
}
