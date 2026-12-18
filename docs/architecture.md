# LAVEXA — Architecture

> Current implementation: `src/`, `vite.config.js`, and `README.md`

## 1. Product

Static corporate and internship-learning site for LAVEXA. Public navigation focuses on Home and Internship Program; five individual syllabus routes are nested under the program.

There is no auth, CMS, or application backend in the repository. Internship submissions remain disabled until a secure endpoint is configured. Legacy page components are retained but are not registered as public routes.

## 2. Stack...

| Layer | Choice |
|-------|--------|
| Runtime | React 19 + Vite 8 (existing scaffold) |
| Routing | `react-router-dom` |
| Styling | Tailwind CSS 4 and CSS design tokens |
| Fonts | Syne, Lato, Spline Sans Mono (Google Fonts) |
| Icons | Material Symbols Outlined and custom inline SVG track identities |
| Forms | Controlled internship form; submit only through a configured secure endpoint |
| Deploy | Static `vite build` → Vercel / Netlify / Cloudflare Pages |

## 3. Information architecture

```
/                                  Home
/internships                       Internship Program overview
/internships/software-development  Software Development syllabus
/internships/web-development       Web Development syllabus
/internships/ai-machine-learning   AI & Machine Learning syllabus
/internships/cloud-computing-aws   AWS Cloud syllabus
/internships/devops-engineering    DevOps Engineering syllabus
```

Primary nav: Home · Internship Program
Global CTA: Apply Now → `/internships#apply`

## 4. Application structure

```
src/
  app/
    App.jsx
    routes.jsx
  layouts/
    SiteLayout.jsx          # Header + Outlet + Footer
  pages/
    Home.jsx
    Internships.jsx
    InternshipTrackDetail.jsx
  components/
    chrome/                 # Logo, Header, Footer, MobileNav
    ui/                     # Button, Badge, Card, Input, Textarea, Tag, SectionMarker, Container
    sections/               # Home compositions (Hero, StatsBar, …)
    internships/            # Track artwork, icons, and application form
  content/                  # Company copy and five track curricula
  lib/                      # Contact and internship API adapters
public/images/              # Locally served hero and track photography
```

## 5. Shared chrome

- **Header:** glass-effect navigation, LAVEXA logo, Home and Internship Program links, Apply Now CTA, and responsive mobile menu.
- **Footer:** brand, Home, Internship Program, Apply Now, and company email.

## 6. Page compositions

### Home

Hero → About → What We Do → Training Approach → Why Choose LAVEXA → Track Preview → Learn/Practice/Build/Present → Internship CTA

### Internship Program

Five learning tracks with unique artwork and icons, prerequisites, learning objectives,
progressive syllabuses, exercises, mini projects, one capstone each, tools, outcomes, and
official resources. Track detail routes render the same shared curriculum data.

## 7. Design token layer

Implemented in `src/index.css`:

- Colors: white `#FFFFFF`, ice white `#F7F9FC`, mist blue grey `#EEF3F8`, silver `#DCE3EB` / `#C5CED8`, charcoal `#171C24`, slate `#596575`, muted slate blue `#58738F`, midnight slate `#24384D`
- Type scale: display / headline (Syne), title / body / label (Lato), mono (Spline Sans Mono) + mobile variants
- Layout: max-width 1280px (`max-w-7xl`), gutter 16–24, page margin 32 desktop / 16 mobile, section 80 / 48
- Elevation: restrained shadows and subtle borders
- Motion: short surface transitions and scroll reveals; reduced-motion preferences are respected

## 8. Content & data flow

```
content/internships.js → overview and track detail routes → static route shells
InternshipApplicationForm → validate → configured secure endpoint only
```

The Vite build emits route-specific metadata and sitemap entries for Home, Internship Program,
and each track detail route when an approved `VITE_SITE_URL` is configured.

## 9. Responsive strategy

Single responsive app. Shared track data keeps preview cards, overview cards, and detail routes
consistent. Track artwork uses a fixed source-matched aspect ratio to avoid grid-height
distortion, with a unique SVG icon fallback for failed photo loads.

## 10. Non-goals (v1)

Legacy services, industries, company profile, blog, and case-study pages remain unregistered
as public routes. No CMS, auth, or paid application provider is configured.
