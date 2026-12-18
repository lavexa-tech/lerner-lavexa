# Deployment and Hosting Notes

This project remains a static React/Vite application. A minimal Vercel build configuration
is present, but no account, domain, credentials, or deployment is connected. Public access
still requires the owner's explicit deployment approval.

## Build contract

- Node.js: 20.19 or newer, as declared in `package.json`
- Build command: `npm run build`
- Publish directory: `dist`
- Public routes: `/`, `/internships`, and `/internships/<track-slug>` for the five published tracks; unknown routes should serve `404.html`
- Custom domain and HTTPS: configure with the selected host

The build creates route-specific HTML shells for Home, Internship Program, and each track
syllabus. These shells carry page-specific title, description, and social metadata while
React renders the page in the browser. This is not full server-side rendering. Other page
components and content collections remain in source but are not public routes.

## Optional public build configuration

Copy `.env.example` to `.env.local` for local use. These are public build-time values:

- `VITE_SITE_URL`: final HTTPS origin only, e.g. `https://your-approved-domain.example`.
  When absent, canonical links and `sitemap.xml` are omitted. When set, the sitemap contains
  Home, Internship Program, and the five track syllabus routes.
- `VITE_OG_IMAGE_URL`: optional absolute HTTPS social preview image URL.
- `VITE_INTERNSHIP_ENDPOINT`: optional public HTTPS endpoint that accepts multipart application submissions.

Never put private keys, provider tokens, or credentials in `VITE_*` variables. If a form
provider requires a secret, use a server-side function or provider-side configuration.

## Provider comparison

### Vercel

- `vercel.json` declares the Vite framework, `npm run build`, and `dist` output directory.
- The build emits route-specific HTML shells for every published syllabus route, so direct
  navigation and refresh do not rely on a catch-all SPA rewrite.
- Configure the approved production domain and `VITE_SITE_URL` in the deployment environment
  before a production build; do not guess the canonical origin.
- Vercel uses its own configuration for rewrites and headers; `_redirects` and `_headers`
  are not a substitute. No account connection or deployment has been performed.
- Check the current Hobby plan's eligible use, quotas, and overage behavior before deploying
  a company website. Do not assume a free plan permits every commercial use.

### Netlify

- Build command: `npm run build`; publish directory: `dist`.
- Supports `_redirects` and `_headers` files included in `public/`.
- Provides Git deploy previews and platform form/function features, subject to current
  plan limits and credit consumption.
- The internship application requires its own secure endpoint; no provider form service is
  configured in this repository.

### Cloudflare Pages

- Build command: `npm run build`; build output directory: `dist`.
- Supports `_redirects` and `_headers` files included in `public/`.
- Pages Functions are optional and have separate Workers usage limits. No function is
  required for the static content.
- Review current build, file-count, asset-size, and function limits before choosing it.

Provider free plans, usage limits, commercial terms, and prices can change. Confirm the
current provider documentation and account terms at the time of selection; no paid
subscription or service is required by this source code.

## Redirects and headers

The build emits static HTML shells under each known route and `404.html` for a not-found
response. `public/_redirects` uses a final Netlify/Cloudflare-compatible `404` rule; confirm
that the selected provider serves existing route files before applying fallback rules.
Vercel needs its own routing configuration; do not copy `_redirects` as a substitute.

`public/_headers` provides baseline browser security headers used by Netlify and Cloudflare
Pages. Vercel requires its own configuration for headers. The Content Security Policy is
intentionally not committed yet: the final form endpoint and external font/icon origins
must be confirmed first, otherwise an overly restrictive policy could break submissions or
font loading. Add and test the CSP with the selected host and provider.

## Internship application setup

The internship form is disabled unless `VITE_INTERNSHIP_ENDPOINT` is a valid HTTPS URL
(localhost is permitted for development). It submits multipart form data and may include a
PDF or DOCX resume up to 5 MB. No application details are collected while the endpoint is
unconfigured.

Before enabling it, configure server-side file type and size validation, malware scanning,
spam protection, access controls, retention limits, and a privacy notice matching the real
provider and workflow. Ensure the endpoint supports browser CORS from the selected site
origin and does not require a secret embedded in the frontend.

## SEO configuration

Set `VITE_SITE_URL` to the approved HTTPS origin during production build to emit a sitemap
and canonical URLs for the Home, Internship Program, and five track syllabus routes. The
source does not guess the production domain. Submit the generated sitemap to search engines
only after verifying the canonical host and every published route.

The homepage hero photograph and the five distinct track illustrations are served from
local files under `public/images/`; the build does not depend on remote image hosts.

## Local checks

```bash
npm run lint
npm run build
npm run preview
```

The current repository tracks `node_modules/` and `dist/`. `.gitignore` now prevents new
untracked generated files from being added, but does not untrack those existing paths.
Do not include generated `dist/` or dependency files in a redesign commit unless a
repository owner explicitly decides to change that existing policy.
