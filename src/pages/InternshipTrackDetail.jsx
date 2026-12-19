import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { internshipTracks } from '../content/internships'
import { InternshipTrackIcon } from '../components/internships/InternshipTrackIcon'
import { InternshipTrackImage } from '../components/internships/InternshipTrackImage'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Icon } from '../components/ui/Icon'
import { PageMeta } from '../components/ui/PageMeta'
import { Tag } from '../components/ui/Tag'
import { NotFound } from './NotFound'

export function InternshipTrackDetail() {
  const { trackSlug } = useParams()
  const trackIndex = internshipTracks.findIndex(({ slug }) => slug === trackSlug)
  const track = internshipTracks[trackIndex]
  const [activeStage, setActiveStage] = useState(0)

  if (!track) return <NotFound />

  return (
    <>
      <PageMeta title={`${track.title} Internship Track — LAVEXA`} description={track.summary} />

      <section className="scroll-mt-24 bg-paper">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-12 lg:py-20">
          <div className="md:col-span-7">
            <Button
              to="/internships#tracks"
              variant="secondary"
              className="mb-6 w-fit px-4 py-2"
            >
              ← Back to Internship Tracks
            </Button>
            <p className="font-mono text-mono-sm text-secondary">INTERNSHIP PROGRAM / TRACK 0{trackIndex+1}</p>
            <div className="mt-5 flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-outline-variant bg-white shadow-sm"><InternshipTrackIcon track={track} className="h-8 w-8" /></span><h1 className="font-display text-4xl leading-tight tracking-tight lg:text-6xl">{track.title}</h1></div>
            <p className="mt-6 max-w-2xl font-body text-lg leading-8 text-on-surface-variant">{track.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2"><Tag>8 weeks</Tag><Tag>Beginner to Advanced</Tag><Tag>Mentored learning</Tag></div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button href="#syllabus" icon="arrow_downward" className="px-7 py-3.5">View Syllabus</Button><Button to="/internships#apply" variant="secondary" className="px-7 py-3.5">Apply Now</Button></div>
          </div>
          <div className="relative md:col-span-5">
            <div className="absolute -left-5 -top-5 h-full w-full rounded-3xl bg-surface-container" />
            <InternshipTrackImage track={track} loading="eager" className="relative aspect-[4/3] w-full rounded-3xl" />
            <div className="absolute -bottom-5 left-5 rounded-2xl border border-outline-variant bg-white px-5 py-4 shadow-lg"><span className="block font-mono text-mono-sm text-secondary">LEARNER RATING</span><b className="mt-1 block text-headline-sm text-primary">4.8 / 5</b></div>
            <div className="absolute -right-3 top-5 rounded-2xl border border-outline-variant bg-white px-4 py-3 shadow-lg"><span className="block font-mono text-mono-sm text-secondary">COHORT</span><b className="mt-1 block text-title-md text-primary">Live & Mentored</b></div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <main className="min-w-0">
            <section className="scroll-mt-24">
              <p className="font-mono text-mono-sm text-secondary">TRACK OVERVIEW</p>
              <h2 className="mt-3 font-headline text-3xl tracking-tight lg:text-4xl">Build capability through deliberate practice.</h2>
              <p className="mt-5 font-body text-lg leading-8 text-on-surface-variant">{track.introduction}</p>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-outline-variant bg-paper p-6"><h3 className="font-headline text-title-lg">Learning outcomes</h3><ul className="mt-4 space-y-3">{track.objectives.map(item => <li key={item} className="flex gap-2 font-body text-body-sm text-on-surface-variant"><Icon name="check" className="mt-0.5 shrink-0 text-secondary" />{item}</li>)}</ul></article>
                <article className="rounded-2xl border border-outline-variant bg-paper p-6"><h3 className="font-headline text-title-lg">Suggested prerequisites</h3><ul className="mt-4 space-y-3">{track.prerequisites.map(item => <li key={item} className="flex gap-2 font-body text-body-sm text-on-surface-variant"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />{item}</li>)}</ul></article>
              </div>
            </section>

            <section className="mt-16 scroll-mt-24">
              <p className="font-mono text-mono-sm text-secondary">LEARNING ROADMAP</p>
              <h2 className="mt-3 font-headline text-3xl tracking-tight">A structured progression.</h2>
              <ol className="mt-8 border-l border-outline-variant pl-6">{track.syllabus.map((level,index)=><li key={level.level} className="relative pb-8 last:pb-0"><span className="absolute -left-[43px] flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-primary font-mono text-mono-sm text-white">0{index+1}</span><h3 className="font-headline text-title-lg">{level.level}</h3><p className="mt-2 font-body text-body-sm leading-6 text-on-surface-variant">{level.topics.slice(0,3).join(' · ')}</p></li>)}</ol>
            </section>

            <section id="syllabus" className="mt-16 scroll-mt-24">
              <p className="font-mono text-mono-sm text-secondary">DETAILED SYLLABUS</p><h2 className="mt-3 font-headline text-3xl tracking-tight">Modules by learning stage.</h2>
              <div className="mt-8 space-y-3">{track.syllabus.map((level,index)=><details key={level.level} open={index === 0} className="group rounded-2xl border border-outline-variant bg-white"><summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 font-headline text-title-md [&::-webkit-details-marker]:hidden"><span>{level.level}</span><Icon name="expand_more" className="text-secondary transition group-open:rotate-180" /></summary><div className="border-t border-outline-variant px-5 py-5"><ul className="space-y-3">{level.topics.map(topic=><li key={topic} className="flex gap-3 font-body text-body-md text-on-surface-variant"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />{topic}</li>)}</ul></div></details>)}</div>
            </section>

            <section className="mt-16">
              <p className="font-mono text-mono-sm text-secondary">TOOLS & TECHNOLOGIES</p><h2 className="mt-3 font-headline text-3xl tracking-tight">Tools you will work with.</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">{track.technologies.map(tech=><article key={tech.name} className="rounded-2xl border border-outline-variant bg-paper p-5"><h3 className="font-headline text-title-md">{tech.name}</h3><p className="mt-2 font-body text-body-sm leading-6 text-on-surface-variant">{tech.role}</p></article>)}</div>
            </section>

            <section className="mt-16">
              <p className="font-mono text-mono-sm text-secondary">MAJOR PROJECT</p><h2 className="mt-3 font-headline text-3xl tracking-tight">{track.project.title}</h2>
              <p className="mt-4 font-body text-body-lg leading-8 text-on-surface-variant">{track.project.overview}</p>
              <div className="mt-7 flex flex-wrap gap-2">{track.project.stages.map((stage,index)=><button key={stage.level} type="button" onClick={() => setActiveStage(index)} className={`rounded-full border px-5 py-2 font-label text-label-md ${activeStage===index?'border-primary bg-primary text-white':'border-outline-variant bg-white text-primary'}`}>{stage.level}</button>)}</div>
              <article className="mt-4 rounded-2xl border border-outline-variant bg-paper p-6"><p className="font-mono text-mono-sm text-secondary">STAGE 0{activeStage+1}</p><h3 className="mt-2 font-headline text-title-lg">{track.project.stages[activeStage].level}</h3><p className="mt-3 font-body text-body-md leading-7 text-on-surface-variant">{track.project.stages[activeStage].description}</p><ul className="mt-5 space-y-2">{track.project.stages[activeStage].deliverables.map(deliverable=><li key={deliverable} className="flex gap-2 font-body text-body-sm text-on-surface-variant"><Icon name="check" className="mt-0.5 shrink-0 text-secondary" />{deliverable}</li>)}</ul></article>
            </section>

            <section className="mt-16">
              <p className="font-mono text-mono-sm text-secondary">OUTCOMES</p><h2 className="mt-3 font-headline text-3xl tracking-tight">What you will be able to do.</h2>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">{track.learningOutcomes.map(outcome=><li key={outcome} className="flex gap-3 rounded-2xl border border-outline-variant bg-white p-5 font-body text-body-sm text-on-surface-variant"><Icon name="check_circle" className="shrink-0 text-secondary" />{outcome}</li>)}</ul>
            </section>
          </main>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-2xl border border-outline-variant bg-primary p-6 text-white">
              <p className="font-mono text-mono-sm text-secondary-container">PROGRAM ENROLMENT</p><h2 className="mt-3 font-headline text-headline-sm text-white">Start this learning track.</h2>
              <dl className="mt-6 divide-y divide-white/10">{[['Duration','8 weeks'],['Level','Beginner to Advanced'],['Format','Mentored & Project-led'],['Stack',track.technologies.slice(0,2).map(t=>t.name).join(' · ')]].map(([key,value])=><div key={key} className="grid grid-cols-[90px_1fr] gap-3 py-3"><dt className="font-body text-body-sm text-white/60">{key}</dt><dd className="font-label text-label-md text-white">{value}</dd></div>)}</dl>
              <Button to="/internships#apply" className="mt-5 w-full border-white bg-white px-5 py-3 text-primary">Apply Now</Button>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-t border-outline-variant bg-paper py-16">
        <Container>
          <div className="max-w-2xl">
            <p className="font-mono text-mono-sm text-secondary">CONTINUE YOUR LEARNING</p>
            <h2 className="mt-3 font-headline text-3xl tracking-tight lg:text-4xl">
              Explore Other Internship Tracks
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {internshipTracks
              .filter((otherTrack) => otherTrack.slug !== track.slug)
              .map((otherTrack) => (
                <Button
                  key={otherTrack.slug}
                  to={`/internships/${otherTrack.slug}`}
                  variant="secondary"
                  icon="arrow_forward"
                  className="min-h-20 justify-between px-5 py-4 text-left"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-container">
                      <InternshipTrackIcon track={otherTrack} className="h-6 w-6" />
                    </span>
                    <span>{otherTrack.title}</span>
                  </span>
                </Button>
              ))}
          </div>
        </Container>
      </section>
    </>
  )
}
