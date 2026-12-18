import { InternshipApplicationForm } from '../components/internships/InternshipApplicationForm'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Icon } from '../components/ui/Icon'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { Tag } from '../components/ui/Tag'
import { InternshipTrackIcon } from '../components/internships/InternshipTrackIcon'
import { InternshipTrackImage } from '../components/internships/InternshipTrackImage'
import { InternshipProjectCard } from '../components/internships/InternshipProjectCard'
import { InternshipTrackApplications } from '../components/internships/InternshipTrackApplications'
import {
  internshipBenefits,
  internshipFaqs,
  internshipProfessionalNote,
  internshipTracks,
  learningMethodology,
} from '../content/internships'
import { pageMeta } from '../content/site'

function ContentList({ title, items, ordered = false }) {
  const List = ordered ? 'ol' : 'ul'

  return (
    <section>
      <h3 className="font-headline text-title-lg text-on-surface">{title}</h3>
      <List
        className={`mt-3 space-y-2 pl-5 font-body text-body-sm leading-relaxed text-on-surface-variant ${
          ordered ? 'list-decimal' : 'list-disc'
        }`}
      >
        {items.map((item) => <li key={item}>{item}</li>)}
      </List>
    </section>
  )
}

function InternshipTrack({ track, index }) {
  return (
    <article
      id={track.slug}
      tabIndex={-1}
      data-reveal="card"
      style={{ '--reveal-index': index }}
      className="scroll-mt-28 overflow-hidden rounded-3xl border border-outline-variant bg-white shadow-[0_20px_60px_rgba(36,56,77,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    >
      <div className="grid items-start md:grid-cols-12">
        <InternshipTrackImage
          track={track}
          label={`TRACK ${String(index + 1).padStart(2, '0')} / 05`}
          className="w-full md:col-span-5 md:self-start"
        />

        <div className="flex flex-col gap-6 p-6 sm:p-8 md:col-span-7 md:p-9">
          <div>
            <p className="font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary">
              Internship learning track
            </p>
            <div className="mt-3 flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low">
                <InternshipTrackIcon track={track} className="h-7 w-7" />
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                {track.title}
              </h2>
            </div>
            <p className="mt-3 font-body text-body-md leading-relaxed text-on-surface-variant">
              {track.introduction}
            </p>
            <ul
              aria-label={`${track.title} technologies`}
              className="mt-4 flex flex-wrap gap-2"
            >
              {track.technologies.slice(0, 3).map((technology) => (
                <li key={technology.name}>
                  <Tag className="border border-outline-variant bg-white">
                    {technology.name}
                  </Tag>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-outline-variant bg-paper p-4">
              <h3 className="font-label text-label-lg text-primary">Learning objectives</h3>
              <ul className="mt-3 space-y-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
                {track.objectives.slice(0, 3).map((objective) => (
                  <li key={objective} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 shrink-0 text-base text-secondary" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-outline-variant bg-paper p-4">
              <h3 className="font-label text-label-lg text-primary">Suggested prerequisites</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 font-body text-body-sm leading-relaxed text-on-surface-variant">
                {track.prerequisites.map((prerequisite) => (
                  <li key={prerequisite}>{prerequisite}</li>
                ))}
              </ul>
            </div>
          </div>

          <Button
            to={`/internships/${track.slug}`}
            variant="secondary"
            icon="arrow_forward"
            className="w-fit px-4 py-2"
          >
            Explore Full Syllabus
            <span className="sr-only"> for {track.title}</span>
          </Button>

          <details className="group rounded-xl border border-outline-variant bg-white open:bg-surface-container-low">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-label text-label-lg text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary [&::-webkit-details-marker]:hidden">
              <span>Preview syllabus and project details</span>
              <Icon name="expand_more" className="text-xl transition-transform group-open:rotate-180" />
            </summary>
            <div className="flex flex-col gap-8 border-t border-outline-variant p-5 sm:p-6">
              <section>
                <h3 className="mb-4 font-headline text-headline-sm text-on-surface">
                  Topic-wise syllabus
                </h3>
                <div className="grid gap-4 lg:grid-cols-3">
                  {track.syllabus.map((level, levelIndex) => (
                    <section
                      key={level.level}
                      className="rounded-xl border border-outline-variant bg-white p-5"
                    >
                      <span className="font-mono text-mono-sm text-secondary">
                        LEVEL 0{levelIndex + 1}
                      </span>
                      <h4 className="mt-2 font-headline text-title-lg text-on-surface">
                        {level.level}
                      </h4>
                      <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-body-sm leading-relaxed text-on-surface-variant">
                        {level.topics.map((topic) => <li key={topic}>{topic}</li>)}
                      </ul>
                    </section>
                  ))}
                </div>
              </section>

              <ContentList
                title="Practical exercises and assignments"
                items={track.assignments}
              />

              <InternshipProjectCard track={track} headingLevel={3} />
              <InternshipTrackApplications track={track} headingLevel={3} />

              <section>
                <h3 className="mb-4 font-headline text-title-lg text-on-surface">
                  Technologies and tools
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {track.technologies.map((technology) => (
                    <li key={technology.name} className="rounded-xl border border-outline-variant bg-white p-4">
                      <h4 className="font-label text-label-lg text-primary">{technology.name}</h4>
                      <p className="mt-1 font-body text-body-sm leading-relaxed text-on-surface-variant">
                        {technology.role}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mb-3 font-headline text-title-lg text-on-surface">
                  Recommended official learning resources
                </h3>
                <ul className="flex flex-wrap gap-3">
                  {track.resources.map((resource) => (
                    <li key={resource.url}>
                      <a
                        className="motion-link inline-flex min-h-11 items-center rounded-full border border-outline-variant bg-white px-4 py-2 font-label text-label-md text-primary underline-offset-4 hover:border-secondary hover:underline"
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
            </div>
          </details>
        </div>
      </div>
    </article>
  )
}

export function Internships() {
  return (
    <>
      <PageMeta
        title={pageMeta.internships.title}
        description={pageMeta.internships.description}
      />

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-paper to-surface-container">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_15%,rgba(197,206,216,0.6),transparent_44%)]" />
        <Container className="relative grid gap-10 py-14 md:grid-cols-12 md:items-center md:py-20 lg:py-24">
          <div className="flex flex-col items-start gap-6 md:col-span-7">
            <SectionMarker>Learning at LAVEXA</SectionMarker>
            <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-lg">
              Build Technical Expertise, Solve Real-World Challenges and Engineer the Future of Innovation.
            </h1>
            <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              Explore five industry-focused technology tracks designed to help aspiring professionals develop practical skills through structured learning, hands-on assignments, real-world projects and expert guidance. Build your technical knowledge, work on practical engineering challenges and prepare for your professional career with LAVEXA.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button href="#tracks" icon="arrow_downward" className="w-full sm:w-auto">
                Explore the Tracks
              </Button>
              <Button href="#apply" variant="secondary" className="w-full sm:w-auto">
                Apply Now
              </Button>
            </div>
          </div>

          <div data-reveal="card" className="relative md:col-span-5">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-secondary/10 blur-2xl" />
            <div className="relative rounded-3xl border border-white/80 bg-white/65 p-5 shadow-[0_28px_80px_rgba(36,56,77,0.14)] backdrop-blur-xl sm:p-7">
              <p className="font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary">
                A considered progression
              </p>
              <div className="mt-6 flex flex-col gap-3">
                {learningMethodology.map((stage, index) => (
                  <div key={stage.title} className="flex items-center gap-4 rounded-xl border border-outline-variant bg-white/80 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container font-mono text-mono-sm text-primary">
                      0{index + 1}
                    </span>
                    <div>
                      <h2 className="font-headline text-title-md text-on-surface">{stage.title}</h2>
                      <p className="mt-1 font-body text-body-sm text-on-surface-variant">
                        {stage.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section data-reveal="section" className="bg-white">
        <Container className="flex flex-col gap-8 py-14 md:py-20">
          <div className="max-w-3xl">
            <SectionMarker>Learning and career readiness</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Your Growth Beyond Technical Learning
            </h2>
            <p className="mt-4 font-body text-body-lg leading-relaxed text-on-surface-variant">
              Build practical capability, confidence and career readiness through a guided learning
              experience focused on engineering work.
            </p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {internshipBenefits.map((benefit, index) => (
              <li
                key={benefit.title}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="motion-card rounded-2xl border border-outline-variant bg-paper p-5 shadow-sm"
              >
                <h3 className="font-headline text-title-lg text-on-surface">{benefit.title}</h3>
                <p className="mt-3 font-body text-body-sm leading-relaxed text-on-surface-variant">
                  {benefit.body}
                </p>
              </li>
            ))}
          </ul>
          <p className="rounded-xl border border-outline-variant bg-surface-container-low p-5 font-body text-body-md leading-relaxed text-on-surface-variant">
            {internshipProfessionalNote}
          </p>
        </Container>
      </section>

      <section id="tracks" data-reveal="section" className="border-t border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-8 py-14 md:py-20">
          <div className="max-w-3xl">
            <SectionMarker>Five focused tracks</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Choose a discipline. Grow one project from fundamentals to advanced practice.
            </h2>
            <p className="mt-4 font-body text-body-lg leading-relaxed text-on-surface-variant">
              Each track includes a detailed syllabus and exactly one illustrative project that
              develops through Beginner, Intermediate and Advanced stages. Expand a track to
              explore its assignments, real-world applications, expected outcomes, tools and
              official learning resources.
            </p>
            <p className="mt-3 font-body text-body-sm leading-relaxed text-on-surface-variant">
              Track photos are licensed illustrative stock imagery; they do not depict LAVEXA staff,
              offices or client sites.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {internshipTracks.map((track, index) => (
              <InternshipTrack key={track.slug} track={track} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section data-reveal="section" className="bg-white">
        <Container className="flex flex-col gap-8 py-14 md:py-20">
          <div className="max-w-2xl">
            <SectionMarker>Learning methodology</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Learn. Practice. Build. Present.
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {learningMethodology.map((stage, index) => (
              <li key={stage.title} className="motion-card rounded-2xl border border-outline-variant bg-paper p-5">
                <span className="font-mono text-mono-sm text-secondary">0{index + 1} / 04</span>
                <h3 className="mt-3 font-headline text-title-lg text-on-surface">{stage.title}</h3>
                <p className="mt-2 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {stage.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section data-reveal="section" className="bg-paper">
        <Container className="grid gap-8 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <SectionMarker>Program information</SectionMarker>
            <h2 className="mt-4 font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Questions, answered clearly.
            </h2>
          </div>
          <div className="flex flex-col gap-3 md:col-span-8">
            {internshipFaqs.map((item) => (
              <details key={item.question} className="group rounded-xl border border-outline-variant bg-white p-5 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-label text-label-lg text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Icon name="add" className="text-secondary transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-4 border-t border-outline-variant pt-4 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <InternshipApplicationForm />
    </>
  )
}
