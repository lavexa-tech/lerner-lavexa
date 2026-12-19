import { Link } from 'react-router-dom'
import { internshipTracks, learningMethodology } from '../content/internships'
import { pageMeta } from '../content/site'
import { InternshipTrackIcon } from '../components/internships/InternshipTrackIcon'
import { InternshipTrackImage } from '../components/internships/InternshipTrackImage'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Icon } from '../components/ui/Icon'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { Tag } from '../components/ui/Tag'
import { TypingText } from '../components/ui/TypingText'

const services = [
  { icon: 'code_blocks', title: 'Software Engineering', body: 'Maintainable applications, APIs and systems engineered around clear requirements.' },
  { icon: 'web', title: 'Web Product Development', body: 'Responsive, accessible digital products with polished interfaces and dependable services.' },
  { icon: 'smart_toy', title: 'AI & Data Solutions', body: 'Responsible data workflows and machine-learning prototypes grounded in real decisions.' },
  { icon: 'cloud_done', title: 'Cloud & DevOps', body: 'Secure cloud foundations, automated delivery and observable engineering operations.' },
]

const whyCards = [
  { icon: 'school', title: 'Learn from practitioners', body: 'Study the decisions, tools and standards used by working engineers.' },
  { icon: 'terminal', title: 'Build real capabilities', body: 'Turn concepts into tested projects, documented systems and reusable habits.' },
  { icon: 'forum', title: 'Get useful feedback', body: 'Improve through guided reviews, practical exercises and clear next steps.' },
  { icon: 'workspace_premium', title: 'Prepare with purpose', body: 'Develop technical confidence, portfolio evidence and career-ready communication.' },
]

const homeTypingPhrases = ['Real Skills', 'Industry Experience', 'Career Growth', 'Hands-on Learning', 'Professional Mentorship']

