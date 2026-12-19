import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { pageMeta } from '../content/site'

const sections = [
  {
    title: 'Information you submit',
    body: 'The project enquiry form asks for your name, business email, company name, selected engineering tracks, and project description. Project budget is optional. Please do not include passwords, access tokens, or sensitive personal information.',
  },
  {
    title: 'How enquiry information is used',
    body: 'Information submitted through the form is intended to help LAVEXA review and respond to your project enquiry. The form only reports success after its configured submission endpoint accepts the request.',
  },
  {
    title: 'Form provider and retention',
    body: 'The submission provider and its data-retention terms depend on the endpoint configured for a deployment. Those details have not been specified in this project and must be confirmed before enabling live submissions.',
  },
  {
    title: 'Internship applications',
    body: 'Online internship applications are currently unavailable. If an application service is introduced, this notice must be updated to explain the information collected, service provider, and applicable retention practices before submissions are enabled.',
  },
  {
    title: 'Contact',
    body: 'For questions about an enquiry, contact hello@lavexa.dev.',
  },
]

export function PrivacyPolicy() {
  return (
    <>
      <PageMeta
        title={pageMeta.privacy.title}
        description={pageMeta.privacy.description}
      />
      <section data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-5 py-14 md:py-20">
          <SectionMarker>// Privacy</SectionMarker>
          <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            Privacy Notice
          </h1>
          <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
            This notice describes the information requested by the project enquiry form and the
            deployment-specific details that must be confirmed before enabling live submissions.
          </p>
        </Container>
      </section>
      <section data-reveal="section" className="bg-paper">
        <Container className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12 md:py-16">
          <aside className="md:col-span-4">
            <p data-reveal="card" className="motion-card rounded-lg border border-outline-variant bg-surface-container p-5 font-body text-body-sm leading-relaxed text-charcoal">
              <strong className="block font-label text-label-lg">Deployment-specific details required</strong>
              Confirm the form provider, its privacy terms, data location, and retention period
              before enabling online submissions.
            </p>
          </aside>
          <div className="flex flex-col gap-8 md:col-span-8">
            {sections.map((section, index) => (
              <article
                key={section.title}
                data-reveal="card"
                style={{ '--reveal-index': index }}
                className="border-b border-outline-variant pb-6"
              >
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
              className="motion-link w-fit font-label text-label-lg text-secondary underline-offset-4 hover:underline"
            >
              Return to the project enquiry
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
