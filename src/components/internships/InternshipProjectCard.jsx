import { Tag } from '../ui/Tag'

export function InternshipProjectCard({ track, headingLevel = 2 }) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  const Subheading = headingLevel === 3 ? 'h4' : 'h3'
  const StageHeading = headingLevel === 3 ? 'h5' : 'h4'

  return (
    <section
      aria-labelledby={`${track.slug}-project-heading`}
      className="rounded-2xl border border-secondary/20 bg-gradient-to-br from-white to-surface-container p-5 sm:p-6"
    >
      <p className="font-mono text-mono-sm uppercase tracking-[0.12em] text-secondary">
        One project · three progressive stages
      </p>
      <Heading
        id={`${track.slug}-project-heading`}
        className="mt-2 text-pretty font-headline text-headline-sm text-on-surface"
      >
        {track.project.title}
      </Heading>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div>
          <Subheading className="font-label text-label-lg text-primary">Project overview</Subheading>
          <p className="mt-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
            {track.project.overview}
          </p>
        </div>
        <div>
          <Subheading className="font-label text-label-lg text-primary">Project objective</Subheading>
          <p className="mt-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
            {track.project.objective}
          </p>
        </div>
      </div>

      <section className="mt-5">
        <Subheading className="font-label text-label-lg text-primary">
          Technologies and tools
        </Subheading>
        <ul className="mt-3 flex flex-wrap gap-2">
          {track.technologies.map((technology) => (
            <li key={technology.name}>
              <Tag className="border border-outline-variant bg-white">{technology.name}</Tag>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <Subheading className="font-label text-label-lg text-primary">
          Project stages
        </Subheading>
        <ol className="mt-3 grid gap-3 lg:grid-cols-3">
          {track.project.stages.map((stage, index) => (
            <li
              key={stage.level}
              className="rounded-xl border border-outline-variant bg-white p-4"
            >
              <span className="font-mono text-mono-sm text-secondary">
                STAGE 0{index + 1}
              </span>
              <StageHeading className="mt-2 font-headline text-title-lg text-on-surface">
                {stage.level}
              </StageHeading>
              <p className="mt-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
                {stage.description}
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 font-body text-body-sm leading-relaxed text-on-surface-variant">
                {stage.deliverables.map((deliverable) => (
                  <li key={deliverable}>{deliverable}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-6 grid gap-5 border-t border-outline-variant pt-5 md:grid-cols-2">
        <div>
          <Subheading className="font-label text-label-lg text-primary">
            Expected learning outcomes
          </Subheading>
          <ul className="mt-3 list-disc space-y-2 pl-5 font-body text-body-sm leading-relaxed text-on-surface-variant">
            {track.learningOutcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
        <div>
          <Subheading className="font-label text-label-lg text-primary">
            Industry relevance
          </Subheading>
          <p className="mt-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
            {track.project.industryRelevance}
          </p>
        </div>
      </div>

      <p className="mt-5 rounded-lg border border-outline-variant bg-white/75 p-3 font-body text-body-sm leading-relaxed text-on-surface-variant">
        Illustrative learning project only; it does not represent a LAVEXA client engagement or deployment.
      </p>

      {track.project.note ? (
        <p className="mt-3 rounded-lg border border-outline-variant bg-white/75 p-3 font-body text-body-sm leading-relaxed text-on-surface-variant">
          {track.project.note}
        </p>
      ) : null}
    </section>
  )
}
