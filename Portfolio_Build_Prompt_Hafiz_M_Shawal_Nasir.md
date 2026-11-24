# Portfolio Build Prompt – Hafiz M Shawal Nasir

## Role and Goal

You are a senior front-end engineer and creative developer with a strong eye for visual design. Build a complete, production-ready personal portfolio website for **Hafiz M Shawal Nasir**, a Junior AI Engineer at CareCloud MTBC who works on machine learning, LLM workflows, prompt engineering, RAG and computer vision.

The site must make a recruiter, hiring manager or client think "this person is technically strong" within ten seconds. It should feel modern, polished and memorable, in the spirit of an award-winning developer portfolio, while staying fast, accessible and easy to maintain.

Positioning to reinforce everywhere: **AI Engineer first.** Lead with machine learning, LLMs, RAG, prompt engineering and computer vision. Keep any mention of healthcare billing minimal and secondary.

Hard rules about content:

- Use only the facts given in this prompt. Do not invent metrics, percentages, testimonials, client names, awards, job titles or project results.
- Where a fact is missing, leave a clearly marked placeholder in the data file (for example `TODO: add accuracy`) and make the UI hide that element gracefully until it is filled.
- Do not use fake skill-level percentage bars. Show skills as grouped tags and cards.

## Tech Stack and Project Setup

Build a single-page React application with these tools:

- **Framework:** React 18 with Vite, written in JavaScript (JSX) so the owner can edit it easily
- **Styling:** Tailwind CSS with a custom theme in `tailwind.config.js` (colors, fonts, shadows, keyframes), plus a small `index.css` for CSS variables and global effects
- **Animation:** Framer Motion for scroll reveals, staggered entrances, hover and layout animations; plain CSS keyframes for ambient effects
- **Icons:** `lucide-react` for UI icons and `react-icons` for brand icons (GitHub, LinkedIn, Python, React, FastAPI, PyTorch, TensorFlow and similar)
- **Navigation:** one page with smooth-scroll anchor links and an active-section highlight; no router needed
- **Contact:** a form wired to EmailJS or Formspree through environment variables (`VITE_...`), with a `mailto:` fallback and a copy-email button when the variables are empty

Use a clean folder structure and keep all personal content in one editable file:

```
src/
  data/portfolio.js        // every piece of text, link, skill and project lives here
  components/
    layout/  Navbar, Footer, ScrollProgress, ThemeToggle, CursorGlow
    sections/ Hero, About, Skills, Experience, Projects, GithubActivity, Education, Contact
    ui/      SectionHeading, GlassCard, Tag, Button, Reveal, TypedText
  hooks/     useActiveSection, useTheme, useReducedMotion
  App.jsx  main.jsx  index.css
public/      favicon, og-image.png, Hafiz_M_Shawal_Nasir_AI_Engineer_CV.pdf
```

Components must read from `data/portfolio.js` only, so changing a project or link never requires touching a component.

## Design System

The visual direction is a refined, dark-first "AI lab" aesthetic: confident, clean and slightly futuristic, never cluttered. Pick one distinctive look and apply it consistently.

**Theme and color**

- Dark mode by default with a light mode toggle; remember the choice in `localStorage` and respect `prefers-color-scheme` on first visit
- Base background: near-black navy (around `#070B14`), with raised surfaces one step lighter
- Accent: a cyan to violet gradient (for example `#22D3EE` to `#8B5CF6`) used for highlights, buttons, gradient text and glows; one warm secondary accent used sparingly
- Define every color as a CSS variable and map it in the Tailwind config so both themes stay in sync; text contrast must meet WCAG AA

**Typography**

- Headings: a characterful geometric sans such as Space Grotesk or Sora
- Body: Inter
- Tags, labels and code-style details: JetBrains Mono
- Fluid type scale with `clamp()`, tight tracking on large headings, generous line height on body text

**Layout and surfaces**

