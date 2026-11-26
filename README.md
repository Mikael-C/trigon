# TRIGON — Wealth by Design (website)

React 19 + TypeScript + Vite. No UI framework; all styling is in `src/index.css`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, cPanel, S3, etc.).

## Editing content

All copy, links, FAQs, journey stages and leadership levels live in `src/data/content.ts`.

- `LEVELS` uses placeholder level names — replace them with the official rank names from the compensation plan.
- Bonus rates and plan durations are intentionally not hard-coded; add them to `content.ts` once confirmed.
- Logos and icons are in `public/assets/` (taken from the existing trigon.gold site).

## Structure

- `src/components/Nav.tsx` — sticky header + mobile menu
- `src/components/Hero.tsx` — hero and marquee
- `src/components/Sections.tsx` — The Trigon, Ecosystem, Opportunities, Leadership, Global
- `src/components/Journey.tsx` — interactive 5-stage journey
- `src/components/Contact.tsx` — FAQ, contact form (opens the visitor's email app to info@trigon.gold), footer
- `src/components/Assistant.tsx` — support assistant chat widget. It answers from a local knowledge base; replace `getReply` with a call to your own backend to connect a live AI model.
