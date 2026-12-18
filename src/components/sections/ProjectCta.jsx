import { homeCtaHighlights, home } from '../../content/about'
import { site } from '../../content/site'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { SectionMarker } from '../ui/SectionMarker'

export function ProjectCta() {
  return (
    <section data-reveal="section" className="relative overflow-hidden border-t border-outline-variant bg-surface-container text-on-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_50%,rgba(197,206,216,0.45),transparent_46%)]"
      />
      <Container className="relative grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-12 md:py-20">
        <div className="flex flex-col gap-gutter-md md:col-span-7">
          <SectionMarker>{home.ctaMarker}</SectionMarker>
          <h2 className="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
            {home.ctaTitle}
          </h2>
          <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant">
            {home.ctaBody}
          </p>
          <div className="flex flex-col gap-gutter-md pt-2 sm:flex-row sm:items-center sm:gap-gutter-lg">
            <Button to="/start-a-project" variant="secondary">
              Submit Project Specifications
            </Button>
            <a
              href={`mailto:${site.email}`}
              className="motion-link w-fit font-mono text-mono-sm text-primary hover:text-secondary"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div data-reveal="card" className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-white p-6 shadow-sm md:col-span-5">
          <div className="flex items-center justify-between gap-3 border-b border-outline-variant pb-3">
            <span className="font-title text-title-md text-on-surface">Why LAVEXA</span>
            <span className="font-mono text-mono-sm text-secondary">PARTNER MODEL</span>
          </div>
          <ul className="flex flex-col gap-3">
            {homeCtaHighlights.map((item, index) => (
              <li
                key={item.title}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="flex items-start gap-2.5"
              >
                <Icon name="check_circle" className="mt-0.5 text-[18px] text-secondary" />
                <span className="font-body text-body-sm text-on-surface-variant">
                  <strong className="text-on-surface">{item.title}</strong> {item.body}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
