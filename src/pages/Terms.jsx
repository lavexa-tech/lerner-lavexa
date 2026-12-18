import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { pageMeta } from '../content/site'

const sections = [
  {
    title: 'Website information',
    body: 'The website describes LAVEXA services and engineering approaches for general information. Service availability, scope, fees, delivery dates, and other engagement terms are agreed separately in writing.',
  },
  {
    title: 'Project enquiries',
    body: 'Submitting a project enquiry is a request to begin a conversation. It does not by itself create a client relationship, reserve capacity, or establish an agreement for services.',
  },
  {
    title: 'Website content',
    body: 'Website information may be revised as services and capabilities change. If a detail is important to a proposed engagement, confirm it directly before relying on it.',
  },
  {
    title: 'Details to confirm',
    body: 'The legal operating entity, governing jurisdiction, and final engagement terms have not been supplied for this project. They must be confirmed before this draft is treated as final terms.',
  },
]

export function Terms() {
  return (
    <>
      <PageMeta
        title={pageMeta.terms.title}
        description={pageMeta.terms.description}
      />
      <section className="border-b border-white/10 bg-ink text-white">
        <Container className="flex flex-col gap-5 py-14 md:py-20">
          <SectionMarker className="text-amber-light">// Terms</SectionMarker>
          <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-white md:text-display-md">
            Website Terms
          </h1>
          <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-white/70">
            A concise overview of the website and project enquiry process. This draft does not
            replace a written agreement for services.
          </p>
        </Container>
      </section>
      <section className="bg-paper">
        <Container className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12 md:py-16">
          <aside className="md:col-span-4">
            <p className="rounded border border-amber/40 bg-amber/5 p-5 font-body text-body-sm leading-relaxed text-charcoal">
              <strong className="mb-1 block font-label text-label-lg">Draft for review</strong>
              Confirm the legal operating entity, governing jurisdiction, and final terms before
              publication.
            </p>
          </aside>
          <div className="flex flex-col gap-8 md:col-span-8">
            {sections.map((section) => (
              <article key={section.title} className="border-b border-outline-variant pb-6">
                <h2 className="mb-3 font-headline text-headline-sm text-charcoal">
                  {section.title}
                </h2>
                <p className="max-w-3xl text-pretty font-body text-body-md leading-relaxed text-on-surface-variant">
                  {section.body}
                </p>
              </article>
            ))}
            <Link
              to="/start-a-project"
              className="w-fit font-label text-label-lg text-forest underline-offset-4 hover:underline"
            >
              Return to the project enquiry
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
