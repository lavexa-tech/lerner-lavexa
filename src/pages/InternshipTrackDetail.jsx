import { useParams } from 'react-router-dom'
import { InternshipTrackIcon } from '../components/internships/InternshipTrackIcon'
import { InternshipTrackImage } from '../components/internships/InternshipTrackImage'
import { InternshipProjectCard } from '../components/internships/InternshipProjectCard'
import { InternshipTrackApplications } from '../components/internships/InternshipTrackApplications'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { Tag } from '../components/ui/Tag'
import { internshipTracks } from '../content/internships'
import { NotFound } from './NotFound'

function ContentList({ title, items, ordered = false, headingLevel = 2 }) {
  const List = ordered ? 'ol' : 'ul'
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  const headingClassName =
    headingLevel === 3
      ? 'font-headline text-title-lg text-on-surface'
      : 'font-headline text-headline-sm text-on-surface'

  return (
    <section>
      <Heading className={headingClassName}>{title}</Heading>
      <List
        className={`mt-4 space-y-3 pl-5 font-body text-body-md leading-relaxed text-on-surface-variant ${
          ordered ? 'list-decimal' : 'list-disc'
        }`}
      >
        {items.map((item) => <li key={item}>{item}</li>)}
      </List>
    </section>
  )
}

export function InternshipTrackDetail() {
  const { trackSlug } = useParams()
  const trackIndex = internshipTracks.findIndex(({ slug }) => slug === trackSlug)
  const track = internshipTracks[trackIndex]

  if (!track) return <NotFound />

  return (
    <>
      <PageMeta
        title={`${track.title} Internship Track — LAVEXA`}
        description={track.summary}
      />

      <section className="bg-gradient-to-br from-white via-paper to-surface-container">
        <Container className="py-12 sm:py-16 md:py-20">
          <Button
            to="/internships"
            variant="secondary"
            icon="arrow_back"
            iconPosition="start"
            className="mb-8 w-fit px-4 py-2"
          >
            All Internship Tracks
          </Button>

          <div className="grid gap-8 md:grid-cols-12 md:items-start md:gap-10">
            <div className="flex flex-col items-start gap-5 md:col-span-7">
              <SectionMarker>
                Track {String(trackIndex + 1).padStart(2, '0')} / 05
              </SectionMarker>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-outline-variant bg-white shadow-sm">
                  <InternshipTrackIcon track={track} className="h-8 w-8" />
                </span>
                <h1 className="text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
                  {track.title}
                </h1>
              </div>
              <p className="max-w-3xl font-body text-body-lg leading-relaxed text-on-surface-variant">
                {track.introduction}
              </p>
              <ul
                aria-label={`${track.title} technologies`}
                className="flex flex-wrap gap-2"
              >
                {track.technologies.slice(0, 3).map((technology) => (
                  <li key={technology.name}>
                    <Tag className="border border-outline-variant bg-white">
                      {technology.name}
                    </Tag>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="#syllabus" icon="arrow_downward">
                  Explore the syllabus
                </Button>
                <Button to="/internships#apply" variant="secondary">
                  Apply Now
                </Button>
              </div>
            </div>

            <InternshipTrackImage
              track={track}
              loading="eager"
              className="w-full md:col-span-5 md:mt-2"
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-outline-variant bg-white" data-reveal="section">
        <Container className="grid gap-5 py-12 md:grid-cols-2 md:gap-6 md:py-16">
          <article className="rounded-2xl border border-outline-variant bg-paper p-6 sm:p-8">
            <SectionMarker>Before you begin</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-sm text-on-surface">
              Suggested prerequisites
            </h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 font-body text-body-md leading-relaxed text-on-surface-variant">
              {track.prerequisites.map((prerequisite) => (
                <li key={prerequisite}>{prerequisite}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-outline-variant bg-paper p-6 sm:p-8">
            <SectionMarker>Learning objectives</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-sm text-on-surface">
              What you will work toward
            </h2>
            <ul className="mt-4 space-y-3 font-body text-body-md leading-relaxed text-on-surface-variant">
              {track.objectives.map((objective) => (
                <li key={objective} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </article>
        </Container>
      </section>

      <section
        id="syllabus"
        className="scroll-mt-24 bg-surface-container-low"
        data-reveal="section"
      >
        <Container className="flex flex-col gap-8 py-12 md:py-16">
          <div className="max-w-3xl">
            <SectionMarker>Topic-wise syllabus</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Progress from fundamentals to advanced practice.
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {track.syllabus.map((level, index) => (
              <article
                key={level.level}
                className="rounded-2xl border border-outline-variant bg-white p-6 shadow-sm"
              >
                <span className="font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary">
                  LEVEL 0{index + 1}
                </span>
                <h3 className="mt-3 font-headline text-headline-sm text-on-surface">
                  {level.level}
                </h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 font-body text-body-sm leading-relaxed text-on-surface-variant">
                  {level.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white" data-reveal="section">
        <Container className="py-12 md:py-16">
          <ContentList
            title="Practical exercises and assignments"
            items={track.assignments}
          />
        </Container>
      </section>

      <section className="border-y border-outline-variant bg-surface-container-low" data-reveal="section">
        <Container className="py-12 md:py-16">
          <InternshipProjectCard track={track} />
        </Container>
      </section>

      <section className="bg-white" data-reveal="section">
        <Container className="py-12 md:py-16">
          <InternshipTrackApplications track={track} />
        </Container>
      </section>

      <section className="bg-white" data-reveal="section">
        <Container className="grid gap-10 py-12 lg:grid-cols-2 lg:gap-16 md:py-16">
          <section>
            <SectionMarker>Tools for practice</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-sm text-on-surface">
              Technologies and tools
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {track.technologies.map((technology) => (
                <li
                  key={technology.name}
                  className="rounded-xl border border-outline-variant bg-paper p-4"
                >
                  <h3 className="font-label text-label-lg text-primary">{technology.name}</h3>
                  <p className="mt-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
                    {technology.role}
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <SectionMarker>Continue learning</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-sm text-on-surface">
              Recommended official resources
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {track.resources.map((resource) => (
                <li key={resource.url}>
                  <a
                    className="motion-link inline-flex min-h-11 items-center gap-2 rounded-lg border border-outline-variant bg-paper px-4 py-3 font-label text-label-md text-primary hover:border-secondary hover:bg-surface-container-low"
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {resource.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </section>

      <section className="bg-primary text-white" data-reveal="section">
        <Container className="flex flex-col items-start gap-5 py-12 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <SectionMarker>Keep exploring</SectionMarker>
            <h2 className="mt-3 font-headline text-headline-sm text-white">
              Continue with a practical learning path.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/internships" variant="secondary">
              All Internship Tracks
            </Button>
            <Button to="/internships#apply" className="border-white bg-white text-primary hover:border-surface-container-high hover:bg-surface-container-low">
              Apply Now
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
