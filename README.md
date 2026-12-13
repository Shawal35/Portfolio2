# Hafiz M Shawal Nasir – Portfolio

Single-page portfolio built with React 18, Vite, Tailwind CSS and Framer Motion.

## Requirements

- Node.js 18 or newer (developed on Node 22)

## Install and run

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run build      # create the production build in dist/
npm run preview    # serve the production build at http://localhost:4173
npm run lint       # check the code with ESLint
```

## Edit your content

Everything you see on the page comes from one file: [`src/data/portfolio.js`](src/data/portfolio.js).
Change text, links, skills or projects there and the components pick it up.

Common edits:

| What | Where in `src/data/portfolio.js` |
| --- | --- |
| RAG chatbot repository link | `projects.items[0].repoUrl` (the Code button appears once it is filled) |
| Live demo links | `demoUrl` on each project |
| Add a project | Append an object to `projects.items` (`art` is `'rag'` or `'vision'`) |
| Show the phone number | Set `links.showPhone` to `true` |
| Numbers in the About cards | `about.facts` |
| Typed phrases in the hero | `hero.typedPhrases` |
| Add a job | Append an object to `experience.roles` |
| Section order and nav labels | `sections` |
| Skill cards, bento sizes and animations | `skills.groups` (`size`, `visual`, `proof`) |
| "Shipped to production" markers on skills | `skills.production` |
| Which GitHub repositories are shown, and in what order | `github.featured` (names as on GitHub) and `github.perPage` |
| Availability, response time and "I can help with" in Contact | `contact.availability`, `contact.responseTime`, `contact.helpWith` |

Empty strings mean "not available yet". Search the file for `TODO` to find them; the UI hides
those elements until they are filled in.

The page title, meta description and JSON-LD block are static HTML in [`index.html`](index.html).
Update them there if your name, role or links change.

### Files to drop into `public/`

| File | Purpose |
| --- | --- |
| `Shawal_Nasir_Resume_AI.pdf` | The resume behind the **Download Resume** button. Already included. To update it, replace this file; to use a different file name, also change `links.cv` in `src/data/portfolio.js`. The button is hidden if the file is missing. Restart `npm run dev` (or rebuild) after adding or renaming it. |
| `og-image.png` | 1200x630 social preview image. One is already included; replace it to change the preview. |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Icons. Already included. |

## Environment variables

Copy `.env.example` to `.env`. Every value is optional.

| Variable | Purpose |
| --- | --- |
| `VITE_FORMSPREE_ENDPOINT` | Form endpoint from [formspree.io](https://formspree.io), for example `https://formspree.io/f/abcdwxyz`. Without it, the contact form opens the visitor's email app with the message filled in, and the copy-email button is always available. |
| `VITE_SITE_URL` | Full public URL of the site without a trailing slash. Enables the canonical tag and absolute Open Graph and Twitter image URLs, which social networks require for link previews. |
| `VITE_BASE_PATH` | Only for GitHub Pages project sites, for example `/portfolio/`. |

On Vercel or Netlify, add the same variables in the project's environment settings.

## Deploy

### Vercel or Netlify

No configuration needed. Import the repository and use the defaults:

- Build command: `npm run build`
- Output directory: `dist`

### GitHub Pages

A project site is served from `https://<user>.github.io/<repo>/`, so Vite needs that sub-path:

```bash
# .env
VITE_BASE_PATH=/<repo>/
VITE_SITE_URL=https://<user>.github.io/<repo>
```

Then run `npm run build` and publish the `dist/` folder (for example with the
`actions/deploy-pages` workflow or the `gh-pages` package). A user site at
`https://<user>.github.io/` needs no `VITE_BASE_PATH`.

## Project structure

```
index.html                  meta tags, JSON-LD, theme bootstrap script
src/
  data/portfolio.js         all content
  components/
    layout/                 Navbar, Footer, Background, Preloader, ScrollProgress, ThemeToggle, CursorGlow
    sections/               Hero, About, Skills, Experience, Projects, GithubActivity, Education, Contact
    ui/                     Button, GlassCard, Tag, Reveal, TypedText, SectionHeading and other shared pieces
  hooks/                    useActiveSection, useTheme, useReducedMotion, useMediaQuery
  index.css                 theme color variables and global effects
tailwind.config.js          colors, fonts, shadows, keyframes
```

## Theming

Colors are CSS variables in `src/index.css` (one block per theme) and are mapped to Tailwind
color names in `tailwind.config.js`. Change a variable and both the utilities and the canvas
effect follow.

## Accessibility and motion

- Dark by default; the first visit follows the system color scheme and the toggle choice is saved.
- With `prefers-reduced-motion`, the intro, particle canvas, marquee, cursor glow and tilt are
  turned off and entrances become simple fades.
