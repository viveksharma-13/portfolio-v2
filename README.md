# Vivek Sharma — Portfolio (v2, "Systems Notebook")

Personal portfolio for a Full Stack & AI Engineer. Production: https://portfolio-v2-mu-two-91.vercel.app

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · plain CSS (tokens + CSS Modules) · `output: "export"` (fully static).

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in ./out
```

## Structure

```
src/
  app/
    layout.tsx            fonts, metadata, pre-paint theme script, Person JSON-LD
    page.tsx              single page, Server Component
    globals.css           design tokens (dark + light), base styles, shared primitives
    icon.svg, apple-icon.png, opengraph-image.png, sitemap.ts, robots.ts, not-found.tsx
  components/             one component + one CSS Module each
    SiteHeader.tsx        client: theme toggle, mobile menu, active-section nav
    CopyEmail.tsx         client: copy-to-clipboard
    SystemDiagram.tsx     data-driven SVG architecture diagrams (no client JS)
    Hero, Work, Experience, Capabilities, Credentials, Contact, SiteFooter …
  content/                all copy and data, typed
    site.ts               profile, links, proof points
    projects.ts           case studies + diagram definitions, demo status
    experience.ts, capabilities.ts, credentials.ts
public/
  vivek-sharma.jpeg       portrait
  vivek-sharma-resume.pdf résumé (source of truth for all claims)
```

## Editing content

- **Facts come from the résumé** (`public/vivek-sharma-resume.pdf`). Change the PDF first, then the matching file in `src/content/`.
- **Project architecture** in `src/content/projects.ts` was read from each public repository. Diagram nodes sit on a 4×3 grid (`C`/`R` constants); edges route automatically between node sides (`t`/`r`/`b`/`l`).
- **Demo status** is shown honestly (`live`, `sleeps`, `ui-only`, `private`, `source`). Re-check a demo in a private window before changing its status. The AI Automation Platform preview is behind Vercel login, so it isn't linked (`restrictedPreviewUrl`).

## Theme

`<html data-theme="dark|light">` is set before first paint by an inline script (saved choice → system preference). Tokens live in `globals.css`; light-theme overrides are under `:root[data-theme="light"]`.

## Social image

`src/app/opengraph-image.png` (1200×630) and `apple-icon.png` are static files, so static hosting serves them as `image/png`. To regenerate them, render a 1200×630 card in the same style and replace the files.

## Deploy

Linked to the Vercel project `portfolio-v2` (`.vercel/`, not committed). Deployments use the Vercel CLI:

```bash
npx vercel deploy          # preview: verify it first
npx vercel deploy --prod   # promote to production
```
