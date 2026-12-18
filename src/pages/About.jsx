import { SpecPanel } from '../components/about/SpecPanel'
import { WhyGrid } from '../components/about/WhyGrid'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { ProjectCta } from '../components/sections/ProjectCta'
import { about } from '../content/about'
import { pageMeta } from '../content/site'

export function About() {
  return (
    <>
      <PageMeta title={pageMeta.about.title} description={pageMeta.about.description} />

      <section className="border-b border-white/10 bg-ink text-white">
        <Container className="grid grid-cols-1 items-center gap-8 py-14 md:grid-cols-12 md:gap-10 md:py-20">
          <div className="motion-enter flex flex-col gap-5 md:col-span-6">
            <SectionMarker className="text-amber-light">{about.marker}</SectionMarker>
            <h1 className="text-balance font-display text-display-md-mobile text-white md:text-display-md">
              {about.title}
            </h1>
            <p className="text-pretty font-body text-body-lg leading-relaxed text-white/70">
              {about.body}
            </p>
          </div>
          <div className="motion-enter motion-enter-delay-1 rounded border border-white/15 bg-white/5 p-2 md:col-span-6">
            <img
              src={about.image}
              alt={about.imageAlt}
              className="h-56 w-full rounded-sm object-cover md:h-80"
              width={640}
              height={320}
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-outline-variant bg-paper">
        <Container className="grid grid-cols-1 items-start gap-8 py-14 md:grid-cols-12 md:gap-10 md:py-20">
          <div className="flex flex-col gap-gutter-sm md:col-span-5">
            <SectionMarker>{about.specMarker}</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-charcoal md:text-headline-lg">
              {about.specTitle}
            </h2>
            <p className="text-pretty font-body text-body-md text-on-surface-variant">
              {about.specBody}
            </p>
          </div>
          <div className="md:col-span-7">
            <SpecPanel fileName={about.specFile} rows={about.specRows} />
          </div>
        </Container>
      </section>

      <section className="bg-surface-container-low">
        <Container className="flex flex-col gap-8 py-14 md:py-20">
          <div className="flex flex-col gap-gutter-sm">
            <SectionMarker>{about.whyMarker}</SectionMarker>
            <h2 className="font-headline text-headline-lg-mobile text-charcoal md:text-headline-lg">
              {about.whyTitle}
            </h2>
          </div>
          <WhyGrid cards={about.whyCards} />
        </Container>
      </section>
      <ProjectCta />
    </>
  )
}
