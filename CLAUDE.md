# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 portfolio website for **Shivam Aggarwal**, built with React 19, TypeScript, and Tailwind CSS. The site features a dual-theme design (dark *Obsidian Cosmos* and light *Architectural Studio*), animated UI components, dedicated pages for projects/achievements/certifications/blog, third-party API integrations (Spotify, WakaTime, GitHub), and a Markdown blog with security hardening.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Lint code
npm run lint
```

## Architecture Overview

### App Structure
- **Next.js App Router**: `src/app/`
- **Routes**:
  - `/` — Main portfolio page (`Hero`, `Dashboard`, `Projects`, `Writing`, `Experience`, `Credentials`)
  - `/projects` — Projects showcase page
  - `/achievements` — Achievements and patents page
  - `/certifications` — Certifications page
  - `/blog` & `/blog/[slug]` — Markdown blog with `rehype-sanitize`, `rehype-pretty-code`, and TOC
  - `/feed.xml`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`
- **Layout System**: Root layout (`src/app/layout.tsx`) wraps all pages with:
  - `ThemeProvider` (defaults to dark theme)
  - `CursorField` dual-theme ambient canvas animation
  - Global `Navbar`, `CommandPalette`, and `Footer`
  - Geist Sans, Geist Mono, Instrument Serif, and Pacifico fonts

### Component Organization
1. **`src/components/ui/`** — Reusable UI primitives and animated components (`agent-terminal.tsx`, `cursor-field.tsx`, `blur-fade.tsx`, `tracing-beam.tsx`, `globe.tsx`, `marquee.tsx`, `number-ticker.tsx`, etc.)
2. **`src/components/home/`** — Homepage feature sections (`hero.tsx`, `dashboard.tsx`, `projects.tsx`, `writing.tsx`, `experience.tsx`, `credentials.tsx`, `github-heatmap.tsx`)
3. **`src/components/layout/`** — Shared layout components (`navbar.tsx`, `footer.tsx`, `section-heading.tsx`)
4. **`src/components/projects/`** — Dedicated projects showcase components
5. **`src/components/blog/`** — Table of contents and copy code button helpers
6. **`src/components/command-palette/`** — Keyboard command palette (`Ctrl+K` / `Cmd+K`)
7. **`src/components/magicui/`** — MagicUI components (`lens.tsx`, `rainbow-button.tsx`, `scratch-to-reveal.tsx`)

### Data & Configuration
- **Central Site Config**: `src/lib/site.ts` (`SITE_URL`, `SITE_HOST`, `SITE_NAME`, `GITHUB_REPO`, etc.)
- **URL Validation**: `src/lib/safe-url.ts` (`safeExternalUrl`)
- **Central Content Data**: `src/data/data.tsx` (`profile`, `experience`, `education`, `projects`, `patents`, `achievements`, `certifications`, `skills`, `contact`, `nav`, `tools`, `scratchGifs`)

### API Routes
- `src/app/api/spotify/route.ts` — Recently played track from Spotify
- `src/app/api/wakatime/route.ts` — All-time coding hours from WakaTime
- `src/app/api/github/route.ts` — GitHub contribution heatmap data
- `src/app/api/github-stars/route.ts` — GitHub repository star count

### Styling System
- **Tailwind CSS v4** with `tailwind.config.js` custom keyframes and `@tailwindcss/typography`
- **Dual-theme palette** in `src/app/globals.css`:
  - `:root` — Warm ivory *Architectural Studio* light theme with indigo/teal accents
  - `.dark` — Obsidian dark theme with amber/violet accents

### Security
- Security headers and CSP configured in `next.config.ts`
- Markdown sanitized via `rehype-sanitize` before `rehype-slug` and `rehype-pretty-code`
- External URLs validated via `safeExternalUrl`

## Development Notes
- Always use `@/` import alias (maps to `src/*`)
- Update `src/data/data.tsx` for content changes
- Add blog posts as `.md` files in `src/content/blog/` with cover images in `public/blog/`
- Note: `LICENSE` and `NOTICE` must remain intact per Apache License 2.0 requirements
