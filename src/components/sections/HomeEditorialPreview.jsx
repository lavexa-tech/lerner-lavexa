import { Link } from 'react-router-dom'
import { about } from '../../content/about'
import { publishedBlogPosts } from '../../content/blog'
import { internshipTracks } from '../../content/internships'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionMarker } from '../ui/SectionMarker'
import { ContentCard } from '../insights/ContentCard'

export function HomeEditorialPreview() {
  return (
    <>
      <section data-reveal="section" className="border-t border-outline-variant bg-white">
        <Container className="grid gap-8 py-14 md:grid-cols-12 md:items-center md:gap-10 md:py-20">
          <div className="flex flex-col gap-5 md:col-span-6">
            <SectionMarker>About LAVEXA</SectionMarker>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-charcoal md:text-headline-lg">
              {about.title}
            </h2>
            <p className="text-pretty font-body text-body-md leading-relaxed text-on-surface-variant">
              {about.body}
            </p>
            <Button to="/about" variant="secondary" className="w-full sm:w-fit">
              Learn about us
            </Button>
          </div>
          <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low p-2 shadow-sm md:col-span-6">
            <img
              src={about.image}
              alt={about.imageAlt}
              width="640"
              height="320"
              loading="lazy"
              className="h-56 w-full rounded-lg object-cover md:h-72"
            />
          </div>
        </Container>
      </section>

      <section data-reveal="section" className="border-t border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-8 py-14 md:py-20">
          <div className="flex flex-col gap-4">
            <SectionMarker>Explore LAVEXA</SectionMarker>
            <h2 className="font-headline text-headline-lg-mobile text-charcoal md:text-headline-lg">
              More from our team
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article data-reveal="card" className="rounded-xl border border-outline-variant bg-white p-6">
              <p className="font-mono text-mono-sm uppercase tracking-[0.1em] text-secondary">
                Careers · Proposed tracks
              </p>
              <h3 className="mt-3 font-headline text-headline-sm text-charcoal">
                Internship Program
              </h3>
              <p className="mt-3 font-body text-body-md leading-relaxed text-on-surface-variant">
                Review proposed tracks in{' '}
                {internshipTracks.slice(0, 3).map((track) => track.title).join(', ')} and two more
                areas. Program details are pending confirmation.
              </p>
              <Link
                className="motion-link mt-5 inline-flex font-label text-label-lg text-secondary underline-offset-4 hover:underline"
                to="/internships"
              >
                View program information <span className="ml-2" aria-hidden="true">→</span>
              </Link>
            </article>
            {publishedBlogPosts.length ? (
              <ContentCard
                item={publishedBlogPosts[0]}
                to={`/blog/${publishedBlogPosts[0].slug}`}
                meta="Latest insight"
              />
            ) : (
              <article data-reveal="card" className="rounded-xl border border-outline-variant bg-white p-6">
                <p className="font-mono text-mono-sm uppercase tracking-[0.1em] text-secondary">
                  Insights
                </p>
                <h3 className="mt-3 font-headline text-headline-sm text-charcoal">
                  Engineering perspectives
                </h3>
                <p className="mt-3 font-body text-body-md leading-relaxed text-on-surface-variant">
                  Approved technical articles will be published here when ready.
                </p>
                <Link
                  className="motion-link mt-5 inline-flex font-label text-label-lg text-secondary underline-offset-4 hover:underline"
                  to="/blog"
                >
                  Visit insights <span className="ml-2" aria-hidden="true">→</span>
                </Link>
              </article>
            )}
          </div>
          <Link
            className="motion-link w-fit font-label text-label-lg text-secondary underline-offset-4 hover:underline"
            to="/case-studies"
          >
            View case studies <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </Container>
      </section>
    </>
  )
}
