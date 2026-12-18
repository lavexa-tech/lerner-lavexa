import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { internshipTracks } from './src/content/internships.js'
import { pageMeta } from './src/content/site.js'

const staticRoutes = [
  { path: '/', ...pageMeta.home },
  { path: '/internships', ...pageMeta.internships },
  ...internshipTracks.map((track) => ({
    path: `/internships/${track.slug}`,
    title: `${track.title} Internship Track — LAVEXA`,
    description: track.summary,
  })),
]

const publicRoutes = [...staticRoutes]
const routePaths = new Set()
for (const route of publicRoutes) {
  if (routePaths.has(route.path)) throw new Error(`Duplicate public route: ${route.path}`)
  routePaths.add(route.path)
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeXml(value) {
  return escapeHtml(value).replaceAll("'", '&apos;')
}

function replaceMeta(html, attribute, key, content) {
  const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`
  const matcher = new RegExp(
    `<meta\\s+${attribute}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"\\s+content="[^"]*"\\s*\\/?>`,
  )

  if (matcher.test(html)) return html.replace(matcher, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function renderRouteHtml(indexHtml, route, origin, socialImageUrl) {
  let html = indexHtml.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`,
  )
  html = replaceMeta(html, 'name', 'description', route.description)
  html = replaceMeta(html, 'property', 'og:title', route.title)
  html = replaceMeta(html, 'property', 'og:description', route.description)
  html = replaceMeta(html, 'property', 'og:type', route.ogType || 'website')
  html = replaceMeta(html, 'name', 'twitter:title', route.title)
  html = replaceMeta(html, 'name', 'twitter:description', route.description)
  html = replaceMeta(
    html,
    'name',
    'twitter:card',
    socialImageUrl ? 'summary_large_image' : 'summary',
  )
  html = replaceMeta(html, 'name', 'robots', route.noIndex ? 'noindex,follow' : 'index,follow')

  if (socialImageUrl) {
    html = replaceMeta(html, 'property', 'og:image', socialImageUrl)
    html = replaceMeta(html, 'property', 'og:image:alt', 'LAVEXA product engineering')
  }

  if (origin && route.path) {
    const canonicalUrl = `${origin}${route.path}`
    const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    const canonicalPattern = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/
    html = canonicalPattern.test(html)
      ? html.replace(canonicalPattern, canonicalTag)
      : html.replace('</head>', `    ${canonicalTag}\n  </head>`)
    html = replaceMeta(html, 'property', 'og:url', canonicalUrl)
  }

  if (route.structuredData) {
    const structuredData = {
      ...route.structuredData,
      ...(origin && route.path
        ? { mainEntityOfPage: `${origin}${route.path}` }
        : {}),
      ...(origin && route.heroImage
        ? { image: new URL(route.heroImage, `${origin}/`).href }
        : {}),
    }
    const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c')
    html = html.replace(
      '</head>',
      `    <script id="lavexa-jsonld" type="application/ld+json">${jsonLd}</script>\n  </head>`,
    )
  }

  return html
}

function routeMetadataPlugin(siteUrl, socialImageUrl) {
  let outputDirectory

  return {
    name: 'lavexa-route-metadata',
    apply: 'build',
    configResolved(config) {
      outputDirectory = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const indexPath = path.join(outputDirectory, 'index.html')
      const indexHtml = await readFile(indexPath, 'utf8')
      const origin = siteUrl ? new URL(siteUrl).origin : ''
      const homeRoute = publicRoutes.find(({ path }) => path === '/')

      if (homeRoute) {
        await writeFile(
          indexPath,
          renderRouteHtml(indexHtml, homeRoute, origin, socialImageUrl),
          'utf8',
        )
      }

      for (const route of publicRoutes.filter(({ path }) => path !== '/')) {
        const routeDirectory = path.join(outputDirectory, route.path.slice(1))
        await mkdir(routeDirectory, { recursive: true })
        await writeFile(
          path.join(routeDirectory, 'index.html'),
          renderRouteHtml(indexHtml, route, origin, socialImageUrl),
          'utf8',
        )
      }

      await writeFile(
        path.join(outputDirectory, '404.html'),
        renderRouteHtml(
          indexHtml,
          { ...pageMeta.notFound, path: '', noIndex: true },
          '',
          socialImageUrl,
        ),
        'utf8',
      )

      if (origin) {
        const urls = publicRoutes
          .filter(({ noIndex }) => !noIndex)
          .map(({ path, publishedAt }) => {
            const lastmod = publishedAt ? `<lastmod>${escapeXml(publishedAt)}</lastmod>` : ''
            return `  <url><loc>${escapeXml(`${origin}${path}`)}</loc>${lastmod}</url>`
          })
          .join('\n')
        await writeFile(
          path.join(outputDirectory, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          'utf8',
        )
        await writeFile(
          path.join(outputDirectory, 'robots.txt'),
          `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
          'utf8',
        )
      } else {
        await writeFile(
          path.join(outputDirectory, 'robots.txt'),
          'User-agent: *\nAllow: /\n',
          'utf8',
        )
        this.warn('VITE_SITE_URL is not set; sitemap.xml and canonical URLs were not generated.')
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  let siteUrl = ''
  let socialImageUrl = ''

  if (env.VITE_SITE_URL) {
    let parsedSiteUrl
    try {
      parsedSiteUrl = new URL(env.VITE_SITE_URL)
    } catch {
      throw new Error('VITE_SITE_URL must be an absolute HTTPS origin, for example https://site.example.')
    }

    if (
      parsedSiteUrl.protocol !== 'https:' ||
      parsedSiteUrl.username ||
      parsedSiteUrl.password ||
      (parsedSiteUrl.pathname !== '/' && parsedSiteUrl.pathname !== '') ||
      parsedSiteUrl.search ||
      parsedSiteUrl.hash
    ) {
      throw new Error('VITE_SITE_URL must be an absolute HTTPS origin without a path or credentials.')
    }
    siteUrl = parsedSiteUrl.origin
  }

  if (env.VITE_OG_IMAGE_URL) {
    let parsedImageUrl
    try {
      parsedImageUrl = new URL(env.VITE_OG_IMAGE_URL)
    } catch {
      throw new Error('VITE_OG_IMAGE_URL must be an absolute HTTPS image URL.')
    }

    if (parsedImageUrl.protocol !== 'https:') {
      throw new Error('VITE_OG_IMAGE_URL must use HTTPS.')
    }
    socialImageUrl = parsedImageUrl.href
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      routeMetadataPlugin(siteUrl, socialImageUrl),
    ],
  }
})
