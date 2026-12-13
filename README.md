# Pratik Vats — Portfolio

Personal portfolio website built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, GSAP, Framer Motion, and Lenis.

## Features

- **Home (`/`)**: Hero profile snapshot, About & engineering focus areas, Top 3 featured projects (**IssuePilot**, **SpillTheTea**, **CivSim**), Skills & technologies, animated Education & milestones timeline, and Contact section.
- **All Projects (`/projects`)**: Full project archive with category filtering (`All`, `Java & Spring Boot`, `MERN / Real-Time`, `Full-Stack`), live deployment previews, and GitHub links.
- **Contact API (`/api/contact`)**: Validated `POST` endpoint supporting Resend email delivery when `RESEND_API_KEY` is configured, plus one-click email copy.
- **Resume**: Direct access to `public/Pratik_Vats_Resume_v8.pdf`.

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Styling**: Tailwind CSS v4 (`Geist`, `Geist Mono`, `Inter`)
- **Motion**: GSAP (`ScrollTrigger`), Framer Motion, Lenis smooth scroll
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. Optional environment variable for contact form email delivery (`.env.local`):

```env
RESEND_API_KEY=your_resend_api_key
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
