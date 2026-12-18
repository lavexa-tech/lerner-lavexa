export function InternshipTrackApplications({ track, headingLevel = 2 }) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  const ItemHeading = headingLevel === 3 ? 'h4' : 'h3'

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section>
        <Heading className="text-pretty font-headline text-headline-sm text-on-surface">
          Where Is This Technology Used in the Real World?
        </Heading>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {track.industryApplications.map(({ industry, description }) => (
            <li
              key={industry}
              className="rounded-xl border border-outline-variant bg-white p-4"
            >
              <ItemHeading className="font-label text-label-md text-primary">
                {industry}
              </ItemHeading>
              <p className="mt-2 font-body text-body-sm leading-relaxed text-on-surface-variant">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Heading className="text-pretty font-headline text-headline-sm text-on-surface">
          What Will You Actually Learn to Do?
        </Heading>
        <ul className="mt-4 space-y-3">
          {track.whatYouWillLearn.map((skill) => (
            <li
              key={skill}
              className="flex gap-3 rounded-xl border border-outline-variant bg-white p-4 font-body text-body-sm leading-relaxed text-on-surface-variant"
            >
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