- Max content width around 1200px, 8px spacing grid, generous vertical rhythm between sections
- Glassmorphism cards: translucent background, 1px gradient border, soft blur, layered shadows
- Subtle ambient background: a faint grid or dot pattern plus slow-moving gradient blobs, and an optional lightweight canvas particle or neural-network line effect in the hero (must pause when the tab is hidden and be disabled for reduced motion)
- Section headings use a small mono eyebrow label (for example `01 / About`), a large title and a short gradient underline
- Consistent button system: primary (gradient fill), secondary (outlined glass), ghost; visible focus rings on all of them

**Components to design carefully**

Navbar (blurred sticky bar that shrinks on scroll, mobile slide-in menu), project cards, experience timeline, skill cards, tags, social icon buttons, footer.

## Animations and Interactions

Motion should feel smooth and purposeful, not busy. Use transform and opacity only, keep durations between 0.3s and 0.9s, and use easing such as `cubic-bezier(0.22, 1, 0.36, 1)`.

**Page level**

- Short animated intro or preloader (under 1.5 seconds) with the initials "HS" drawing in, then the hero revealing
- Thin gradient scroll-progress bar at the top of the page
- Smooth scrolling between sections; the navbar highlights the section in view
- Soft glow that follows the cursor on desktop, disabled on touch devices

**Hero**

- Staggered entrance for the greeting, name, role line and buttons
- Typewriter effect cycling through: `LLM Workflows`, `Prompt Engineering`, `Gradient-Boosted Models`, `RAG Systems`, `Computer Vision`
- Animated gradient on the name or on a key phrase, floating accent shapes, and a subtle scroll-down indicator
- Magnetic hover effect on the primary buttons

**Sections**

- Scroll-triggered reveal (fade and rise) for headings, cards and timeline items, with staggered children, triggered once with `whileInView`
- Skills: category cards that lift and glow on hover, tags that animate in with a short stagger, and an optional infinite marquee strip of technology names
- Experience: a vertical timeline whose line draws as the user scrolls, with items sliding in
- Projects: cards with 3D tilt on hover, a spotlight gradient that follows the pointer, and an image or illustration that scales slightly; buttons reveal on hover
- Animated counters only for facts that exist in the data file (for example "1.5+" years of experience)
- Contact: animated send button states (idle, sending, success, error) and a subtle confetti or checkmark on success

**Quality rules**

- Respect `prefers-reduced-motion`: replace movement with simple fades and turn off particles, marquee and cursor glow
- No layout shift from animations; never block interaction while something animates
- Keep the page at 60fps on a mid-range phone; pause canvas work when off screen

## Page Sections and Exact Content

Build the page in this order: Hero, About, Skills, Experience, Projects, GitHub Activity, Education, Contact, Footer. Put all of the text below into `src/data/portfolio.js` and render it from there. You may tighten wording for the UI, but do not change facts.

**1. Hero**

- Greeting: "Hi, I'm"
- Name: Hafiz M Shawal Nasir
- Role line: Junior AI Engineer at CareCloud MTBC
- Tagline: "I build machine learning models and LLM workflows that turn data into reliable, actionable predictions."
- Buttons: View Projects (scrolls to Projects), Download CV (file in `public/`), Contact Me
- Social icons: GitHub, LinkedIn, Email
- Typed phrases: LLM Workflows, Prompt Engineering, Gradient-Boosted Models, RAG Systems, Computer Vision

**2. About**

AI Engineer with 1.5+ years of hands-on experience building machine learning and LLM-based systems at CareCloud (MTBC), a US healthcare technology company. Trains and evaluates gradient-boosted models (CatBoost, XGBoost, LightGBM) on large-scale structured data, and designs LLM workflows with structured prompts and structured outputs. Experienced in prompt engineering, retrieval-augmented generation (RAG), feature engineering, model evaluation and error analysis, and in serving models as FastAPI services. Strong deep learning and computer vision background, including an ensemble Vision Transformer and ResNet system delivered end to end with a React and FastAPI application. Works closely with domain experts to turn requirements into model features and prompt designs.

