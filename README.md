# National Scholarship Portal — Frontend Prototype

A UI-only React prototype that demonstrates multi-role scholarship workflows (student, institute, state, ministry). This repository contains the frontend (no backend) and is intended as a design / interaction case study — useful for demos, UX reviews, and static prototypes.

Status: Frontend-only, mock data, no production auth or persistence.

## Quick highlights

- Purpose: UI prototype for multi-role scholarship workflows
- Scope: Frontend only (no backend, no DB, no real auth)
- Tech: React (Vite), Tailwind CSS, React Router, Bootstrap (React-Bootstrap) for some components

## Tech stack

- React (Vite)
- React Router DOM
- Tailwind CSS (primary styling)
- Bootstrap + React-Bootstrap (forms, tables, modals)
- Lucide React + React Icons
- Plain JavaScript (no TypeScript)

## What this project is (and is not)

- This is a UI-only prototype showcasing role-based navigation and flows.
- NOT a production app:
  - No backend or database
  - No persistence (no localStorage/sessionStorage/Firebase)
  - No real authentication or authorization
  - No server-side validation or real form submission
  - Minimal form validation (UI-only)

## Getting started

Prerequisites:
- Node.js (recommended LTS)
- npm

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

Create a production build:
```bash
npm run build
```

## Tailwind setup (notes for maintainers)

- Config file: `tailwind.config.js`
- PostCSS file: `postcss.config.js`
- Global CSS directives are in `src/index.css`:
  - `@tailwind base;`
  - `@tailwind components;`
  - `@tailwind utilities;`
- Tailwind scans:
  - `./index.html`
  - `./src/**/*.{js,jsx}`

## Project structure (high level)

src/
- assets/                 — static images, logos, icons
- components/
  - common/               — shared UI components (buttons, inputs)
  - layout/               — layout primitives used by pages
  - forms/                — reusable form controls
  - cards/, tables/, modals/
- data/                   — centralized mock data
  - mockSchemes.js
  - mockApplications.js
  - mockInstitutes.js
  - mockNotifications.js
  - mockDashboardStats.js
- layouts/
  - PublicLayout.jsx
  - DashboardLayout.jsx
- pages/
  - public/               — public pages (landing, docs)
  - auth/                 — login / auth-related UI
  - student/              — student flows & dashboard
  - institute/            — institute flows & dashboard
  - state/                — state admin flows
  - ministry/             — ministry admin flows
  - shared/               — shared pages/components used across roles
- routes/
  - AppRoutes.jsx         — route definitions and nested layouts
- utils/
- App.jsx
- main.jsx

## Notes for contributors / reviewers

- Mock data lives in `src/data` to make it easy to change scenarios.
- Role-based dashboards are organized under `src/pages` by module.
- Routing uses nested layouts: `PublicLayout` for public views and `DashboardLayout` for authenticated role views (UI routing only).
- If you add Tailwind classes, ensure the file path matches the scan configuration so classes are included in the build.

## Suggested next steps (if you want to expand this prototype)

- Add a simple backend mock server (json-server or Mirage) if you want realistic request/response flows.
- Add form validation (client-side) to demonstrate UI error handling.
- Add role-aware routing guards (still UI-only) to better simulate protected pages.

## License & contact

- License: (add license information here if desired)
- Maintainer: ParasJagdale
