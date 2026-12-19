import { Link, useParams } from 'react-router-dom'
import { ContentCard } from '../components/insights/ContentCard'
import { NotFound } from './NotFound'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { getPublishedBlogPost, publishedBlogPosts } from '../content/blog'

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? ''
    : new Intl.DateTimeFormat('en', { dateStyle: 'long' }).format(date)
}

export function BlogPost() {
  const { slug } = useParams()
  const post = getPublishedBlogPost(slug)
  if (!post) return <NotFound />
  const relatedPosts = (post.relatedSlugs || [])
    .map((relatedSlug) => publishedBlogPosts.find((item) => item.slug === relatedSlug))
    .filter(Boolean)
  const articleMetadata = [
    formatDate(post.publishedAt),
    post.readingTime,
    post.author,
  ].filter(Boolean)
  const siteUrl = import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '')
  const articleUrl = siteUrl
    ? new URL(window.location.pathname, `${siteUrl}/`).href
    : undefined
  const articleImage =
    siteUrl && post.heroImage ? new URL(post.heroImage, `${siteUrl}/`).href : undefined
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description || post.excerpt,
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(articleUrl ? { mainEntityOfPage: articleUrl } : {}),
    ...(articleImage ? { image: articleImage } : {}),
    ...(post.author ? { author: { '@type': 'Person', name: post.author } } : {}),
    publisher: { '@type': 'Organization', name: 'LAVEXA' },
  }

  return (
    <>
      <PageMeta
        title={`${post.title} — LAVEXA`}
        description={post.description || post.excerpt}
        type="article"
        jsonLd={jsonLd}
      />
      <article>
        <header data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
          <Container className="flex flex-col gap-5 py-14 md:py-20">
            <Link className="motion-link w-fit font-label text-label-md text-secondary underline-offset-4 hover:underline" to="/blog">
              ← All insights
            </Link>
            <SectionMarker>{post.category || 'Engineering insight'}</SectionMarker>
            <h1 className="max-w-4xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
              {post.title}
            </h1>
            <p className="max-w-3xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
              {post.introduction || post.excerpt}
            </p>
            {articleMetadata.length ? (
              <p className="font-mono text-mono-sm text-on-surface-variant">
                {articleMetadata.join(' · ')}
              </p>
            ) : null}
          </Container>
        </header>
        {post.heroImage ? (
          <div className="bg-paper">
            <Container className="py-8 md:py-12">
              <img
                className="h-auto max-h-[34rem] w-full rounded-xl border border-outline-variant object-cover"
                src={post.heroImage}
                alt={post.heroImageAlt || ''}
                width="1200"
                height="640"
              />
            </Container>
          </div>
        ) : null}
        <div className="bg-paper">
          <Container className="grid gap-10 py-12 md:grid-cols-12 md:py-16">
            <div className="flex flex-col gap-8 md:col-span-8 md:col-start-3">
              {post.sections?.map((section) => (
                <section key={section.heading}>
                  <h2 className="mb-3 font-headline text-headline-sm text-charcoal">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mb-4 text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list?.length ? (
                    <ul className="list-disc space-y-2 pl-6 font-body text-body-md leading-relaxed text-on-surface-variant">
                      {section.list.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  ) : null}
                </section>
              ))}
              {post.examples?.length ? (
                <section aria-labelledby="practical-examples">
                  <h2 id="practical-examples" className="mb-5 font-headline text-headline-sm text-charcoal">
                    Practical Examples
                  </h2>
                  <div className="flex flex-col gap-5">
                    {post.examples.map((example) => (
                      <article
                        key={example.title}
                        className="rounded-xl border border-outline-variant bg-white p-5 md:p-6"
                      >
                        <h3 className="font-headline text-title-lg text-charcoal">{example.title}</h3>
                        <p className="mt-2 font-body text-body-md leading-relaxed text-on-surface-variant">
                          {example.scenario}
                        </p>
                        {example.steps?.length ? (
                          <ol className="mt-4 list-decimal space-y-2 pl-6 font-body text-body-md leading-relaxed text-on-surface-variant">
                            {example.steps.map((step) => <li key={step}>{step}</li>)}
                          </ol>
                        ) : null}
                        {example.code ? (
                          <pre className="mt-4 overflow-x-auto rounded-lg bg-primary p-4 text-left font-mono text-mono-sm leading-relaxed text-on-primary">
                            <code>{example.code}</code>
                          </pre>
                        ) : null}
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}
              {post.keyTakeaways?.length ? (
                <section className="rounded-xl border border-outline-variant bg-surface-container-low p-5 md:p-6">
                  <h2 className="mb-4 font-headline text-headline-sm text-charcoal">
                    Key Takeaways
                  </h2>
                  <ul className="list-disc space-y-2 pl-6 font-body text-body-md leading-relaxed text-on-surface-variant">
                    {post.keyTakeaways.map((takeaway) => <li key={takeaway}>{takeaway}</li>)}
                  </ul>
                </section>
              ) : null}
              {post.resources?.length ? (
                <section>
                  <h2 className="mb-3 font-headline text-headline-sm text-charcoal">
                    Further Learning
                  </h2>
                  <ul className="list-disc space-y-2 pl-6 font-body text-body-md text-on-surface-variant">
                    {post.resources.map((resource) => (
                      <li key={resource.url}>
                        <a
                          className="motion-link text-secondary underline-offset-4 hover:underline"
                          href={resource.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {resource.title}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
              {relatedPosts.length ? (
                <section aria-labelledby="related-articles" className="border-t border-outline-variant pt-8">
                  <h2 id="related-articles" className="mb-5 font-headline text-headline-sm text-charcoal">
                    Related Articles
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {relatedPosts.map((relatedPost) => (
                      <ContentCard
                        key={relatedPost.slug}
                        item={relatedPost}
                        to={`/blog/${relatedPost.slug}`}
                        meta={relatedPost.readingTime}
                      />
                    ))}
                  </div>
                </section>
              ) : null}
              <Link className="motion-link w-fit font-label text-label-lg text-secondary underline-offset-4 hover:underline" to="/blog">
                Back to insights
              </Link>
              {articleUrl ? (
                <div className="flex flex-wrap gap-4 border-t border-outline-variant pt-5">
                  <a
                    className="motion-link font-label text-label-md text-secondary underline-offset-4 hover:underline"
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Share on LinkedIn
                  </a>
                  <a
                    className="motion-link font-label text-label-md text-secondary underline-offset-4 hover:underline"
                    href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(articleUrl)}`}
                  >
                    Share by email
                  </a>
                </div>
              ) : null}
            </div>
          </Container>
        </div>
      </article>
    </>
  )
}
