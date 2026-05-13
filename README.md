# Ad Lab — VSL Landing Page

Standalone Next.js mini-site for the Ad Lab 1-on-1 Meta Ads coaching offer by Brad Brown.

Tight, premium, ~3-screen-tall page with cinematic animations, swappable design tokens, and a GHL calendar embed slot wrapped in a custom premium frame.

---

## Quick start

```bash
cd adlab
npm install
npm run dev
# → http://localhost:3000
```

For production:

```bash
npm run build
npm start
```

---

## Stack

- **Next.js 15** (App Router)
- **React 18** + TypeScript
- **Tailwind CSS 3** for layout utilities
- **CSS custom properties** for design tokens (palette swap in one line)
- **Framer Motion** for scroll reveals, staggers, hero animation
- **Lucide React** for icons

---

## Page structure (3 screens)

| Screen | Sections |
|--------|----------|
| 1 | Glass-blur nav · Hero (eyebrow → headline → sub → CTAs → trust strip → 16:9 video) |
| 2 | Three Levels (Foundation / Optimization / Scale) · Process (4 steps) |
| 3 | About Brad · Testimonials · Premium-framed GHL booking · Footer |

---

## What to plug in (3 things)

All wiring happens in **`src/lib/content.ts`** — no need to touch components.

```ts
export const SITE = {
  // 1) Drop your GoHighLevel calendar embed URL here.
  //    Section will swap from "Calendar loading…" placeholder to live iframe.
  ghlCalendarUrl: "https://api.leadconnectorhq.com/widget/booking/XXXXXXXX",

  // 2) Drop a video URL (Vimeo / YouTube / Wistia / direct .mp4) here.
  //    Hero will swap from the styled play-button placeholder to a live player.
  videoUrl: "https://player.vimeo.com/video/XXXXXXXXX",

  // 3) Drop Brad's portrait into /public/images/brad.jpg, then point this at it.
  //    About section will swap from "BB" monogram placeholder to the photo.
  bradPortrait: "/images/brad.jpg",
};
```

You can also tweak any copy — headline, subhead, testimonials, level bullet lists, FAQ — in the same file.

---

## Swapping palettes

Three premium palettes ship with the page. To experiment, open **`src/app/layout.tsx`** and change `data-palette`:

```tsx
<html lang="en" data-palette="obsidian">   {/* default — coaching authority */}
<html lang="en" data-palette="ivory">      {/* AdLab one-pager match: red on white */}
<html lang="en" data-palette="navy">       {/* deep navy + electric, fintech-luxury */}
```

The palette definitions live at the top of **`src/app/globals.css`** — you can also clone one of those blocks and define your own (`data-palette="yourname"`).

What each palette changes: backgrounds, surface elevations, text, borders, accent (button/link/highlight color), the gradient borders on cards and the video frame, and the subtle film-grain overlay.

Typography (Fraunces display serif + Inter body sans) and spacing stay constant across palettes.

---

## File map

```
adlab/
├── src/
│   ├── app/
│   │   ├── layout.tsx          ← palette switch lives here (data-palette)
│   │   ├── page.tsx            ← composes all sections
│   │   └── globals.css         ← design tokens + component styles
│   ├── components/
│   │   ├── Nav.tsx             ← sticky glass nav (intensifies on scroll)
│   │   ├── Hero.tsx            ← screen 1
│   │   ├── VideoPlaceholder.tsx← swaps to iframe when SITE.videoUrl is set
│   │   ├── Levels.tsx          ← 3 coaching tiers
│   │   ├── Process.tsx         ← 4-step "how it works"
│   │   ├── About.tsx           ← Brad's bio + portrait placeholder
│   │   ├── Testimonials.tsx    ← 3 quote cards (edit copy in content.ts)
│   │   ├── Booking.tsx         ← premium-framed GHL slot
│   │   ├── Footer.tsx
│   │   └── Reveal.tsx          ← shared scroll-reveal + stagger helpers
│   └── lib/
│       └── content.ts          ← ALL copy + the 3 plug-in URLs/paths
├── public/                     ← create /images/brad.jpg etc. here
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Animations

- **Hero copy** fades up in sequence (eyebrow → headline → sub → CTAs → trust strip)
- **Video frame** zoom-fades in after copy settles
- **Section reveals** trigger on scroll, once per element (no annoying re-fires)
- **Level cards** stagger in with a 120 ms delay between each
- **Process steps** stagger horizontally on desktop
- **Nav** background blur + tint increase as the user scrolls past the hero
- **Buttons** lift + accent glow on hover
- **Reduced motion** is respected — animations collapse to opacity fades

---

## Customization cheatsheet

| To change | Edit |
|-----------|------|
| Headline / sub / CTAs | `src/lib/content.ts` → `HERO` |
| Three level cards | `src/lib/content.ts` → `LEVELS` |
| How-it-works steps | `src/lib/content.ts` → `PROCESS` |
| Brad's bio + bullets | `src/lib/content.ts` → `ABOUT` |
| Testimonials | `src/lib/content.ts` → `TESTIMONIALS` |
| Footer line | `src/lib/content.ts` → `FOOTER` |
| Palette | `src/app/layout.tsx` `data-palette` attribute |
| Define a new palette | `src/app/globals.css` — copy an existing `[data-palette="..."]` block |
| Spacing scale, radii, easing | `src/app/globals.css` `:root` block |

---

## Deploy

Drops straight onto Vercel — `vercel` from inside `/adlab` after `vercel login`. Or push to a Git repo and import in the Vercel dashboard.
