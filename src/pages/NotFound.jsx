import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { pageMeta } from '../content/site'

export function NotFound() {
  return (
    <>
      <PageMeta
        title={pageMeta.notFound.title}
        description={pageMeta.notFound.description}
        noIndex
      />
      <section data-reveal="section" className="flex min-h-[65svh] items-center bg-surface-container-low text-on-surface">
        <Container className="flex flex-col items-start gap-6 py-16 md:py-24">
          <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-secondary">
            Error 404
          </span>
          <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            This page isn&apos;t in the system.
          </h1>
          <p className="max-w-xl font-body text-body-lg leading-relaxed text-on-surface-variant">
            The address may have changed or the page may no longer be available.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/" className="w-full sm:w-auto">
              Back to Home
            </Button>
            <Button to="/internships" variant="secondary" className="w-full sm:w-auto">
              Internship Program
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
