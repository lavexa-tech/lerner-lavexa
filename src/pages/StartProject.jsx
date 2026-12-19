import { ContactChannels } from '../components/contact/ContactChannels'
import { ProjectIntakeForm } from '../components/contact/ProjectIntakeForm'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { pageMeta } from '../content/site'

export function StartProject() {
  return (
    <>
      <PageMeta
        title={pageMeta.startProject.title}
        description={pageMeta.startProject.description}
      />
      <section data-reveal="section" className="bg-paper">
        <Container className="grid grid-cols-1 items-stretch gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-16">
          <div className="md:col-span-5">
            <ContactChannels />
          </div>
          <div className="md:col-span-7">
            <ProjectIntakeForm />
          </div>
        </Container>
      </section>
    </>
  )
}
