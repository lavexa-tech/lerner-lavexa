import { ServicePillar } from '../components/services/ServicePillar'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { services } from '../content/services'
import { pageMeta } from '../content/site'

export function Services() {
  return (
    <>
      <PageMeta title={pageMeta.services.title} description={pageMeta.services.description} />

      <section data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-5 py-14 md:py-20">
          <SectionMarker>// What We Do</SectionMarker>
          <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            What We Do
          </h1>
          <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
            End-to-end technology services to build, modernize and scale your business.
          </p>
        </Container>
      </section>

      <section data-reveal="section" className="border-b border-outline-variant bg-paper">
        <Container className="flex flex-col gap-6 py-10 md:gap-8 md:py-16">
          {services.map((service, index) => (
            <ServicePillar key={service.id} service={service} index={index} />
          ))}
        </Container>
      </section>

      <section data-reveal="section" className="bg-surface-container">
        <Container className="flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center md:py-16">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Need a dedicated engineering squad?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Share your technical scope and receive an architecture assessment within one business
              day.
            </p>
          </div>
          <Button to="/start-a-project" variant="secondary">
            Start a Project
          </Button>
        </Container>
      </section>
    </>
  )
}
