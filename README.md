# Mori Yaki

Website for Mori Yaki, a Japanese robatayaki restaurant in Istanbul ([@moriistanbul](https://www.instagram.com/moriistanbul/)).
Freelance build, June 2026.

- Next.js (App Router) with TypeScript, deployed on Vercel
- Turkish and English routes with `next-intl` (`messages/tr.json`, `messages/en.json`)
- Pages: home, story, menu, locations, the Sariyer branch, reservation, contact, KVKK notice
- The motion layer is hand-written: a dragon intro drawn on canvas, an ember field under the grill section,
  masked video, marquee, magnetic buttons, cursor trail and scroll reveals (`components/motion/`), with Lenis
  for smooth scrolling and Motion for transitions
- `design-refs/` holds the HTML studies the final design grew out of

## Run

```bash
npm install
npm run dev
```