Show four quick-fact cards beside it: 1.5+ years of experience; Junior AI Engineer at CareCloud MTBC; BS Computer Science, National University of Technology (NUTECH), 2025; Islamabad, Pakistan.

**3. Skills** (grouped cards, tags only, no percentages)

- **AI / LLM:** Large Language Models (LLMs), Prompt Engineering, Structured Outputs, LLM Workflow Design, Retrieval-Augmented Generation (RAG), Prompt Testing and Evaluation, Groq
- **Machine Learning:** CatBoost, XGBoost, LightGBM, scikit-learn, Supervised Learning, Classification, Feature Engineering, Ensemble Learning, Model Evaluation, Error Analysis, pandas
- **Deep Learning and Computer Vision:** PyTorch, TensorFlow, Vision Transformers (ViT), CNNs, RNNs, ResNet, DenseNet, YOLO, OpenCV
- **Programming:** Python, SQL, Java, JavaScript, C++
- **Backend and APIs:** FastAPI, RESTful APIs, Node.js, Postman
- **Databases:** SQL, MySQL, SQLite
- **Frontend:** React, JavaScript
- **Tools:** Git, GitHub

Put the first three groups in larger, more prominent cards because they are the core of the profile.

**4. Experience** (vertical timeline)

Junior AI Engineer, CareCloud MTBC, Islamabad, Pakistan, Jun 2025 to Present. Show these seven highlights, each with its bold lead-in:

- **Gradient-Boosted Model Development:** Trained and evaluated CatBoost, XGBoost and LightGBM classifiers on large-scale historical claims data, owning data preparation, feature engineering, training and evaluation end to end.
- **Invalid POS Prediction Model:** Built a supervised classification model that predicts invalid Place of Service (POS) codes from historical claims data, covering feature engineering, training and error analysis.
- **CPT–ICD-10 Consistency Model:** Developed a machine learning model that learns valid procedure and diagnosis code combinations from data and flags inconsistent pairs on the same claim.
- **LLM Workflows and Structured Outputs:** Designed LLM workflows with structured prompts that return a prediction, the likely reason and prevention steps in a consistent, machine-readable format.
- **Prompt Engineering and Optimization:** Iterated on instructions, context and output format through systematic prompt testing to improve the consistency, accuracy and actionability of LLM responses.
- **Model and Prompt Evaluation:** Evaluated models and prompts using error analysis and team feedback to identify failure patterns, then refined features and prompts to improve prediction quality.
- **Cross-Functional Collaboration:** Partnered with domain experts to translate business requirements into model features and prompt specifications.

Under the role, show a row of tags: CatBoost, XGBoost, LightGBM, LLMs, Prompt Engineering, scikit-learn, Python.

**5. Projects** (featured cards with a clear Code button)

- **RAG Document Q&A Chatbot (CareCloud).** A retrieval-augmented generation chatbot that answers questions grounded in source documents, with a FastAPI backend, SQLite data layer and Groq-hosted LLM inference. Tags: Python, FastAPI, SQLite, Groq, RAG. Repository link: `TODO` placeholder (hide the button if it is empty, since the code may be private).
- **BrainViT: Ensemble Brain Tumor Classification (Final Year Project).** An ensemble of Vision Transformer and ResNet models that classifies MRI scans into four classes (glioma, meningioma, pituitary, no tumor), served through a FastAPI backend and React frontend for real-time predictions with automatically generated PDF diagnostic reports. Tags: TensorFlow, Vision Transformer (ViT), ResNet, scikit-learn, FastAPI, React. Repository: see the links section.

Give each card a generated visual (an abstract SVG or gradient illustration themed to the project; do not use stock photos or fake screenshots) and leave a `demoUrl` field in the data for later.

**6. GitHub Activity**

A small "Live from GitHub" block that fetches public repositories for the user `Shawal35` from the GitHub REST API (`/users/Shawal35/repos?sort=updated&per_page=6`). Show name, description, primary language, stars and a link for each. Include loading skeletons, cache the result in `sessionStorage`, and on any error or rate limit fall back to a single "See all repositories on GitHub" card. Never show an empty or broken block.

