<div align="center">

# Shivam Aggarwal — Portfolio

Personal portfolio website for **Shivam Aggarwal** (Computer Science Engineer · AI Specialization), built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS**.

[![Live Site](https://img.shields.io/badge/Live-www.ashivam.in-000?style=for-the-badge&logo=vercel&logoColor=white)](https://www.ashivam.in)
&nbsp;
[![GitHub](https://img.shields.io/badge/GitHub-Ashivam3845-181717?style=for-the-badge&logo=github)](https://github.com/Ashivam3845/Portfolio)
&nbsp;
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ashivam179-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/ashivam179)

</div>

---

## Highlights

- **Dual-Theme Design & Animations**:
  - **Dark Mode (*Obsidian Cosmos*)**: Midnight palette, drifting amber/violet constellation canvas, glassmorphic code terminal, and glowing radial accents.
  - **Light Mode (*Architectural Studio*)**: Warm ivory paper surface (`#F8F7F4`), magnetic dot-matrix drafting grid with a subtle daylight wave and cobalt/teal cursor lens, and elevated studio-white cards.
- **Dedicated Pages**:
  - `/` — Hero, live dashboard, featured projects, recent writing, experience timeline, education, achievements, patents, certifications, and technical skills.
  - `/projects` — Projects showcase.
  - `/achievements` — Hackathon wins, milestones, and filed patents.
  - `/certifications` — Certifications and credentials.
  - `/blog` & `/blog/[slug]` — Markdown blog with syntax highlighting (`rehype-pretty-code` + Shiki), `rehype-sanitize`, automatic table of contents, reading time, and RSS feed (`/feed.xml`).
- **Live Dashboard Integrations**:
  - **GitHub** contribution heatmap & repo star count
  - **Spotify** last-played track with dynamic album-color spotlight
  - **WakaTime** all-time coding hours counter
- **Security & Performance**: CSP and HTTP security headers configured in `next.config.ts`, URL sanitization via `src/lib/safe-url.ts`, and centralized site config in `src/lib/site.ts`.

## Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 15 (App Router) · React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 · CSS Modules |
| **Animation** | Motion / Framer Motion · View Transitions · HTML5 Canvas |
| **Content** | Markdown (`remark` / `rehype` / `rehype-sanitize` / `rehype-pretty-code`) |
| **APIs** | GitHub GraphQL/REST · Spotify Web API · WakaTime API |
| **Hosting** | Vercel |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint
npm run lint
```

### Environment Variables (Optional)

Copy `.env.example` to `.env.local` and fill in any integrations you want active. The site falls back gracefully without them.

```bash
WAKATIME_API_KEY=
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=
SPOTIFY_REFRESH_TOKEN=
GITHUB_TOKEN=
GITHUB_USERNAME=Ashivam3845
GITHUB_REPO=Ashivam3845/Portfolio
```

## Project Structure

- `src/app/` — App Router pages, API routes, RSS feed, sitemap, robots, and OG images
- `src/components/home/` — Homepage sections (`hero`, `dashboard`, `projects`, `writing`, `experience`, `credentials`)
- `src/components/layout/` — Shared `Navbar`, `Footer`, and `SectionHeading`
- `src/components/ui/` — Reusable animated primitives (`cursor-field`, `agent-terminal`, `globe`, `tracing-beam`, etc.)
- `src/data/data.tsx` — Centralized profile, experience, education, projects, patents, achievements, certifications, skills, and tools data
- `src/content/blog/` — Markdown blog posts (cover graphics in `public/blog/`)
- `src/lib/site.ts` — Canonical URL, host, metadata, and social links

---

## License & Attribution

The application source code is derived from an Apache License 2.0-licensed portfolio codebase. See [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE) for full license terms and required copyright/attribution notices. All personal content on this site (Shivam Aggarwal's resume details, projects, writing, patents, and curated visuals) belongs to Shivam Aggarwal.

---

<div align="center">

Built by [Shivam Aggarwal](https://github.com/Ashivam3845) · [www.ashivam.in](https://www.ashivam.in)

</div>
