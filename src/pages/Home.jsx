import { Link } from 'react-router-dom'
import { learningMethodology, internshipTracks } from '../content/internships'
import { pageMeta } from '../content/site'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Icon } from '../components/ui/Icon'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { Tag } from '../components/ui/Tag'
import { InternshipTrackIcon } from '../components/internships/InternshipTrackIcon'
import { InternshipTrackImage } from '../components/internships/InternshipTrackImage'

const learningBenefits = [
  {
    icon: 'school',
    title: 'Guided learning',
    body: 'Work through unfamiliar engineering ideas with a clear structure and room to ask questions.',
  },
  {
    icon: 'terminal',
    title: 'Hands-on assignments',
    body: 'Reinforce fundamentals through focused exercises before combining them into larger work.',
  },
  {
    icon: 'deployed_code',
    title: 'Project-based practice',
    body: 'Connect concepts across practical projects with clear scope and visible learning outcomes.',
  },
  {
    icon: 'forum',
    title: 'Thoughtful feedback',
    body: 'Use review and reflection to understand trade-offs and identify your next improvement.',
  },
  {
    icon: 'fact_check',
    title: 'Engineering habits',
    body: 'Practice testing, documentation, version control, and careful handling of data.',
  },
  {
    icon: 'present_to_all',
    title: 'Present your work',
    body: 'Explain your approach, decisions, and limitations—not just a finished screen or demo.',
  },
]

const homeCapabilities = [
  {
    icon: 'code_blocks',
    title: 'Software engineering',
    body: 'Break problems into clear requirements, maintainable application logic, useful tests, and documented decisions.',
    tags: ['Application design', 'APIs', 'Testing'],
  },
  {
    icon: 'web',
    title: 'Web product development',
    body: 'Create responsive, accessible web experiences and connect interfaces to well-defined services.',
    tags: ['React', 'TypeScript', 'Accessibility'],
  },
  {
    icon: 'smart_toy',
    title: 'AI and data practice',
    body: 'Explore data preparation, model workflows, evaluation, and responsible ways to apply machine learning.',
    tags: ['Python', 'Machine learning', 'Evaluation'],
  },
  {
    icon: 'cloud_done',
    title: 'Cloud and delivery',
    body: 'Learn cloud foundations and delivery practices, from infrastructure concepts to automated checks.',
    tags: ['AWS', 'Containers', 'CI/CD'],
  },
]

const companyStory = {
  overview:
    'LAVEXA brings software engineering and practical technology learning together. The focus is on understanding how applications, data, cloud infrastructure, and delivery practices fit into a dependable system.',
  visionTitle: 'Making Technology Accessible. Inspiring Innovation. Building the Future.',
  vision:
    'Our vision is to make modern technology easier to understand, explore, build and sustain. We aim to encourage aspiring technology professionals to develop strong technical foundations, think creatively and transform innovative ideas into meaningful solutions. We believe that accessible knowledge, practical experience and continuous learning can help individuals grow confidently in an evolving technology landscape.',
  missionTitle: 'Connecting Technical Knowledge with Real-World Engineering Practice.',
  mission:
    'Our mission is to bridge the gap between theoretical knowledge and practical engineering through structured, accessible and project-based technology learning. We focus on developing technical capabilities through hands-on assignments, guided practice, collaborative problem-solving and meaningful projects. By introducing modern technologies and industry-relevant engineering practices, we aim to help learners become more confident, capable and career-ready professionals.',
  philosophyTitle: 'Building with Clarity. Engineering with Purpose. Improving Continuously.',
  philosophy:
    'At LAVEXA, we believe that good engineering starts with clear requirements, thoughtful planning and a strong understanding of the problem. We value readable, maintainable and scalable systems, well-structured code, reliable testing and responsible technology decisions.',
  principles: [
    { title: 'Clarity First', body: 'Understand requirements and objectives before implementation.' },
    { title: 'Quality Engineering', body: 'Write clean, readable, maintainable and reusable code.' },
    { title: 'Tested Development', body: 'Validate changes through appropriate testing and verification.' },
    { title: 'Practical Problem-Solving', body: 'Choose solutions based on real requirements rather than unnecessary complexity.' },
    { title: 'Continuous Improvement', body: 'Learn from feedback, improve existing systems and adopt relevant technologies.' },
    { title: 'Engineering Transparency', body: 'Communicate technical decisions, limitations and trade-offs honestly.' },
  ],
}

