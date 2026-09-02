# Tint Wai Yan Min — Portfolio (Next.js)

A full-stack developer portfolio built with **Next.js**, **React**, and **TypeScript**. Migrated from the original Vite + React site with the same ocean-ink editorial design, content, and interactions.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- React 19 + TypeScript
- CSS (no Tailwind — custom design system)
- Optional [Formspree](https://formspree.io/) contact form delivery

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and set your Formspree form ID for direct contact form submission:

```bash
NEXT_PUBLIC_FORMSPREE_ID=your-formspree-id
```

Without this, the contact form falls back to opening the user's email client.

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Production build         |
| `npm run start`| Serve production build   |
| `npm run lint` | Run ESLint               |

## Project structure

```
src/
├── app/           # Next.js App Router (layout, page, globals.css)
├── components/    # UI sections (Hero, Navbar, Projects, etc.)
├── data/          # Portfolio content (content.ts)
└── utils/         # Scroll helpers
public/
├── images/        # Project screenshots and profile photo
└── resumes/       # CV PDFs (download dropdown)
```

## Deploy

Deploy to [Vercel](https://vercel.com), Netlify, or any Node.js host that supports Next.js:

```bash
npm run build
npm run start
```