export function Home() {
  return (
    <>
      <PageMeta title={pageMeta.home.title} description={pageMeta.home.description} />

      <section className="hero-light relative overflow-hidden bg-paper scroll-mt-24">
        <Container className="grid items-center gap-12 py-16 md:grid-cols-12 lg:py-24">
          <div data-reveal="hero-copy" className="md:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-white px-4 py-2 font-mono text-mono-sm text-primary">
              <span className="h-2 w-2 rounded-full bg-secondary" /> LAVEXA · Engineering & Learning
            </span>
            <h1 className="heading-reveal mt-7 max-w-3xl text-balance font-display text-5xl leading-[1.02] tracking-tight text-on-surface lg:text-6xl">
              Build Your Future With Real Skills
            </h1>
            <p className="mt-5 max-w-xl font-body text-lg leading-8 text-on-surface-variant">
              From College to Corporate with industry-focused learning, real internships, mentorship and a portfolio that gets you hired.
            </p>
            <TypingText
              phrases={homeTypingPhrases}
              className="mt-5 text-secondary"
            />
            <h2 className="mt-5 max-w-3xl text-balance font-headline text-3xl leading-tight tracking-tight text-primary lg:text-4xl">
              The Future Isn&apos;t Just Built. It&apos;s Reimagined.
            </h2>
            <p className="mt-3 max-w-xl font-body text-body-lg leading-7 text-on-surface-variant">
              At LAVEXA, we believe the future belongs to those who dare to imagine, innovate and go beyond boundaries. Through intelligent product engineering, purposeful software development and hands-on technology learning, we transform ambitious ideas into meaningful solutions and empower the next generation to shape what&apos;s possible.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/internships#apply" className="px-7 py-3.5">Apply Now</Button>
              <Button to="/internships" variant="secondary" icon="arrow_forward" className="px-7 py-3.5">Explore Tracks</Button>
            </div>
          </div>

          <div data-reveal="hero-copy" className="relative md:col-span-6">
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

      <section className="relative z-10 bg-white pb-16 md:pb-24">
        <Container>
          <div className="-mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <article key={service.title} data-reveal="card" className="rounded-2xl border border-outline-variant bg-white p-6 shadow-sm transition hover:-translate-y-1">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-primary"><Icon name={service.icon} className="text-2xl" /></span>
                <p className="mt-5 font-mono text-mono-sm text-secondary">0{index + 1}</p>
                <h2 className="mt-2 font-headline text-title-lg text-on-surface">{service.title}</h2>
                <p className="mt-3 font-body text-body-sm leading-6 text-on-surface-variant">{service.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="scroll-mt-24 bg-white py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionMarker>ABOUT LAVEXA</SectionMarker>
            <h2 className="mt-4 text-balance font-headline text-3xl leading-tight tracking-tight text-on-surface lg:text-4xl">We Focus on Skills, Not Just Degrees.</h2>
            <p className="mt-5 font-body text-lg leading-8 text-on-surface-variant">LAVEXA Technologies is an EdTech and career-focused platform helping students gain practical industry skills through internships, real projects, mentorship and hands-on experience.</p>
          </div>
          <div className="mt-10 grid items-center gap-8 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-surface-container" />
              <img
                src="/images/Mentor.jpeg"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                alt="LAVEXA mentorship and technology learning session"
                className="relative aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </div>
            <div className="md:col-span-7">
              <p className="font-mono text-mono-sm text-secondary">MENTORSHIP & CAREER GUIDANCE</p>
              <h3 className="mt-3 font-headline text-headline-sm lg:text-headline-md">Learn with direction. Build with feedback.</h3>
              <p className="mt-4 font-body text-body-lg leading-7 text-on-surface-variant">Guided technical learning helps students understand not only how to complete a project, but why engineering decisions matter.</p>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 border-y border-outline-variant md:grid-cols-4">
            {[['5','Focused tracks'],['3','Learning stages'],['20+','Mentoring hours'],['100%','Project practice']].map(([number,label], index) => (
              <div key={label} className={`px-4 py-7 text-center ${index ? 'md:border-l md:border-outline-variant' : ''}`}>
                <b className="block font-display text-4xl text-primary">{number}</b><span className="mt-2 block font-body text-body-sm text-on-surface-variant">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-outline-variant bg-paper p-7">
              <Icon name="visibility" className="text-2xl text-secondary" />
              <p className="mt-4 font-mono text-mono-sm text-secondary">OUR VISION</p>
              <h3 className="mt-2 font-headline text-title-lg">Making Technology Accessible. Inspiring Innovation. Building the Future.</h3>
              <p className="mt-3 font-body text-body-md leading-7 text-on-surface-variant">Our vision is to make modern technology easier to understand, explore, build and sustain. We aim to encourage aspiring technology professionals to develop strong technical foundations, think creatively and transform innovative ideas into meaningful solutions. We believe that accessible knowledge, practical experience and continuous learning can help individuals grow confidently in an evolving technology landscape.</p>
            </article>
            <article className="rounded-2xl border border-outline-variant bg-paper p-7">
              <Icon name="flag" className="text-2xl text-secondary" />
              <p className="mt-4 font-mono text-mono-sm text-secondary">OUR MISSION</p>
              <h3 className="mt-2 font-headline text-title-lg">Connecting Technical Knowledge with Real-World Engineering Practice.</h3>
              <p className="mt-3 font-body text-body-md leading-7 text-on-surface-variant">Our mission is to bridge the gap between theoretical knowledge and practical engineering through structured, accessible and project-based technology learning. We focus on developing technical capabilities through hands-on assignments, guided practice, collaborative problem-solving and meaningful projects. By introducing modern technologies and industry-relevant engineering practices, we aim to help learners become more confident, capable and career-ready professionals.</p>
            </article>
            <article className="rounded-2xl border border-outline-variant bg-paper p-7 md:col-span-2">
              <Icon name="architecture" className="text-2xl text-secondary" />
              <p className="mt-4 font-mono text-mono-sm text-secondary">OUR ENGINEERING PHILOSOPHY</p>
              <h3 className="mt-2 font-headline text-title-lg">Building with Clarity. Engineering with Purpose. Improving Continuously.</h3>
              <p className="mt-3 font-body text-body-md leading-7 text-on-surface-variant">At LAVEXA, we believe that good engineering starts with clear requirements, thoughtful planning and a strong understanding of the problem. We value readable, maintainable and scalable systems, well-structured code, reliable testing and responsible technology decisions.</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ['Clarity First', 'Understand requirements and objectives before implementation.'],
                  ['Quality Engineering', 'Write clean, readable, maintainable and reusable code.'],
                  ['Tested Development', 'Validate changes through appropriate testing and verification.'],
                  ['Practical Problem-Solving', 'Choose solutions based on real requirements rather than unnecessary complexity.'],
                  ['Continuous Improvement', 'Learn from feedback, improve existing systems and adopt relevant technologies.'],
                  ['Engineering Transparency', 'Communicate technical decisions, limitations and trade-offs honestly.'],
                ].map(([title, body]) => (
                  <li key={title} className="rounded-xl border border-outline-variant bg-white p-4">
                    <h4 className="font-label text-label-md text-primary">{title}</h4>
                    <p className="mt-2 font-body text-body-sm leading-6 text-on-surface-variant">{body}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="text-balance font-headline text-3xl leading-tight tracking-tight text-on-surface md:col-span-7 lg:text-4xl">We build engineers who ship.</h2>
            <p className="font-body text-lg leading-8 text-on-surface-variant md:col-span-5">Strong engineering starts with understanding: clear requirements, deliberate choices, tested implementation and an honest explanation of the result.</p>
          </div>
          <div className="relative mt-10">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-surface-container" />
            <img src="/images/Software Development.jpeg" onError={(e) => { e.currentTarget.style.display='none' }} alt="Software engineering team collaborating" className="relative aspect-[16/7] w-full rounded-3xl object-cover" />
          </div>
        </Container>
      </section>

      <section id="capabilities" className="scroll-mt-24 bg-paper py-16 md:py-24">
        <Container>
          <div className="max-w-2xl"><SectionMarker>WHAT WE DO</SectionMarker><h2 className="mt-4 font-headline text-3xl tracking-tight lg:text-4xl">Capabilities across the technology lifecycle.</h2></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['code_blocks','Application Engineering','APIs, domain logic, testing'],
              ['web','Web Experiences','React, accessibility, web APIs'],
              ['smart_toy','AI & Machine Learning','Python, data workflows, evaluation'],
              ['cloud_done','Cloud Engineering','AWS, infrastructure, cost'],
              ['deployed_code','DevOps Delivery','CI/CD, containers, release'],
              ['shield_lock','Engineering Quality','Security, review, documentation'],
            ].map(([icon,title,body]) => <article key={title} className="rounded-2xl border border-outline-variant bg-white p-6 transition hover:-translate-y-1"><Icon name={icon} className="text-2xl text-secondary" /><h3 className="mt-5 font-headline text-title-lg">{title}</h3><p className="mt-2 font-body text-body-sm text-on-surface-variant">{body}</p></article>)}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <div><SectionMarker>TECHNOLOGY EXPERTISE</SectionMarker><h2 className="mt-4 font-headline text-3xl tracking-tight">A practical technology stack.</h2></div>
          <div className="divide-y divide-outline-variant border-y border-outline-variant">
            {[['Frontend',['HTML','CSS','JavaScript','React','TypeScript']],['Backend',['Python','FastAPI','Node.js','PostgreSQL']],['Cloud',['AWS','VPC','IAM','S3','RDS']],['AI',['Python','pandas','NumPy','scikit-learn']],['DevOps',['Linux','Git','Docker','Kubernetes','CI/CD']]].map(([name,chips]) => (
              <div key={name} className="grid gap-4 py-5 md:grid-cols-[140px_1fr]"><h3 className="font-headline text-title-md">{name}</h3><div className="flex flex-wrap gap-2">{chips.map(chip => <Tag key={chip}>{chip}</Tag>)}</div></div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <Container>
          <SectionMarker>TRAINING PROGRAMS</SectionMarker><h2 className="mt-4 max-w-2xl font-headline text-3xl tracking-tight lg:text-4xl">Choose a path. Build something complete.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {internshipTracks.slice(0,3).map(track => <article key={track.slug} className="overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-sm transition hover:-translate-y-1"><InternshipTrackImage track={track} className="aspect-[4/3] w-full" /><div className="p-6"><h3 className="font-headline text-title-lg">{track.title}</h3><p className="mt-3 font-body text-body-sm leading-6 text-on-surface-variant">{track.summary}</p><Button to={`/internships/${track.slug}`} variant="secondary" icon="arrow_forward" className="mt-5 px-4 py-2">View Program</Button></div></article>)}
          </div>
        </Container>
      </section>

      <section className="bg-primary py-16 text-white md:py-24">
        <Container>
          <SectionMarker className="text-secondary-container">WHY CHOOSE LAVEXA</SectionMarker><h2 className="mt-4 max-w-2xl font-headline text-3xl tracking-tight text-white lg:text-4xl">Support that turns curiosity into capability.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyCards.map(card => <article key={card.title} className="rounded-2xl border border-white/15 bg-white/[0.06] p-6"><Icon name={card.icon} className="text-2xl text-secondary-container" /><h3 className="mt-5 font-headline text-title-lg text-white">{card.title}</h3><p className="mt-3 font-body text-body-sm leading-6 text-white/70">{card.body}</p></article>)}
          </div>
        </Container>
      </section>

      <section id="tracks" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <div className="flex items-end justify-between gap-6"><div><SectionMarker>INTERNSHIP TRACKS</SectionMarker><h2 className="mt-4 font-headline text-3xl tracking-tight lg:text-4xl">Choose your engineering path.</h2></div><Link className="hidden font-label text-label-lg text-primary md:inline" to="/internships">View all tracks →</Link></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {internshipTracks.map(track => <Link key={track.slug} to={`/internships/${track.slug}`} className="group rounded-2xl border border-outline-variant bg-white p-5 shadow-sm transition hover:-translate-y-1"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container"><InternshipTrackIcon track={track} className="h-7 w-7" /></span><h3 className="mt-5 font-headline text-title-md">{track.title}</h3><p className="mt-2 font-body text-body-sm text-on-surface-variant">Explore track →</p></Link>)}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <Container>
          <SectionMarker>LEARNING METHODOLOGY</SectionMarker><h2 className="mt-4 font-headline text-3xl tracking-tight lg:text-4xl">Learn. Practice. Build. Present.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {learningMethodology.map((stage,index) => <li key={stage.title} className="relative rounded-2xl border border-outline-variant bg-white p-6"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-mono text-mono-sm text-white">0{index+1}</span><h3 className="mt-5 font-headline text-title-lg">{stage.title}</h3><p className="mt-2 font-body text-body-sm leading-6 text-on-surface-variant">{stage.body}</p></li>)}
          </ol>
        </Container>
      </section>

      <section className="py-16">
      </section>
    </>
  )
}