export function Home() {
  return (
    <>
      <PageMeta title={pageMeta.home.title} description={pageMeta.home.description} />

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-paper to-surface-container text-on-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_36%,rgba(197,206,216,0.55),transparent_42%),linear-gradient(125deg,transparent_45%,rgba(238,243,248,0.55)_100%)]"
        />
        <div aria-hidden="true" className="hero-scene">
          <div className="hero-scene-grid" />
          <div className="hero-glow" />
          <div className="hero-orbit" />
          <div className="hero-poly" />
          <div className="hero-poly hero-poly--small" />
        </div>
        <Container className="relative grid items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 md:grid-cols-12 md:gap-10 md:py-20 lg:py-24">
          <div data-reveal="hero-copy" className="flex flex-col items-start gap-6 md:col-span-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-white/70 px-4 py-2 font-mono text-mono-sm uppercase tracking-[0.12em] text-primary shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
              LAVEXA · Engineering and learning
            </span>
            <h1 className="max-w-3xl text-balance font-display text-display-lg-mobile leading-[1.08] text-on-surface sm:text-display-md-mobile md:text-display-lg">
              The Future Isn&apos;t Just Built. It&apos;s Reimagined.
            </h1>
            <p className="max-w-xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              At LAVEXA, we believe the future belongs to those who dare to imagine, innovate and go beyond boundaries. Through intelligent product engineering, purposeful software development and hands-on technology learning, we transform ambitious ideas into meaningful solutions and empower the next generation to shape what&apos;s possible.
            </p>
            <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row">
              <Button to="/internships" icon="arrow_forward" className="w-full sm:w-auto">
                Explore Internship Program
              </Button>
              <Button href="#capabilities" variant="secondary" className="w-full sm:w-auto">
                Discover our capabilities
              </Button>
            </div>
            <p className="font-mono text-mono-sm text-on-surface-variant">
              PRODUCT ENGINEERING <span className="px-2 text-outline">/</span> PRACTICAL LEARNING
            </p>
          </div>

          <div data-reveal="hero-copy" className="relative md:col-span-6 lg:col-span-6">
            <div className="absolute -inset-4 rounded-[2rem] bg-secondary/10 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/45 p-2 shadow-[0_32px_90px_rgba(36,56,77,0.2)] backdrop-blur-xl sm:p-3">
              <img
                src="/images/home-glass-office.jpg"
                alt="Contemporary glass office corridor with open collaborative workspaces"
                width="1800"
                height="1200"
                fetchPriority="high"
                decoding="async"
                onError={(event) => {
                  const image = event.currentTarget
                  if (image.dataset.fallbackApplied) {
                    image.hidden = true
                    return
                  }
                  image.dataset.fallbackApplied = 'true'
                  image.src = '/images/hero-architecture.svg'
                }}
                className="h-[300px] w-full rounded-[1.1rem] object-cover object-center sm:h-[390px] md:h-[430px] lg:h-[500px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-[1.1rem] bg-gradient-to-tr from-primary/20 via-transparent to-white/20 sm:inset-3"
              />
              <div
                aria-hidden="true"
                className="absolute left-4 top-5 rounded-xl border border-white/70 bg-white/75 p-3 shadow-lg backdrop-blur-xl sm:left-7 sm:top-8 sm:p-4"
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-secondary">
                  Learning path
                </span>
                <span className="mt-1 block font-headline text-title-md text-primary">
                  From concept to craft
                </span>
              </div>
              <div
                aria-hidden="true"
                className="absolute bottom-5 right-4 max-w-[190px] rounded-xl border border-white/75 bg-primary/85 p-4 text-white shadow-xl backdrop-blur-xl sm:bottom-8 sm:right-7 sm:max-w-[220px]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
                  LAVEXA approach
                </span>
                <span className="mt-2 block font-label text-label-lg leading-relaxed">
                  Learn with purpose. Build with care.
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="about" data-reveal="section" className="border-y border-outline-variant bg-white">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-12 md:gap-14 md:py-24">
          <div className="relative md:col-span-5">
            <div className="absolute -inset-3 rounded-[2rem] bg-secondary/10 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-outline-variant bg-paper shadow-[0_24px_70px_rgba(36,56,77,0.12)]">
              <img
                src="/images/hero-architecture.svg"
                alt="Layered glass-and-steel architecture in a calm slate-blue palette"
                width="960"
                height="540"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent px-5 pb-5 pt-16 sm:px-7 sm:pb-7">
                <span className="font-mono text-mono-sm uppercase tracking-[0.12em] text-white/75">
                  Engineering / Learning
                </span>
                <p className="mt-2 font-headline text-title-lg text-white">
                  Built on clear thinking.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 md:col-span-7">
            <div>
              <SectionMarker>About LAVEXA</SectionMarker>
              <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Technology is strongest when people understand how it works.
              </h2>
              <p className="mt-4 text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
                {companyStory.overview}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  label: 'OUR VISION',
                  title: companyStory.visionTitle,
                  body: companyStory.vision,
                  icon: 'visibility',
                },
                {
                  label: 'OUR MISSION',
                  title: companyStory.missionTitle,
                  body: companyStory.mission,
                  icon: 'flag',
                },
                {
                  label: 'OUR ENGINEERING PHILOSOPHY',
                  title: companyStory.philosophyTitle,
                  body: companyStory.philosophy,
                  icon: 'architecture',
                  principles: companyStory.principles,
                },
              ].map((item, index) => (
                <article
                  key={item.label}
                  data-reveal="card"
                  style={{ '--reveal-index': index }}
                  className={`motion-card rounded-2xl border border-outline-variant bg-gradient-to-br from-white to-paper p-5 shadow-sm ${
                    index === 2 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <Icon name={item.icon} className="text-2xl text-secondary" />
                  <p className="mt-3 font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-pretty font-headline text-title-lg text-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-pretty font-body text-body-md leading-relaxed text-on-surface-variant">
                    {item.body}
                  </p>
                  {item.principles ? (
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {item.principles.map((principle) => (
                        <li
                          key={principle.title}
                          className="rounded-xl border border-outline-variant bg-white/80 p-4"
                        >
                          <h4 className="font-label text-label-md text-primary">{principle.title}</h4>
                          <p className="mt-1 font-body text-body-sm leading-relaxed text-on-surface-variant">
                            {principle.body}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="capabilities" data-reveal="section" className="bg-paper">
        <Container className="flex flex-col gap-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <SectionMarker>What We Do</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Practical engineering across the technology lifecycle.
            </h2>
            <p className="mt-4 text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              Our areas of focus connect software development expertise with the tools and
              practices used to design, build, evaluate, and deliver modern technology.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {homeCapabilities.map((capability, index) => (
              <article
                key={capability.title}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="motion-card rounded-2xl border border-outline-variant bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-primary">
                  <Icon name={capability.icon} className="text-2xl" />
                </span>
                <h3 className="mt-5 font-headline text-title-lg text-on-surface">
                  {capability.title}
                </h3>
                <p className="mt-3 text-pretty font-body text-body-md leading-relaxed text-on-surface-variant">
                  {capability.body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${capability.title} topics`}>
                  {capability.tags.map((tag) => (
                    <li key={tag}><Tag>{tag}</Tag></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section data-reveal="section" className="bg-white">
        <Container className="flex flex-col gap-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <SectionMarker>Technology Expertise</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Explore the tools behind each learning path.
            </h2>
            <p className="mt-4 text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              These examples come from the published syllabuses and show how application
              development, data, cloud infrastructure, and delivery practices connect.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {internshipTracks.map((track, index) => (
              <li
                key={track.slug}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="motion-card rounded-2xl border border-outline-variant bg-paper p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-outline-variant bg-white">
                    <InternshipTrackIcon track={track} className="h-6 w-6" />
                  </span>
                  <h3 className="font-headline text-title-md text-on-surface">{track.title}</h3>
                </div>
                <ul aria-label={`${track.title} example technologies`} className="mt-4 flex flex-wrap gap-2">
                  {track.technologies.slice(0, 3).map((technology) => (
                    <li key={technology.name}>
                      <Tag>{technology.name}</Tag>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section data-reveal="section" className="border-y border-outline-variant bg-primary text-white">
        <Container className="grid gap-10 py-16 md:grid-cols-12 md:items-center md:py-24">
          <div className="md:col-span-5">
            <SectionMarker>Our Training Programs</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-white md:text-headline-lg">
              Learn technology by working through real engineering questions.
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-pretty font-body text-body-lg leading-relaxed text-white/80">
              The LAVEXA learning approach connects structured topics with guided practice,
              hands-on assignments, and project-based work. Learners build confidence by making
              decisions, testing their work, and explaining what they would improve next.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Guided learning', 'Hands-on assignments', 'Project-based practice'].map((item) => (
                <span key={item} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 font-label text-label-md text-white/90">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section data-reveal="section" className="bg-white">
        <Container className="flex flex-col gap-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <SectionMarker>Why Choose LAVEXA</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Support that turns curiosity into capability.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {learningBenefits.map((benefit, index) => (
              <article
                key={benefit.title}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="motion-card rounded-2xl border border-outline-variant bg-paper p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-secondary shadow-sm">
                  <Icon name={benefit.icon} className="text-2xl" />
                </span>
                <h3 className="mt-5 font-headline text-title-lg text-on-surface">{benefit.title}</h3>
                <p className="mt-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
                  {benefit.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="tracks" data-reveal="section" className="bg-surface-container-low">
        <Container className="flex flex-col gap-10 py-16 md:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionMarker>Internship Tracks</SectionMarker>
              <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
                Choose a path. Build a foundation.
              </h2>
            </div>
            <Link
              to="/internships"
              className="motion-link inline-flex w-fit items-center gap-2 font-label text-label-lg text-primary"
            >
              View all learning tracks <Icon name="arrow_forward" className="text-lg" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {internshipTracks.map((track, index) => (
              <article
                key={track.slug}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="motion-card flex flex-col overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-sm"
              >
                <InternshipTrackImage track={track} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-outline-variant bg-surface-container-low">
                      <InternshipTrackIcon track={track} className="h-7 w-7" />
                    </span>
                    <h3 className="font-headline text-title-lg text-on-surface">{track.title}</h3>
                  </div>
                  <p className="mt-3 flex-1 font-body text-body-sm leading-relaxed text-on-surface-variant">
                    {track.summary}
                  </p>
                  <ul aria-label={`${track.title} technologies`} className="mt-4 flex flex-wrap gap-2">
                    {track.technologies.slice(0, 3).map((technology) => (
                      <li key={technology.name}>
                        <Tag className="border border-outline-variant bg-white text-on-surface-variant">
                          {technology.name}
                        </Tag>
                      </li>
                    ))}
                  </ul>
                  <Button
                    to={`/internships/${track.slug}`}
                    variant="secondary"
                    icon="arrow_forward"
                    className="mt-5 w-fit px-4 py-2"
                  >
                    Explore Full Syllabus
                    <span className="sr-only"> for {track.title}</span>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section data-reveal="section" className="bg-white">
        <Container className="flex flex-col gap-10 py-16 md:py-24">
          <div className="max-w-2xl">
            <SectionMarker>Learning Methodology</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Learn <span className="text-secondary">→</span> Practice <span className="text-secondary">→</span> Build <span className="text-secondary">→</span> Present
            </h2>
            <p className="mt-4 font-body text-body-lg leading-relaxed text-on-surface-variant">
              A clear progression helps connect foundational knowledge to confident, explainable work.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {learningMethodology.map((stage, index) => (
              <li
                key={stage.title}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="motion-card rounded-2xl border border-outline-variant bg-paper p-6"
              >
                <span className="font-mono text-mono-sm text-secondary">0{index + 1} / 04</span>
                <h3 className="mt-4 font-headline text-headline-sm text-on-surface">{stage.title}</h3>
                <p className="mt-2 font-body text-body-md leading-relaxed text-on-surface-variant">
                  {stage.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section data-reveal="section" className="relative isolate overflow-hidden bg-primary text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_50%,rgba(197,206,216,0.22),transparent_42%)]" />
        <Container className="relative flex flex-col items-start gap-6 py-16 md:py-24">
          <SectionMarker>Start learning</SectionMarker>
          <h2 className="max-w-3xl text-balance font-headline text-headline-lg-mobile text-white md:text-display-md">
            Your next step starts with a project worth building.
          </h2>
          <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-white/80">
            Explore the five learning tracks, compare their syllabuses, and find a path that fits
            your interests.
          </p>
          <Button to="/internships" variant="secondary" icon="arrow_forward" className="mt-2">
            Explore the Internship Program
          </Button>
        </Container>
      </section>
    </>
  )
}
