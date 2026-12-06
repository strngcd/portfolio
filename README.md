# bilalferej.com

Freelance portfolio of Bilal Ferej, built with React and Vite, prerendered to static HTML, and tested with Jest.

## Commands

```bash
npm install
npm run dev        # development server on http://localhost:5173
npm test           # Jest + React Testing Library
npm run lint       # ESLint
npm run build      # client build + prerendered HTML for every route, in dist/
npm run preview    # serve dist/ on http://localhost:4173, with 404s like production
npm run og-image   # regenerate public/og-image.png from scripts/og-image.html (needs google-chrome)
```

## Structure

```text
src/
  config/      site.js (identity, contact details, engagement terms, nav, homepage meta),
               routes.js (every route and its meta), env.js (build-time env values)
  data/        projects.js, services.js, process.js, testimonials.js, experience.js,
               capabilities.js, enquiry.js (contact form options and validation)
  theme/       ThemeProvider: system preference, persisted choice, toggle
  styles/      tokens.css (design tokens for both themes), base.css (globals, grid, buttons, links)
  components/  Header, ThemeToggle, SectionHeading, NumberedList, ProjectEntry, Screenshot, Gallery,
               TechList, ExperienceEntry, ContactForm, ContactLinks, Placeholder, Footer, ScrollManager, Icons
  sections/    Hero, Services, SelectedWork, Process, Testimonials, Experience, About, TechStack, Contact
  pages/       HomePage, CaseStudyPage (/work/:slug), NotFoundPage
  main.jsx     browser entry (hydrates the prerendered HTML)
  entry-server.jsx  build-time entry used by scripts/prerender.js
scripts/       prerender.js, og-image.html
public/        favicon, og-image
tests/         Jest suites
```

## Editing content

- **Contact details, availability, engagement terms:** `src/config/site.js`. A value left as `''` or `null` is hidden everywhere. The email address lives only here.
- **Placeholders:** missing content (for example the support period) shows as a dashed `[TODO: …]` marker. Set `site.showPlaceholders` to `false` in `src/config/site.js` to hide every unfilled placeholder before going live.
- **Projects:** copy the `draft: true` template at the end of `src/data/projects.js`, fill it in, and remove `draft`. A project with a `caseStudy` gets a page at `/work/<slug>`, which the build prerenders and adds to the sitemap automatically.
- **Testimonials:** add entries to `src/data/testimonials.js`. The section stays hidden while the list is empty.
- **Colours, type, and spacing:** `src/styles/tokens.css`.

## Contact form (Formspree)

The form posts to [Formspree](https://formspree.io), so no backend is needed. Create a form there, then set its ID (the part after `/f/` in the form URL) as an environment variable:

- **Vercel:** Project → Settings → Environment Variables → `VITE_FORMSPREE_ID`, then redeploy.
- **Locally:** create `.env.local` with `VITE_FORMSPREE_ID=yourformid` (git ignores it).

Without the variable, the form is replaced by an email link.

## Prerendering and deployment

`npm run build` runs three steps: the normal client build, a server build of `src/entry-server.jsx`, and `scripts/prerender.js`, which renders each route to its own HTML file with its own title, description, canonical URL, and Open Graph tags:

```text
dist/index.html            /
dist/work/medicare.html    /work/medicare
dist/404.html              any unknown path (served with a 404 status)
dist/sitemap.xml, dist/robots.txt
```

This uses Vite's own SSR build and React's `renderToString`, so there are no extra dependencies. In the browser, `main.jsx` hydrates the prerendered page.

`vercel.json` turns on `cleanUrls`, so `/work/medicare` serves `work/medicare.html`, and Vercel serves `404.html` with a real 404 status for anything else. There is deliberately no catch-all rewrite to `/index.html`: every route is prerendered, and a catch-all would answer unknown paths with the homepage and a 200 status.
