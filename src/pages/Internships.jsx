import { internshipTracks, learningMethodology, internshipBenefits, internshipProfessionalNote } from '../content/internships'
import { pageMeta } from '../content/site'
import { InternshipApplicationForm } from '../components/internships/InternshipApplicationForm'
import { InternshipTrackIcon } from '../components/internships/InternshipTrackIcon'
import { InternshipTrackImage } from '../components/internships/InternshipTrackImage'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Icon } from '../components/ui/Icon'
import { PageMeta } from '../components/ui/PageMeta'
import { Tag } from '../components/ui/Tag'
import { TypingText } from '../components/ui/TypingText'

const internshipTypingPhrases = ['Learn by Building', 'Work on Real Projects', 'Develop Industry Skills', 'Build Your Career', 'Become Industry Ready']

export function Internships() {
  return (
    <>
      <PageMeta title={pageMeta.internships.title} description={pageMeta.internships.description} />

      <section className="hero-light scroll-mt-24 bg-primary text-white">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-12 lg:py-24">
          <div className="md:col-span-7">
            <span className="inline-flex rounded-full border border-white/20 px-4 py-2 font-mono text-mono-sm text-secondary-container">LAVEXA PROFESSIONAL TRAINING</span>
            <h1 className="heading-reveal mt-7 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight text-white lg:text-5xl">Build Technical Expertise, Solve Real-World Challenges and Engineer the Future of Innovation.</h1>
            <p className="mt-7 max-w-2xl font-body text-lg leading-8 text-white/75">Explore five industry-focused technology tracks designed to help aspiring professionals develop practical skills through structured learning, hands-on assignments, real-world projects and expert guidance. Build your technical knowledge, work on practical engineering challenges and prepare for your professional career with LAVEXA.</p>
            <TypingText
              phrases={internshipTypingPhrases}
              className="mt-5 text-secondary-container"
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button href="#tracks" className="border-white bg-white px-7 py-3.5 text-primary">Explore Tracks</Button><Button href="#apply" variant="secondary" className="border-white/30 bg-white/10 px-7 py-3.5 text-white">Apply Now</Button></div>
          </div>
          <div className="relative md:col-span-5">
            <div className="absolute -left-5 -top-5 h-full w-full rounded-3xl bg-white/5" />
            <div className="relative rounded-3xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur">
              <div className="flex items-center justify-between"><span className="font-mono text-mono-sm text-secondary-container">YOUR LEARNING DASHBOARD</span><span className="rounded-full bg-white px-3 py-1.5 font-mono text-mono-sm text-primary">Week 4 of 12</span></div>
              <div className="mt-5 space-y-3">{internshipTracks.map((track,index)=><div key={track.slug} className="grid grid-cols-[44px_1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10"><InternshipTrackIcon track={track} className="h-6 w-6 text-secondary-container" /></span><div><p className="font-label text-label-md text-white">{track.title}</p><div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="h-1.5 rounded-full bg-secondary-container" style={{width:`${35+index*12}%`}} /></div></div><span className="font-mono text-mono-sm text-white/60">{35+index*12}%</span></div>)}</div>
            </div>
            <div className="absolute -bottom-8 -right-3 hidden w-[55%] overflow-hidden rounded-2xl border-4 border-primary sm:block"><InternshipTrackImage track={internshipTracks[0]} className="aspect-[4/3] w-full" /></div>
          </div>
        </Container>
      </section>

      <section className="scroll-mt-24 bg-white py-16 md:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="font-mono text-mono-sm text-secondary">LEARNING AND CAREER READINESS</p>
            <h2 className="mt-4 font-headline text-3xl tracking-tight lg:text-4xl">Your Growth Beyond Technical Learning</h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {internshipBenefits.map((benefit, index) => (
              <article key={benefit.title} className="rounded-2xl border border-outline-variant bg-paper p-6">
                <span className="font-mono text-mono-sm text-secondary">0{index + 1}</span>
                <h3 className="mt-3 font-headline text-title-lg">{benefit.title}</h3>
                <p className="mt-3 font-body text-body-sm leading-6 text-on-surface-variant">{benefit.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-2xl border border-outline-variant bg-surface-container-low p-5 font-body text-body-md leading-7 text-on-surface-variant">
            {internshipProfessionalNote}
          </p>
        </Container>
      </section>

      <section className="scroll-mt-24 py-16 md:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-surface-container" />
            <InternshipTrackImage track={internshipTracks[1]} className="relative aspect-[4/3] w-full rounded-3xl" />
            <div className="absolute bottom-5 left-5 rounded-2xl border border-outline-variant bg-white px-4 py-3 shadow-lg"><b className="block text-title-md text-primary">Project-led learning</b><span className="font-mono text-mono-sm text-secondary">Beginner to Advanced</span></div>
          </div>
          <div className="md:col-span-6">
            <p className="font-mono text-mono-sm text-secondary">A PRACTICAL APPROACH</p>
            <h2 className="mt-4 font-headline text-3xl leading-tight tracking-tight lg:text-4xl">We focus on skills, not just degrees.</h2>
            <div className="mt-6 space-y-4">{['Structured learning with clear weekly outcomes','Hands-on assignments and project reviews','Career guidance for technical interviews'].map(item => <div key={item} className="flex items-start gap-3"><Icon name="check_circle" className="mt-0.5 text-xl text-secondary" /><p className="font-body text-body-md text-on-surface-variant">{item}</p></div>)}</div>
            <Button to="/internships#apply" className="mt-8 px-7 py-3.5">Apply Now</Button>
          </div>
        </Container>
      </section>

      <section id="tracks" className="scroll-mt-24 border-y border-outline-variant bg-paper py-16 md:py-24">
        <Container>
          <div className="max-w-2xl"><p className="font-mono text-mono-sm text-secondary">FIVE FOCUSED TRACKS</p><h2 className="mt-4 font-headline text-3xl tracking-tight lg:text-4xl">Choose a discipline and grow through one major project.</h2></div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {internshipTracks.map(track => <a key={track.slug} href={`#${track.slug}`} className="motion-card rounded-2xl border border-outline-variant bg-white p-5"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container"><InternshipTrackIcon track={track} className="h-7 w-7" /></span><p className="mt-4 font-headline text-title-md">{track.title}</p></a>)}
          </div>
        </Container>
      </section>

      <div className="bg-white">
        {internshipTracks.map((track,index) => {
          const reversed = index % 2 === 1
          return (
            <section key={track.slug} id={track.slug} className={`scroll-mt-24 py-16 md:py-24 ${index % 2 ? 'bg-paper' : 'bg-white'}`}>
              <Container className="grid items-center gap-10 md:grid-cols-12">
                <div className={`relative md:col-span-6 ${reversed ? 'md:order-2' : ''}`}>
                  <div className={`absolute ${reversed ? '-right-4' : '-left-4'} -top-4 h-full w-full rounded-3xl bg-surface-container`} />
                  {track.icon === 'web' ? (
                    <div className="relative rounded-3xl border border-outline-variant bg-white p-4 shadow-sm"><div className="flex gap-2"><span className="h-2.5 w-2.5 rounded-full bg-secondary-container" /><span className="h-2.5 w-2.5 rounded-full bg-secondary-container" /><span className="h-2.5 w-2.5 rounded-full bg-secondary-container" /></div><div className="mt-4 grid grid-cols-[70px_1fr] gap-3"><div className="min-h-64 rounded-xl bg-surface-container" /><div className="space-y-3"><div className="h-24 rounded-xl bg-surface-container" /><div className="grid grid-cols-2 gap-3"><div className="h-28 rounded-xl bg-paper" /><div className="h-28 rounded-xl bg-paper" /></div></div></div></div>
                  ) : (
                    <InternshipTrackImage track={track} className="relative aspect-[4/3] w-full rounded-3xl" />
                  )}
                  {track.icon === 'software' ? <div className="absolute bottom-5 right-5 rounded-2xl border border-outline-variant bg-white p-4 shadow-lg"><p className="font-mono text-mono-sm text-secondary">BUILD / TEST / REVIEW</p></div> : null}
                  {track.icon === 'devops' ? <div className="absolute bottom-5 left-5 rounded-2xl border border-outline-variant bg-white px-4 py-3 shadow-lg"><p className="font-mono text-mono-sm text-primary">CI / CD / MONITOR</p></div> : null}
                </div>
                <div className={`md:col-span-6 ${reversed ? 'md:order-1' : ''}`}>
                  <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-xl border border-outline-variant bg-white"><InternshipTrackIcon track={track} className="h-7 w-7" /></span><p className="font-mono text-mono-sm text-secondary">TRACK 0{index+1} / 05</p></div>
                  <h2 className="mt-5 font-headline text-3xl tracking-tight lg:text-4xl">{track.title}</h2>
                  <p className="mt-4 font-body text-lg leading-8 text-on-surface-variant">{track.introduction}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">{track.objectives.slice(0,4).map(objective => <li key={objective} className="flex gap-2 font-body text-body-sm text-on-surface-variant"><Icon name="check" className="mt-0.5 shrink-0 text-secondary" /><span>{objective}</span></li>)}</ul>
                  <div className="mt-6 flex flex-wrap gap-2">{track.technologies.map(tech => <Tag key={tech.name}>{tech.name}</Tag>)}</div>
                  <div className="mt-7 rounded-2xl border border-outline-variant bg-paper p-5">
                    <p className="font-mono text-mono-sm text-secondary">MAJOR PROJECT</p><h3 className="mt-2 font-headline text-title-lg">{track.project.title}</h3>
                    <div className="mt-4 grid gap-2 sm:grid-cols-3">{track.project.stages.map((stage,stageIndex)=><div key={stage.level} className="rounded-xl border border-outline-variant bg-white p-3"><span className="font-mono text-mono-sm text-secondary">0{stageIndex+1}</span><p className="mt-1 font-label text-label-md">{stage.level}</p></div>)}</div>
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Button to={`/internships/${track.slug}`} className="px-5 py-3">View Full Syllabus</Button><Button to="/internships#apply" variant="secondary" className="px-5 py-3">Apply Now</Button></div>
                </div>
              </Container>
            </section>
          )
        })}
      </div>

      <section className="bg-paper py-16 md:py-24">
        <Container>
          <div className="max-w-2xl"><p className="font-mono text-mono-sm text-secondary">LEARNING METHODOLOGY</p><h2 className="mt-4 font-headline text-3xl tracking-tight lg:text-4xl">A clear path through each track.</h2></div>
          <ol className="mt-9 grid gap-4 md:grid-cols-4">{learningMethodology.map((stage,index)=><li key={stage.title} className="rounded-2xl border border-outline-variant bg-white p-6"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-mono text-mono-sm text-white">0{index+1}</span><h3 className="mt-5 font-headline text-title-lg">{stage.title}</h3><p className="mt-2 font-body text-body-sm leading-6 text-on-surface-variant">{stage.body}</p></li>)}</ol>
        </Container>
      </section>

      <InternshipApplicationForm />
    </>
  )
}
