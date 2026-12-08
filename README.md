# Portfolio

An immersive creative-developer portfolio built with Next.js 16 (App Router), Tailwind CSS 4,
GSAP + ScrollTrigger, Framer Motion, React Three Fiber and Lenis smooth scrolling.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Make it yours

**Almost everything lives in `src/data/site.ts`**: name, role, tagline, email, socials, stats,
journey, skills, the projects, experience and services.
Every value in it is placeholder content — replace it all before publishing.

| What | Where |
| --- | --- |
| Colours, fonts, glass / grain / gradient styles | `src/app/globals.css` (`@theme` block) |
| Fonts | `src/app/layout.tsx` (Syne, Space Grotesk, JetBrains Mono) |
| SEO title, description, Open Graph | `src/app/layout.tsx` (built from `site.ts`) |
| 3D hero blob (GLSL shader) | `src/components/HeroScene.tsx` |
| Project preview artwork | `src/components/previews/ProjectPreview.tsx` — swap for `next/image` screenshots |
| Portrait | `Portrait()` in `src/components/sections/About.tsx` — swap the SVG for a photo |
| Contact form backend | `src/app/api/contact/route.ts` — validates and logs; add an email provider (e.g. Resend) to receive messages |

## Structure

```
src/
  app/            layout, page, template (page transitions), work/[slug], api/contact, sitemap, robots
  components/
    sections/     Hero, About (+ pinned journey), Skills, Work, Experience, Services, Contact, Footer
    ui/           Nav, Cursor, Preloader, SmoothScroll, Buttons, Primitives (reveals, tilt, magnetic, parallax…)
    previews/     code-drawn project previews
    CaseStudy.tsx project detail page
  data/site.ts    all content
  lib/            scroll + intro helpers
```

## Accessibility & motion

- `prefers-reduced-motion` disables smooth scroll, the 3D scene, the preloader, parallax and pinning.
- Custom cursor only appears on mouse/trackpad devices.
- Skip link, semantic landmarks, labelled form fields and visible focus styles.