**7. Education**

BS Computer Science, National University of Technology (NUTECH), Islamabad, Pakistan, Nov 2021 to Jul 2025.

**8. Contact**

Heading such as "Let's build something intelligent." Show email, LinkedIn and GitHub as large animated link cards, a contact form (name, email, message) with validation, and a footer with a back-to-top button and the current year. The phone number goes in the data file behind a `showPhone: false` flag, so it is hidden by default.

## Links and Contact Details

Use these exact values in `src/data/portfolio.js`. Every external link opens in a new tab with `rel="noopener noreferrer"`.

| Item | Value |
| --- | --- |
| GitHub profile | https://github.com/Shawal35/ |
| LinkedIn | https://www.linkedin.com/in/shawalnasir/ |
| Email | shawalnasir353@gmail.com (use `mailto:`) |
| Phone | +92-329-1665596 (hidden unless `showPhone` is true) |
| BrainViT repository | https://github.com/Shawal35/Brain-Tumor-Classification-Ensemble |
| RAG chatbot repository | TODO (leave empty; the UI hides the Code button) |
| CV file | `/Hafiz_M_Shawal_Nasir_AI_Engineer_CV.pdf` (the owner will drop it into `public/`) |

The owner's previous portfolio at shawal-nasir1.netlify.app is being replaced by this site. Do not link to it.

## Engineering Requirements

**Responsive design**

- Mobile-first; verify layouts at 360px, 768px, 1024px and 1440px
- Touch-friendly targets of at least 44px, no horizontal scrolling, readable line lengths
- Navigation collapses to an animated slide-in menu on mobile

**Accessibility**

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, logical heading order
- Full keyboard navigation, visible focus states, a skip-to-content link
- Alt text and `aria-label` on icon-only buttons; form fields with labels and error messages
- Animations must never be the only way to convey information

**SEO and sharing**

- Title, meta description, canonical tag, Open Graph and Twitter card tags with `og-image.png`
- JSON-LD `Person` structured data (name, job title, links)
- Favicon set and theme-color meta tag

**Performance**

- Target Lighthouse scores of 90 or higher for Performance, Accessibility, Best Practices and SEO
- Lazy-load below-the-fold sections and heavy effects, self-host or preload fonts with `font-display: swap`, avoid large dependencies, and use SVG instead of raster images

**Code quality**

- Small reusable components, no duplicated markup, no dead code, clear comments only where logic is non-obvious
- ESLint-friendly code; no console errors or warnings in the browser
- `.env.example` listing every environment variable

**Deployment**

- Ready to deploy on Vercel or Netlify with no extra configuration; include notes for GitHub Pages (the Vite `base` setting)
- Include a `README.md` with install, run, build, deploy and "how to edit your content" instructions

## Deliverables and Response Format

Work in this order and keep the answer organized:

1. **Design plan (short):** the chosen palette with hex values, the font pairing, the signature visual idea, and the three animations you expect to stand out most. No more than one short paragraph per item.
2. **File tree:** the full project structure.
3. **Complete code, file by file:** `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/index.css`, `src/data/portfolio.js`, every hook, every component and `App.jsx`. Each file is shown in full under its own path heading. Do not use ellipses, "rest of the code here" or pseudo-code; every file must run as written.
4. **Run instructions:** the exact commands to install, start the dev server, build and preview.
5. **Edit guide:** a short list of what to change in `src/data/portfolio.js` (the RAG repository URL, any new projects, the phone flag) and where to put the CV PDF and `og-image.png`.
6. **Self-check:** confirm that no invented metrics were used, reduced motion is handled, all links match the table above, and the layout works from 360px to 1440px.

If the response would be too long for one message, split it into clearly numbered parts, finish the core app first (setup, data, layout, Hero, About, Skills, Experience, Projects, Contact), and say exactly which part comes next. Ask no clarifying questions; make sensible design decisions and state them in the design plan.
