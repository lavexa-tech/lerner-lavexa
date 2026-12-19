import { useMemo, useState } from 'react'
import { ContentCard } from '../components/insights/ContentCard'
import { ProjectCta } from '../components/sections/ProjectCta'
import { Container } from '../components/ui/Container'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionMarker } from '../components/ui/SectionMarker'
import { publishedBlogPosts } from '../content/blog'
import { pageMeta } from '../content/site'

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? ''
    : new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(date)
}

export function Blog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = useMemo(
    () => ['All', ...new Set(publishedBlogPosts.map((post) => post.category).filter(Boolean))],
    [],
  )
  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return publishedBlogPosts.filter((post) => {
      const matchesCategory = category === 'All' || post.category === category
      const matchesQuery =
        !normalizedQuery ||
        [
          post.title,
          post.excerpt,
          post.category,
          ...(post.tags || []),
          post.introduction,
          ...(post.sections || []).flatMap((section) => [
            section.heading,
            ...(section.paragraphs || []),
            ...(section.list || []),
          ]),
          ...(post.examples || []).flatMap((example) => [
            example.title,
            example.scenario,
            ...(example.steps || []),
          ]),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <>
      <PageMeta
        title={pageMeta.blog.title}
        description={pageMeta.blog.description}
        noIndex={!publishedBlogPosts.length}
      />
      <section data-reveal="section" className="border-b border-outline-variant bg-surface-container-low">
        <Container className="flex flex-col gap-5 py-14 md:py-20">
          <SectionMarker>// Insights</SectionMarker>
          <h1 className="max-w-3xl text-balance font-display text-display-md-mobile text-on-surface md:text-display-md">
            Engineering Insights
          </h1>
          <p className="max-w-2xl text-pretty font-body text-body-lg leading-relaxed text-on-surface-variant">
            Ideas, technical perspectives, and lessons from product engineering.
          </p>
        </Container>
      </section>

      <section data-reveal="section" className="bg-paper">
        <Container className="flex flex-col gap-8 py-12 md:py-16">
          {publishedBlogPosts.length ? (
            <>
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
                <div className="flex flex-col gap-2">
                  <label className="font-label text-label-md text-charcoal" htmlFor="insights-search">
                    Search insights
                  </label>
                  <input
                    className="w-full rounded-md border border-outline-variant bg-white px-4 py-3 font-body text-body-md text-charcoal placeholder:text-on-surface-variant/70 focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary md:max-w-xl"
                    id="insights-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search published articles"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label text-label-md text-charcoal" htmlFor="insights-category">
                    Category
                  </label>
                  <select
                    className="min-h-12 rounded-md border border-outline-variant bg-white px-4 font-body text-body-md text-charcoal focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                    id="insights-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                  >
                    {categories.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant" aria-live="polite">
                {filteredPosts.length} published {filteredPosts.length === 1 ? 'article' : 'articles'}
              </p>
              {filteredPosts.length ? (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {filteredPosts.map((post, index) => (
                    <div key={post.slug} style={{ '--reveal-index': index }}>
                      <ContentCard
                        item={post}
                        to={`/blog/${post.slug}`}
                        meta={[formatDate(post.publishedAt), post.readingTime].filter(Boolean).join(' · ')}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-xl border border-outline-variant bg-white p-6 font-body text-body-md text-on-surface-variant">
                  No published articles match these filters.
                </p>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-outline-variant bg-white p-7 md:p-10">
              <p className="font-mono text-mono-sm uppercase tracking-[0.1em] text-secondary">
                Editorials in progress
              </p>
              <h2 className="mt-3 font-headline text-headline-md text-charcoal">
                No articles are published yet.
              </h2>
              <p className="mt-3 max-w-2xl font-body text-body-md leading-relaxed text-on-surface-variant">
                This space will feature LAVEXA engineering perspectives when approved articles are ready.
              </p>
            </div>
          )}
        </Container>
      </section>
      <ProjectCta />
    </>
  )
}
