# LAVEXA

Premium corporate website for LAVEXA, focused on product engineering and practical technology training. Public navigation has two primary pages; each internship track also has its own syllabus route.

## Stack

- React 19 + Vite 8
- React Router 6
- Tailwind CSS 4
- Node.js 20.19+

## Run locally

```bash
npm run dev
```

## Public pages

| Path | Page |
|------|------|
| `/` | Home |
| `/internships` | Internship Program |
| `/internships/software-development` | Software Development syllabus |
| `/internships/web-development` | Web Development syllabus |
| `/internships/ai-machine-learning` | AI & Machine Learning syllabus |
| `/internships/cloud-computing-aws` | Cloud Computing – AWS syllabus |
| `/internships/devops-engineering` | DevOps Engineering syllabus |
| `/internships#apply` | Application section |
| `*` | Not-found fallback |

Other legacy page components and content files remain in the repository but are not registered as public routes or linked from public navigation.

## Internship applications

The application form stays disabled until `VITE_INTERNSHIP_ENDPOINT` is configured with a secure HTTPS endpoint. The endpoint must accept multipart form data and enforce server-side validation, upload limits, access controls, and a suitable retention policy. No application details are collected while the form is disabled.

Never put private keys, provider tokens, or credentials in `VITE_*` variables. Update the privacy notice and endpoint safeguards before enabling submissions. No stipend, duration, certificate, or placement is promised by the learning outlines.

## SEO and hosting

Set `VITE_SITE_URL` to the approved HTTPS origin during production build to emit canonical URLs and a sitemap containing Home, the Internship Program, and its five syllabus routes. Without it, the build omits canonical links and `sitemap.xml` rather than guessing a production domain. Optionally set `VITE_OG_IMAGE_URL` to an absolute HTTPS social-preview image.

The build emits static route shells for all seven public pages plus a custom `404.html`. Publish `dist/`; review [deployment and hosting notes](./docs/deployment.md) before selecting a provider.
The checked-in `vercel.json` prepares Vercel to run the same build and publish directory; it does not connect an account or deploy the site.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

The homepage has a dedicated local hero photograph. Each internship track uses its own original local SVG illustration; the track visuals are not reused as the hero image.
