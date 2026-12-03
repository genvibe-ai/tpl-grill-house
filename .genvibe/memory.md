# Halden grill house template: project memory

A one-page site for a fictional charcoal grill restaurant ("Halden"). Night, firelight, true black, cream type.
Built to be rebranded: almost every change starts in `src/content.ts`. Stack: Vite 8, React 19, TypeScript,
Tailwind CSS 4 (@tailwindcss/vite), motion (`motion/react`), Fontsource fonts. No backend, no env vars, no icons.
Commands: `yarn dev` · `yarn build` · `yarn preview` · `yarn typecheck`.

## File map
- `src/content.ts`: ALL words, nav, the menu and its prices, hours, address, colours (`theme.colors`), the embers'
  colours (`theme.embers`), picture paths with alt text and sizes (`images`).
- `src/types.ts`: shapes of everything in content.ts (add a field here first, then use it).
- `src/App.tsx`: section order inside `<MotionConfig reducedMotion="user">`; the skip link.
- `src/main.tsx`: font imports + `applyTheme()` (writes theme colours to CSS variables, sets title and description).
- `src/index.css`: Tailwind tokens mapped to `--theme-*`, fonts, `--gutter`, the `pill` and `leader` utilities, and
  the whole first screen as plain CSS under `.hero-fire` (ported from the approved mockup; edit with care).
- `src/components/sections/*`: Hero (first screen), Fire, Menu, Room, PrivateDining, Visit, Footer.
- `src/components/ui/*`: `Embers` (canvas), `RiseLines` (display lines that rise once), `Reveal` (fade and lift once),
  `Drift` (picture that drifts against the scroll), `Pill` (the one button).
- `src/lib/motion.ts`: `EASE_RISE`, `IN_VIEW`. `public/images/*.webp`: all pictures. `public/favicon.svg`: brand mark.
- `index.html`: static title, description, Open Graph tags, theme colour and a preload of the hero picture.

## Design tokens
- Colours (content.ts → `theme.colors`): canvas #050403 (true black), fg #f6ecdf (cream), muted cream at 70%,
  accent #ff7a2f (ember), ink #0a0806 (text on the pill), flame #ffb873 (light end of the lit headline line).
- Tailwind names: `bg-canvas text-fg bg-fg text-muted text-accent text-ink text-flame border-line`.
- ONE colour per page: the ember accent appears only as firelight (pictures, embers, the headline's last line) and at
  most one small detail per section (the coal picture's caption lead, the menu's book link underline, the closing embers).
- Fonts: display `font-display` = Abril Fatface (headlines, section headings, menu group names, the brand); body =
  Instrument Sans Variable. Change both in `src/main.tsx` (Fontsource import) and `src/index.css` (`--font-display`,
  `--font-sans`, and the `.hero-fire` rules that name `var(--font-display)`).
- ONE button style: the cream `pill` ("Book a table"), `pill-large` only for the closing line. No other buttons.
- Side margin: `px-gutter` (= the first screen's clamp(20px, 3.4vw, 56px)); content column max 1480px.
- Motion: slow and physical only. The hero picture pushes in (26 s, alternate); headline lines rise once; embers drift
  up; section headlines rise once on scroll (`RiseLines`); text fades up once (`Reveal`); pictures drift (`Drift`).

## Sections (top → bottom, `id` = nav anchor)
Hero `#top` (header with nav) → Fire `#fire` → Menu `#menu` → Room `#room` → PrivateDining `#private` → Visit `#visit`
→ Footer. Nav: Menu → #menu, The fire → #fire, Private dining → #private; "Book a table" → #visit.

## How the first screen works (`.hero-fire`, Hero.tsx)
Layers back to front: `.plate` (fire.webp, object-position 64% 58%, 43% 62% on phones) → `.shade` (two gradients) →
`h1` (z 1) → `.front` (fire-fg.webp: only the bright parts of the SAME photo, same size, position and push-in, clipped
to the lower 39% with `clip-path`, brightened and saturated, z 2: flame passes in front of the letters) → canvas embers
(z 3) → nav and `.foot` (z 4). The headline is `min(14.4vw, 22.5vh)`, 26.5vw on phones (under 760 px). Its last line
is filled cream to flame with `background-clip: text`. Each line is clipped by its own box and rises once (CSS
keyframes, delay 0.12 s per line). Under 760 px only the first nav link stays and the foot text stands on a dark band.
- To swap the photo: replace fire.webp AND make a new fire-fg.webp from the same picture (keep only the brightest
  flame and sparks, black elsewhere, or transparent); if you cannot, delete the `.front` image in Hero.tsx.

## How the embers work (`ui/Embers.tsx`)
A canvas of `count` embers. Each is born inside a field (fractions of the canvas: `HERO_FIELD` over the coals,
`LOW_FIELD` low across the closing line), rises with a little wobble, and is drawn as a short streak whose colour runs
from `theme.embers.hot` to `cool` as it ages, with a soft `glow`. It draws only while on screen and pauses in a hidden
tab. Less motion: one still frame. Counts: `hero.embers`, `visit.embers`.

## How to rebrand
1. Name, words, menu, prices, hours, address, phone: edit the objects in `src/content.ts`. Headline-like fields are
   arrays, one entry per line (`hero.headline`, `fire.statement`, `visit.closing`); keep each line short.
2. Colours: `theme.colors` and `theme.embers`. Mirror the canvas colour in index.html (`theme-color`, inline style)
   and recolour `public/favicon.svg`.
3. Pictures: replace files in `public/images/` keeping names (WebP, under 350 KB; hero under 450 KB), or change paths
   in `images` and update alt, width and height. Sizes now: fire and fire-fg 2560×1440, coals 1200×1600,
   dish 1200×900, room 2560×1440 (its dark top holds the line of type), table 1400×1050.
4. Mirror title and description in `index.html` (and the preload path if the hero picture changes).

## Rules
- Keep content in `content.ts`; never hard-code words, prices, links or colours in components.
- One display typeface, one colour per headline, one button style, one accent used sparingly.
- No cards, icon rows, statistics rows, logo strips, testimonial grids or glows on buttons. No arrows pointing up
  and right on links that stay on the page.
- Every headline must fit whole from 360 px to 1920 px; no sideways scroll.
- Keep `MotionConfig reducedMotion="user"`, `useReducedMotion` in Drift, and the still frame in Embers.
- No Next.js, no server code, no env vars. Run `yarn typecheck && yarn build` after edits.
