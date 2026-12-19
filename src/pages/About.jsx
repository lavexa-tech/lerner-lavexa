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

      <section data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="grid grid-cols-1 items-center gap-8 py-14 md:grid-cols-12 md:gap-10 md:py-20">
          <div data-reveal="hero-copy" className="flex flex-col gap-5 md:col-span-6">
            <SectionMarker>{about.marker}</SectionMarker>
            <h1 className="text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
              {about.title}
            </h1>
            <p className="text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              {about.body}
            </p>
          </div>
          <div data-reveal="card" className="overflow-hidden rounded-2xl border border-outline-variant bg-white p-2 shadow-lg md:col-span-6">
            <img
              src={about.image}
              alt={about.imageAlt}
              data-reveal="image"
              className="h-56 w-full rounded-xl object-cover md:h-80"
              width={640}
              height={320}
            />
          </div>
        </Container>
      </section>

      <section data-reveal="section" className="border-b border-outline-variant bg-white">
        <Container className="grid grid-cols-1 gap-6 py-14 md:grid-cols-2 md:gap-8 md:py-18">
          <article data-reveal="card" className="rounded-xl border border-outline-variant bg-surface-container-low p-6 md:p-8">
            <SectionMarker>Our Vision</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              {about.vision}
            </h2>
          </article>
          <article data-reveal="card" className="rounded-xl border border-outline-variant bg-surface-container-low p-6 md:p-8">
            <SectionMarker>Our Mission</SectionMarker>
            <p className="mt-4 text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              {about.mission}
            </p>
          </article>
        </Container>
      </section>

      <section data-reveal="section" className="border-b border-outline-variant bg-paper">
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

      <section data-reveal="section" className="bg-surface-container-low">
        <Container className="flex flex-col gap-8 py-14 md:py-20">
          <div className="flex flex-col gap-gutter-sm">
            <SectionMarker>Core Values &amp; Approach</SectionMarker>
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
