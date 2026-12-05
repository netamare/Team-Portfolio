# AderaTech Portfolio

A responsive, single-page creative technology team portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Run `npm run lint` and `npm run build` to check the project.

## Replace sample content

- Team profiles and social links: `data/team.ts` (all three identities and portraits are placeholders).
- Project cards, categories, and preview images: `data/projects.ts` (project names, links, and descriptions are sample content).
- Capabilities and milestones: `data/content.ts` (milestones are placeholders).
- Contact email and social profiles: `components/sections/contact.tsx`.

The contact form performs browser-side required field and email validation. It currently shows a local confirmation and does not send or store submissions.
