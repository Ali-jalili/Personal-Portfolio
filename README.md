# Personal Portfolio

This repository contains the personal frontend developer portfolio of [Ali Jalili](https://github.com/Ali-jalili). It is a single-page React application that presents:

- Independent software projects and case studies.
- Technical skills and technologies.
- A developer's approach to frontend development.
- Resume and contact information.

Live site: <https://ali-jalili.vercel.app/>

## Features

- **Bilingual content** — full English and Persian (Farsi) translations, switchable at runtime.
- **RTL and LTR layout** — document direction and logical alignment switch with the language.
- **Light and dark themes** — a theme toggle persisted to `localStorage`.
- **Responsive layout** — distinct compositions for mobile, tablet, and desktop.
- **Project showcase** — a layered, animated project stage with a selector and a detailed case-study modal for each project.
- **Interactive UI** — reveal-on-scroll and pointer-tracked 3D effects using Framer Motion.
- **Lazy-loaded sections** — below-the-fold sections are code-split with `React.lazy` and `Suspense` into separate chunks that load asynchronously after mount, keeping the initial bundle small.

## Tech stack

| Area                 | Technologies                                             |
| -------------------- | -------------------------------------------------------- |
| Framework & language | React 19, TypeScript                                     |
| Build tooling        | Vite                                                     |
| Styling & UI         | Tailwind CSS v4, design tokens via CSS custom properties |
| Animation            | Framer Motion                                            |
| Icons                | Lucide React                                             |

The app is a client-rendered single page that uses in-page anchors for navigation rather than a client-side router. Project content is static TypeScript data, so there is no external data fetching or form library at runtime.

## Featured projects

| Project       | Description                                                                                                                                                                | Links                                                                                                                |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **FailStack** | Incident postmortem platform for documenting failures, analyzing root causes, and publishing engineering lessons, with role-scoped access via database row-level security. | [Live demo](https://failstack.vercel.app/) · [Source](https://github.com/Ali-jalili/FailStack)                       |
| **DevDesk**   | Browser-based API workspace for organizing endpoint documentation, managing environment-aware requests, and inspecting live responses.                                     | [Live demo](https://devdesk-omega.vercel.app/) · [Source](https://github.com/Ali-jalili/DevDesk)                     |
| **FormFlow**  | Form platform for building, publishing, and managing forms with a searchable response inbox.                                                                               | [Live demo](https://form-flow-fawn.vercel.app/) · [Source](https://github.com/Ali-jalili/FormFlow)                   |
| **NexusOS**   | Multi-role SaaS system for managing an agency, where clients, admins, and developers collaborate in a single dashboard with row-level security.                            | [Live demo](https://nexus-os-dashboard-seven.vercel.app/) · [Source](https://github.com/Ali-jalili/NexusOS-Platform) |

## Getting started

### Prerequisites

- Node.js
- [pnpm](https://pnpm.io)

### Install and run

```bash
git clone https://github.com/Ali-jalili/Personal-Portfolio.git
cd Personal-Portfolio
pnpm install
pnpm dev
```

The development server starts at <http://127.0.0.1:5182>.

### Available commands

| Command        | Description                                          |
| -------------- | ---------------------------------------------------- |
| `pnpm dev`     | Start the local development server.                  |
| `pnpm build`   | Type-check and create a production build in `dist/`. |
| `pnpm preview` | Preview the production build locally.                |
| `pnpm lint`    | Run ESLint across the project.                       |

## Project structure

```text
src/
├── assets/        # Images and fonts
├── components/    # Shared UI components (lazy sections, theme toggle, footer)
├── data/          # Project content
├── features/      # Page sections: hero, about, skills, projects, resume, etc.
├── hooks/         # Reusable React hooks
├── i18n/          # Language provider and English/Persian translations
├── layouts/       # Page layout and navigation
└── types/         # Shared TypeScript types
public/            # Static assets, social preview image, and resume
```

## Current status

Ali is strengthening frontend engineering skills, deepening technical understanding, and preparing to contribute to a development team. He is open to frontend opportunities.

## Contact

- **Email:** <mailto:ali.jalili.dev@gmail.com>
- **LinkedIn:** <https://www.linkedin.com/in/ali--jalili>
- **GitHub:** <https://github.com/Ali-jalili>
