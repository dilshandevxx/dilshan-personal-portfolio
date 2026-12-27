# Dilshan K. — Editorial Personal Website & Portfolio

An editorial-style personal website combining a digital-book landing page with a software engineering portfolio. Built with Next.js App Router, TypeScript, and CSS Custom Properties.

---

## Architecture Overview

1. **Home (`/`)** — introduction, selected work, technical expertise, writing and contact.
2. **About and résumé (`/about`, `/resume`)** — background, project experience and a printable CV.
3. **Projects (`/projects`)** — existing repositories and a separately labelled engineering roadmap.
4. **Project details (`/projects/[slug]`)** — overview, architecture, technical scope, risks, and GitHub documentation link.

## Contact

The homepage offers a direct email link and copy action using `portfolioProfile.email` in `src/data/content.ts`.
To enable the optional web form, set the server-only variables `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` before building. Use a sender from a verified domain with [Resend](https://resend.com/docs/api-reference/emails/send-email). Restart the development server or rebuild after changing these settings.

## Project portfolio and roadmap

The project catalogue deliberately separates existing work from future proposals:

- **Existing repository** — a repository and supporting README/source are present; completion and claims still require review.
- **Planned** — a documentation-only proposal. It is not represented as implemented or production-tested.

Each planned project has a [dedicated GitHub repository](./project-proposals/README.md) with its own README. On the [Projects page](https://heydilshan.me/projects), select **Planned** and open the repository directory. Choose a project to read its proposal and clone the repository from GitHub.

For a new proposal, create its repository first. Add the repository name as the slug in `src/data/content.ts` and link it in the directory. Keep the proposal and future implementation together in that repository.

## Theming & Visual System

### 4 Coordinated Base Themes (`data-theme`)
- **Dark Moss** — matte charcoal surfaces and warm off-white typography.
- **Paper** — warm ivory background and dark charcoal text.
- **Sage** — muted green-grey surfaces and forest-green text.
- **Sandstone** — warm beige surfaces and roasted brown typography.

### 6 Accessible Accents (`data-accent`)
Sage Green, Muted Blue, Terracotta, Lavender, Burgundy, and Graphite.

## Centralized Project Data

The Projects page is driven by:

```text
src/data/content.ts
src/data/projects.ts
src/components/ProjectCard.tsx
src/app/projects/page.tsx
src/app/projects/[slug]/page.tsx
project-proposals/README.md
```

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

---

## Portfolio integrity

Do not publish invented metrics, unverified deployment claims, or planned systems as completed work. Add evidence for implementation status, tests, deployment, performance, security, and reliability before promoting a project to completed status.
