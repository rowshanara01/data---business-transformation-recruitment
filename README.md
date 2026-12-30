#### Rowshanara — AI Systems & Full-Stack Portfolio ####

A modern, responsive portfolio and consultancy website for **** Rowshanara Akhter ****, crafted to showcase high-demand **** AI-era engineering skills ****, automation services ****, **** measurable project case studies ****, and **** recruiter fast-track hiring flows ****.

Built with **** React 19 ****, **** TypeScript ****, **** Vite ****, and **** Tailwind CSS v4 ****, featuring an adaptive **** crystal-clear glassmorphism navigation header ****, dedicated hash-routed pages for every **** section, accessible UI patterns,**** and
custom inclusive photography.

---

#### Live Preview & Contact ####

- **** Live App: **** [Rowshanara Portfolio](https://ais-pre-5dm5sq3q7hkorqjjhdpty5-706070298737.asia-southeast1.run.app) ****
- **** Email: **** `rowshanaraakhter9@gmail.com` ****
- **** Availability: **** Immediate · Full-Time Roles, Contract Sprints & Remote  Teams  ****

---

#### Table of Contents ####

- [Overview](#overview)
- [Key Features](#key-features)
- [Pages & Navigation Structure](#pages--navigation-structure)
- [AI-Era Skills & Services Highlighted](#ai-era-skills--services-highlighted)
- [Design System](#design-system)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Environment Variables](#environment-variables)
- [Customization Guide](#customization-guide)
- [Accessibility & Performance](#accessibility--performance)
- [Contact](#contact)

---

#### Overview ####

In the AI era, recruiters, engineering managers, and business clients look for engineers who can move beyond basic prompt demos and deliver **** reliable, secure, production-ready systems ****. This portfolio is structured around that exact hiring goal:

- **** Clear Recruiter Snapshot: **** Target roles, AI-era stack, full-stack strengths, and immediate availability visible above the fold. ****
- **** Dual Audience Framing: **** Switch seamlessly between **** Recruiters & Teams **** and **** Clients & Founders **** across the homepage and contact flows. ****
- **** Proof Before Promises: **** Six filterable case studies showing the business challenge, technical architecture, measurable impact, and exact tech stack. ****
- **** Frictionless Conversion: **** Direct **** `Hire Me`**** CTA in the floating glass header, quick resume/interview request modals, and validated inquiry forms. ****

---

#### Key Features ####

1. **** Crystal-Clear Adaptive Glass Header ****
   - **** Floating rounded glass panel with crisp specular borders, subtle optical blur (`backdrop-blur`), and gradient sheen. ****
   - **** Automatically detects scroll position over the dark hero vs. light content sections, adapting text contrast, border opacity, and glass tint dynamically.  ****
   - **** Clean three-zone layout: brand icon + **** Rowshanarab **** wordmark on the left, concise single-line navigation in the center, and ****` Hire Me` **** action on the right.***
   - ****  Responsive mobile navigation drawer with `Escape` key dismissal. ****

2. **** Animated Hero & Recruiter Proof Strip ****
   -**** Full-bleed studio backdrop behind a vertical midnight-blue gradient overlay that keeps the top area bright enough for realistic glass refraction. ****
   - **** Rotating typed headle roles: **** AI Systems Engineer **** Full-Stack Developer ****, and *Workflow Automator*. ****
   - Dual pill-outlined CTAs ( **** Hire Me / Schedule Interview **** and **** Explore AI Skills & Services ****) plus a 4-column unboxed proof strip.****

3. **** Interactive Skills & AI Services Explorer ****
   - **** Audience Toggle: **** Switches expectations between **** Recruiters & Teams* and **** Clients & Founders ****.
   - **** Filterable Skills Matrix: **** Filter verified capabilities across **** AI & LLM Systems ****, **** Full-Stack Engineering ****, **** Workflow Automation*, and **** Cloud &             Data Platforms ****.
   - **** Service Blueprints: **** Interactive master-detail view on the Services page breaking down deliverables for four high-demand AI-era offerings. ****

4. **** Delivered Case Studies & Endorsements ****
   -**** Filterable portfolio cards (***- All Work **** AI & Automation*, *Full-Stack Apps*) highlighting problem statements, engineered solutions, quantified outcomes, and stacks. ****
   -**** Engineering leader and client testimonials positioned directly alongside project proof.

5. **** Architecture Walkthroughs & Technical Playbooks ****
   - **** Interactive briefing player with play/pause controls, timeline scrubbing, and topic switching across three technical deep-dives (Production RAG, AI Workflow Agents with Human             Approval, Full-Stack React/TS Craft).
   - Filterable technical playbooks that open in an accessible reader modal (`Escape` to close).
   - Dedicated **** Recruiter Fast-Track† **** modal to request a tailored resume PDF or book a 15-minute intro call.

6. **** Validated Contact & Fast-Track Forms ****
   - Dedicated forms on the Homepage, Contact page, and Skills page with client-side validation (name, email format, required message/notes) and clear confirmation states.
   - Zero-dependency client-side handling—ready to wire to your preferred email API, CRM webhook, or backend endpoint.

7. **** Resilient Visual Assets ****
   - Custom editorial photography wrapped in `EditorialImage`, featuring styled typographic fallbacks so no broken image frame can ever appear.
   - Production Vite build hook copies `src/assets` into `dist/src/assets` automatically so root-relative asset paths resolve reliably after building.

---

#### Pages & Navigation Structure ####

Client-side hash routing is managed inside `src/App.tsx`, keeping URLs shareable and supporting browser back/forward navigation.

| Navigation Label | Hash Route | Component | Purpose |
| :--- | :--- | :--***** | :--- |
| **** Rowshanara. **** (Home) | `#home` | `App.tsx` (Full landing sections) | Complete overview: Hero, expectations, skills, services, case studies, profile, walkthroughs, playbooks, and  contact form. | ****
| **** About** | `#about` | `src/pages/AboutPage.tsx` | Candidate profile, target roles, availability, portrait, engineering principles, and endorsements. | ****
| **** Services** | `#services` | `src/pages/ServicesPage.tsx` | Interactive blueprints for high-demand AI-era services, client delivery guarantees, and underlying capabilities. | ****
| **** Skills** | `#skills` | `src/pages/SkillsPage.tsx` | Filterable technical skills matrix with outcomes plus a recruiter fast-track resume & interview request form. | ****
| **** Projects** | `#projects` | `src/pages/ProjectsPage.tsx` | Filterable AI and full-stack case studies with problem/solution breakdowns and quantified metrics. | ****
| **** Playbooks** | `#playbooks` | `src/pages/LearningPage.tsx` | Audio architecture walkthrough player, filterable technical guides, and article reader modal. | ****
| **** Hire Me **** | `#contact` | `src/pages/ContactPage.tsx` | Direct interview scheduling and client AI project proposal form with pathway switching. | ****

> **** Legacy Route Redirects:** Previous hash URLs (`#seeking` → `#skills`, `#peak` → `#projects`, `#contractor-hub` → `#services`, `#learning` → `#playbooks`) are gracefully mapped in `src/App.tsx` so older links continue to work. ****

---

#### AI-Era Skills & Services Highlighted ####

#### Core Skill Pillars ####

| Pillar | Key Technologies & Capabilities |
| :--- | :--- |
| **** 01. AI & LLM Systems** | Gemini & OpenAI SDKs, MCP (Model Context Protocol), LangGraph & AI Agents, Hybrid RAG & Reranking, Multimodal (Vision & Audio), LLM Evals & Guardrails | ****
| **** 02. Full-Stack Engineering** | React 19 & Next.js, TypeScript, Tailwind CSS, Node.js & Express, REST, GraphQL & Streaming SSE, Playwright & Vitest |
| **** 03. Workflow Automation** | n8n, Make & Webhook Workflows, Custom AI Copilots, Structured PDF & OCR Parsing, Google Workspace & CRM Bots, Function & Tool Calling, Human-in-the-        Loop Approval UI |
| **** 04. Cloud & Data Platforms** | PostgreSQL, pgvector & Pinecone, Python & FastAPI, Firebase / Firestore, Docker & Cloud Run, GitHub Actions CI/CD, Auth, RBAC & PII Redaction |

#### High-Demand Services ####

1. **** Custom AI Copilots & Enterprise RAG** — Private, citation-backed assistants over company SOPs, PDFs, and databases with guardrails and access control. ****
2. **** Autonomous Workflow & Lead Automation** — Structured extraction, CRM enrichment, webhook bridges, and human-in-the-loop review queues. ****
3. **** AI-First SaaS & MVP Product Engineering** — End-to-end TypeScript/React frontends, secure server-side AI proxy routes, testing, and cloud deployment. ****
4. **** Legacy Web Modernisation & AI Readiness** — Performance upgrades, strict TypeScript migration, unified API layers, and team handover documentation. ****

---

#### Design System ####

All design tokens are declared in `src/index.css` using Tailwind CSS v4 `@theme` variables.

#### Color Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **** Midnight Blue** (`--color-midnight`) | `#121438` | Primary dark section surfaces, hero overlay, footer, and light-mode ink headings | ****
| **** Coral** (`--color-coral`) | `#FF6930` | Primary focal accent, CTAs, active tabs, editorial indexes, and highlight banners | ****
| **** Plum** (`--color-plum`) | `#D9ABFF` | Secondary accent for candidate/recruiter kickers, dark-section links, and outlined actions | ****
| **** Charcoal** (`--color-charcoal`) | `#282828` | Body copy on light backgrounds | ****
| **** Mist** (`--color-mist`) | `#F5F5F5` | Subtle alternating light surface and card background | ****
| **** White **** | `#FFFFFF` | Primary light canvas and dark-section typography | ****

### Typography

- **** Display (`--font-display`):** `Poppins` (Hero headlines and brand wordmark) ****
- **** Body & Headings (`--font-sans`):** `Lexend` (Readable prose, section headings, navigation)
- **** Technical & Data (`--font-mono`):** `JetBrains Mono` (Tech stacks, indices, timestamps, and metrics with `tabular-nums`)

Google Fonts are loaded in `index.html`.

---

#### Tech Stack

- **Framework:** React `^19.0.1` & React DOM `^19.0.1`
- **Language:** TypeScript `^7.0.2`
- **Build Tool:** Vite `^8.3.0` with `@vitejs/plugin-react`
- **Styling:** Tailwind CSS `^4.3.3` via `@tailwindcss/vite`
- **Icons:** `lucide-react` `^0.546.0`
- **Pre-installed Backend/AI Packages:** `@google/genai`, `express`, `dotenv`, `tsx` *(available in `package.json` for extending with live Gemini API proxy routes)*

---

## Project Structure

```text
/
├── index.html                        # HTML entry point, SEO/OpenGraph meta tags, Google Fonts
├── metadata.json                     # App metadata configuration
├── package.json                      # Dependencies and npm scripts
├── tsconfig.json                     # TypeScript compiler configuration
├── vite.config.ts                    # Vite plugins, aliases, and src/assets copy hook
├── .env.example                      # Example environment variable template
├── README.md                         # Project documentation
└── src/
    ├── main.tsx                      # React root mount
    ├── App.tsx                       # Root layout and hash-based multi-page routing
    ├── index.css                     # Tailwind CSS v4 imports, theme tokens & base rules
    ├── assets/
    │   └── images/
    │       ├── hero_tech_studio_hijab_*.jpg
    │       ├── leadership_summit_hijab_*.jpg
    │       ├── podcast_studio_hijab_*.jpg
    │       ├── portrait_engineer_hijab_*.jpg
    │       └── practice_collab_hijab_*.jpg
    ├── data/
    │   └── consultancyData.ts        # Centralized content: skills, services, projects, values, playbooks
    ├── components/
    │   ├── Header.tsx                # Floating adaptive crystal-clear glass navbar & mobile drawer
    │   ├── SparkMark.tsx             # Custom geometric brand icon
    │   ├── HeroSection.tsx           # Full-bleed hero, rotating titles, CTAs & proof strip
    │   ├── PracticesSection.tsx      # Audience toggle, expectations, skill pillars & services
    │   ├── CaseStudiesSection.tsx    # Filterable case studies, endorsements & interview banner
    │   ├── AboutValuesSection.tsx    # Candidate snapshot, portrait & engineering values
    │   ├── LearningHubSection.tsx    # Walkthrough player, fast-track modal & playbooks
    │   ├── ConsultationSection.tsx   # Dual-mode contact & interview invitation form
    │   ├── EditorialImage.tsx        # Resilient image wrapper with styled fallback
    │   └── Footer.tsx                # Site links, copyright & contact info
    └── pages/
        ├── AboutPage.tsx             # Dedicated About & Profile page
        ├── ServicesPage.tsx          # Dedicated AI-Era Services page
        ├── SkillsPage.tsx            # Dedicated filterable Skills & Fast-Track page
        ├── ProjectsPage.tsx          # Dedicated Case Studies page
        ├── LearningPage.tsx          # Dedicated Playbooks & Architecture Briefings page
        └── ContactPage.tsx           # Dedicated Hire Me / Contact page
```

---

## Getting Started

### Prerequisites

- **Node.js** `18+` (LTS recommended)
- **npm** (or **Bun**, since `bun.lock` is included)

### Installation

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd <repository-folder>

# 2. Install dependencies
npm install

# 3. Start the local development server (runs on port 3000)
npm run dev
```

Open `http://localhost:3000` in your browser to view the application.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server on port `3000` (`--host=0.0.0.0`). |
| `npm run build` | Builds the optimized production bundle into `dist/` and copies `src/assets/`. |
| `npm run preview` | Serves the production build locally for final testing. |
| `npm run lint` | Runs strict TypeScript type-checking via `tsc --noEmit`. |
| `npm run clean` | Removes the `dist/` directory and build artifacts. |

---

## Environment Variables

This portfolio currently runs as a client-side React SPA with zero required secrets to run or deploy.

A `.env.example` file is included as a template if you later add server-side API endpoints (for example, live form email delivery or a Gemini-powered Q&A proxy):

```env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="MY_APP_URL"
```

> **Security Note:** Never expose private API keys directly in client-side components or commit `.env` files to Git. Always route private model or email calls through a secure backend endpoint.

---

## Customization Guide

All portfolio content is cleanly separated from UI components, making updates fast and safe:

1. **Update Skills, Services, Projects & Testimonials:**
   Edit `src/data/consultancyData.ts` (`TARGET_ROLES`, `RECRUITER_EXPECTATIONS`, `CLIENT_EXPECTATIONS`, `CORE_SKILL_GROUPS`, `AI_ERA_SERVICES`, `PORTFOLIO_CASE_STUDIES`, `CORE_VALUES`, `RECRUITER_TESTIMONIALS`, `WALKTHROUGH_SESSIONS`, `LEARNING_ARTICLES`).
2. **Update Name, Email & Navigation Links:**
   - Brand name & CTA: `src/components/Header.tsx` and `src/components/Footer.tsx`
   - Contact email: `src/components/ConsultationSection.tsx`, `src/pages/ContactPage.tsx`, and `src/components/Footer.tsx`
   - SEO & social share meta tags: `index.html`
3. **Update Theme Colors or Fonts:**
   Modify the `@theme` tokens in `src/index.css` and font imports in `index.html`.
4. **Swap Images:**
   Place updated photography inside `src/assets/images/` and update the matching `src="/src/assets/images/..."` props in `HeroSection.tsx`, `AboutValuesSection.tsx`, `LearningHubSection.tsx`, `AboutPage.tsx`, `ServicesPage.tsx`, `ProjectsPage.tsx`, and `LearningPage.tsx`.
5. **Connect Real Form Submissions:**
   Replace the simulated `setSubmitted(true)` handlers in `ConsultationSection.tsx`, `SkillsPage.tsx`, and `LearningHubSection.tsx` with a `fetch()` call to your backend API, Formspree, Resend, or CRM webhook.

---

## Accessibility & Performance

- **Balanced Typography:** `text-wrap: balance` applied to headings (`h1`–`h4`) to prevent orphan words.
- **Reduced Motion Support:** Respects `@media (prefers-reduced-motion: reduce)` globally in `src/index.css`.
- **Tabular Numerals:** `.tabular-nums` applied to indices, timers, and metrics for crisp alignment.
- **Keyboard & Dialog Support:** Semantic `tablist`/`tab` roles, visible `focus-visible` outlines, and `Escape` key closing on the mobile menu and modals.
- **Contrast & Touch Targets:** High-contrast foreground/background pairings across both midnight-blue and white sections, including adaptive text shadows on the transparent glass header.

---

## Contact

Interested in hiring **Rowshanara Akhter** for an **AI Engineer**, **Full-Stack Developer**, or **AI Automation** role—or collaborating on a custom AI product?

- **Email:** [rowshanaraakhter9@gmail.com](mailto:rowshanaraakhter9@gmail.com)
- **Portfolio:** Use the **Hire Me** button on the live site to send an interview invitation or project brief.

---

*Built with care for clarity, speed, and modern AI-era engineering.*
