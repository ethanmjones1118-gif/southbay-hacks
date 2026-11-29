# SouthBay Hacks

Single-page site for SouthBay Hacks — Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion.

## Edit your links
Open `src/App.tsx` and change the `CONFIG` object at the top:

- `waitlistUrl` — live Google Form waitlist link used by every "Join Waitlist" button
- `sponsorEmail` — shown in the Sponsors section and used for the prospectus mailto
- `prospectusUrl` — put a PDF at `public/prospectus.pdf`, or set to `""` to hide the link

## Develop
```bash
npm install
npm run dev
```

## Deploy
Push to GitHub and import into Vercel — it detects Vite automatically (build: `npm run build`, output: `dist`).

## Where things live
- `src/components/Hero.tsx` — hero, sticker positions (`STICKERS`), cursor parallax
- `src/components/Stickers.tsx` — the inline SVG die-cut sticker art
- `src/components/Sections.tsx` — Why Come, Tracks, Schedule, FAQ, Sponsors, Footer copy
- `src/components/Dock.tsx` — floating bottom navigation
