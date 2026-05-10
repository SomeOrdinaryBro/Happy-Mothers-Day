# Mother's Day Tribute — Claude Code Build Spec

## 1. Goal

Build an emotional, full-screen, tap-to-advance tribute experience. **Not a website. Not a scrolling page.** Think of it like a digital letter or quiet storybook: one full-screen "page" at a time, the viewer taps to move forward, and each page reveals its message with a graceful, cinematic animation.

The experience is for someone the writer calls "Amma." She was a lifelong teacher, a mother, a caregiver, and an extraordinary woman.

The viewer will be on an iPhone. Mobile-first is the priority. Desktop is secondary.

---

## 2. Cultural and tonal rules (read first, do not violate)

- **Never use her real name.** Always refer to her as "Amma."
- No photos. No avatars. No real images.
- No mention of separation, an ex, a relationship, or the writer's history.
- No romantic wording. No apologies. No guilt.
- Tone: warm, admiring, mature, sincere, respectful.
- The viewer will likely be the daughter (the writer's ex), who will share it with Amma.
- Final signature: **"Always with love and respect, Sajid"**

---

## 3. Tech stack

- Next.js (App Router) configured for **static export**
- TypeScript
- Tailwind CSS
- Framer Motion
- Single page (`/`), no routing between pages
- Each "page" is a full-viewport slide controlled by React state
- **Must deploy to Cloudflare Pages free tier as a fully static site.** Vercel and Netlify also acceptable but Cloudflare is the target host.
- No backend, no database, no auth, no API keys
- No server-side rendering, no API routes, no Edge Functions, no middleware
- No copyrighted assets bundled

### Required Next.js configuration for static export

In `next.config.js` (or `.mjs`):

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

module.exports = nextConfig;
```

This produces a fully static `out/` directory after `npm run build`. That directory is what gets deployed.

### Hard rules to keep static export valid

These Next.js features break static export and must NOT be used:

- No `getServerSideProps`, no `getInitialProps` with server fetches
- No API routes (`app/api/*` or `pages/api/*`)
- No `next/image` with remote sources requiring optimization (the `unoptimized: true` flag covers local images, but the project has no images anyway)
- No `next/headers`, no `cookies()`, no `headers()` from `next/headers`
- No middleware (`middleware.ts`)
- No dynamic route segments requiring `generateStaticParams` for unknown values
- No server actions
- No `revalidate`, no ISR

The whole experience runs client-side. There is exactly one route, `/`, and one client component tree.

---

## 4. UX paradigm — this is the most important section

This is **not** a vertically scrolling website with sections. It is a guided, sequential, slide-based experience.

### Core behavior

- The viewport always shows exactly one slide at a time. The slide fills the screen.
- The viewer advances forward by:
  - Tapping a "Continue" button (primary mechanism)
  - Or tapping anywhere on the slide background
  - Or pressing the right arrow key on desktop
  - Or swiping left on mobile
- The viewer can go back by:
  - A small back arrow in the top-left (appears from slide 2 onward)
  - Pressing the left arrow key on desktop
  - Swiping right on mobile
- No vertical scrolling inside a slide. Each slide's content fits within the viewport. If text is long, reduce font size or split the slide.
- No nav menu. No jumping between slides. The experience is linear by design.

### Progress indicator

Place a subtle indicator at the bottom of the screen showing 4 chapter dots:
- Chapter 1: Opening
- Chapter 2: The Letter
- Chapter 3: The Legacy
- Chapter 4: The Blessing

The active chapter dot is slightly larger and gold. Inactive dots are small and muted. This gives the viewer a sense of progress without revealing exactly how many slides remain.

### First-time hint

On slide 1 only, show a small pulsing "tap to continue" hint that fades out after the first tap and never returns.

---

## 5. Visual design system

### Colors (use as CSS variables or Tailwind tokens)

```
--bg:           #FAF4E8   warm ivory base
--bg-warm:      #FFF1DC   surface warm
--surface:      #FFFFFF   pure surface
--gold:         #B8893A   primary accent
--gold-soft:    #E0BD78   secondary accent
--rose:         #C99892   muted rose
--plum:         #4A1D2E   primary text emphasis
--plum-soft:    #6B3548   secondary plum
--text:         #2A1A18   body text
--text-muted:   #6B554F   secondary text
--border:       rgba(184, 137, 58, 0.22)
```

### Background

Layered, applied site-wide and persistent across slide changes:

1. Base: linear gradient `#FAF4E8 → #F7EDDA` (vertical)
2. Top-right radial: gold glow at ~22% opacity, ellipse 70%×50%
3. Bottom-left radial: rose glow at ~18% opacity, ellipse 60%×50%
4. SVG noise overlay at ~18% opacity, multiply blend, for subtle paper grain

### Floating petals

A persistent fixed background layer with 9 slowly drifting petal shapes. They continue animating across slide transitions. They never reset. They are decorative only.

- Use simple SVG petal paths, not photorealistic
- Three color variants: gold, rose, cream
- Sizes vary 0.6–1.4× scale
- Each petal: 22 to 40 second drift cycle, randomized
- Opacity peaks at ~0.4
- Movement: top to bottom with slight horizontal drift and rotation
- Disable entirely if `prefers-reduced-motion: reduce`

### Typography

- **Display headings:** Cormorant Garamond. Weights 400, 500, 600, plus italic 400, 500, 600.
- **Body and longer text:** Lora. Weights 400, 500, plus italic.
- **UI (buttons, eyebrows, hints, progress):** DM Sans. Weights 400, 500.
- Load via Google Fonts.
- No Inter, no Roboto, no system stack.

Typography rules:
- Hero titles: Cormorant Garamond, 500 weight, tight letter spacing (-0.015em), large size on mobile (44–56px), larger on desktop (64–80px).
- Italic Cormorant for all "voice of the writer" subheadings.
- Lora for letter prose. Line height 1.7. Comfortable reading.
- DM Sans for UI labels at 10–12px, uppercase, letter spacing 0.2–0.32em.

### Buttons

**Primary (Continue button):**
- Background: plum
- Text: ivory bg color
- Font: DM Sans, uppercase, letter spacing 0.18em
- Size: ~13px
- Padding: 14px 32px
- Border radius: 2px (sharp, editorial)
- Subtle plum shadow
- Hover: lifts to plum-soft, shadow grows
- Active: 1px translate down

**Back arrow:**
- Top-left, ~18px from edges, respecting safe-area-inset
- Lucide React `ArrowLeft` icon at 18px, gold color
- Tap target ≥ 44px
- Fades in from slide 2 onward

### Cards (used inside legacy slides only)

- Soft ivory surface with very subtle gradient
- 1px gold-tinted border
- Soft shadow (0 4px 18px -10px plum at 12% opacity)
- Rounded 10px
- A thin gold line ornament across the top, 1px

### Iconography

- Use Lucide React for any icon needs (back arrow, music note, etc.)
- Avoid emoji
- Avoid heart icons. The tone is mature, not sentimental.

### Ornaments

A small `✦` glyph in Cormorant Garamond italic, flanked by thin horizontal gold gradient lines, can be used as a chapter divider visual on chapter-opener slides.

---

## 6. Slide sequence — exact copy and structure

There are **18 slides** across 4 chapters. Copy is final unless flagged otherwise.

### CHAPTER 1 — OPENING (3 slides)

**Slide 01 — Title**
- Eyebrow (DM Sans uppercase, gold): `MOTHER'S DAY · 2026`
- Main heading (Cormorant 500, plum): `Happy Mother's Day,`
- Below, italic, gold, larger: `Amma`
- Below, italic Cormorant subhead, muted: `A small letter, written with love.`
- "Tap to continue" hint pulsing softly at bottom
- Continue button hidden on this slide; the hint replaces it

**Slide 02 — Opening reflection**
- Single block of three short lines, centered, each fading in with stagger:
  - `Some people teach lessons from books.`
  - `Some people teach through patience, sacrifice,`
  - `strength, and love.`
- After a beat, a final italic line in plum:
  - `You have done both.`
- Continue button at bottom

**Slide 03 — Letter intro**
- Eyebrow: `CHAPTER ONE`
- Italic Cormorant, large, muted plum: `What follows is a letter.`
- Body Lora, smaller, muted: `Written with care, for someone who has given so much.`
- Continue button

---

### CHAPTER 2 — THE LETTER (7 slides)

Each letter slide is presented on a soft "letter card" — an ivory card with subtle gold border and shadow, occupying most of the viewport with comfortable margins. The card persists in shape across slides 4 through 10, only the text inside changes.

**Slide 04 — Dear Amma**
- (top of card, Cormorant italic, plum) `Dear Amma,`
- (Lora body, staggered fade-in lines)
  - `Happy Mother's Day.`
  - `I wanted to take a moment to wish you in a way that felt more thoughtful than a simple message.`
  - `You are someone I have always valued deeply, and I wanted this day to remind you how much your love, care, and strength mean.`

**Slide 05 — The teacher**
- (Lora body, staggered)
  - `You were a teacher for so many years.`
  - `But your impact was never only inside a classroom.`
  - `You taught children, guided them, shaped them, and helped them become better people.`
  - `That kind of influence does not disappear. It stays in the lives of everyone you touched.`

**Slide 06 — The heart of family**
- (Lora body, staggered)
  - `Beyond being a teacher, you have also been the heart of your family.`
  - `You cared for everyone. You raised your children.`
  - `You gave your time, your energy, your patience, and your love, often without asking for anything in return.`

**Slide 07 — Extraordinary** (single-line emphasis slide)
- Centered. Large. Cormorant italic, plum.
- `That is what makes you extraordinary.`
- Soft gold radial glow builds in behind the text

**Slide 08 — Like my own mother**
- (Lora body, staggered)
  - `To me, you have always been more than just someone I respected.`
  - `I saw you like my own mother.`
  - (italic plum) `And I still do.`
  - `Life may change, people may take different paths. Love and respect like that do not simply go away.`

**Slide 09 — Appreciated**
- (Lora body, staggered)
  - `I hope today reminds you that you are appreciated.`
  - `Not just for what you have done,`
  - (italic plum) `but for who you are.`

**Slide 10 — Identity (list reveal)**
- Each line appears with a 400ms stagger. Cormorant 500, large, centered. Each line on its own row.
  - `A teacher.`
  - `A mother.`
  - `A guide.`
  - `A woman of strength.`
  - (italic, gold) `A superwoman in every real sense of the word.`
- Continue button appears after the last line settles

---

### CHAPTER 3 — THE LEGACY (5 slides)

Each slide is a chapter card style: large eyebrow label in lowercase italic Cormorant, then a short tribute block. No interactive expand-collapse. The slides themselves *are* the chapters.

**Slide 11 — The Teacher**
- Eyebrow (Cormorant italic, lowercase, gold): `the teacher`
- Body (Lora, staggered):
  - `A teacher does more than explain lessons.`
  - `A teacher notices, encourages, corrects, protects,`
  - `and believes in children before they know how to believe in themselves.`
  - (italic, plum) `Your work has touched more lives than you may ever fully see.`

**Slide 12 — The Mother**
- Eyebrow: `the mother`
- Body:
  - `You raised your children with care, strength, and patience.`
  - `You carried the everyday weight of family.`
  - `The quiet responsibilities. The sacrifices. The worry.`
  - (italic, plum) `And the love that holds everything together.`

**Slide 13 — The Caregiver**
- Eyebrow: `the caregiver`
- Body:
  - `Some people love loudly. Some love through action.`
  - `Through care, food, attention, protection, and sacrifice.`
  - (italic, plum) `You have always been someone who gave through what you did, not just what you said.`

**Slide 14 — The Strength**
- Eyebrow: `the strength`
- Body:
  - `Being strong does not mean life was easy.`
  - `It means you kept showing up. You kept giving. You kept caring.`
  - (italic, plum) `That kind of strength is rare. And it deserves to be honored.`

**Slide 15 — The Legacy**
- Eyebrow: `the legacy`
- Body:
  - `Your legacy is not only in your family.`
  - `It is in the students you taught, the children you guided,`
  - `and the people who remember your kindness.`
  - (italic, plum, larger) `You have shaped more lives than you know.`

---

### CHAPTER 4 — THE BLESSING (3 slides)

**Slide 16 — May you feel**
- Centered. Cormorant 500.
- (large, plum) `May this Mother's Day bring you the same warmth you have given others for so many years.`
- (smaller, italic, muted, staggered)
  - `May you feel appreciated.`
  - `May you feel celebrated.`
  - `May you feel seen.`

**Slide 17 — Remembered**
- Centered. Cormorant italic.
- (muted) `Some women are remembered for what they said.`
- (muted) `Some are remembered for what they gave.`
- (italic, plum, larger, fades in last with soft underline animation) `You are remembered for both.`

**Slide 18 — Final signature**
- Centered, layered reveal:
  - (Cormorant 500, plum, large) `Happy Mother's Day, Amma.`
  - (Cormorant italic, muted, smaller) `Always with love and respect,`
  - (cursive script feel — use a script Google font like "Caveat" or "Sacramento" at 36–44px, gold) `Sajid`
- Below the signature, two small UI elements:
  - A small "Play Music" button (DM Sans, uppercase, gold border) → opens new tab to: `https://www.youtube.com/results?search_query=Life+of+Ram+Instrumental+Govind+Vasantha`
  - A subtle text link: `Read again` → resets to slide 1
- Soft gold radial glow behind the whole composition

---

## 7. Animation specs

### Slide-to-slide transition

- Outgoing slide: opacity 1 → 0, translateY(0 → -16px), 450ms, ease-out
- Incoming slide: opacity 0 → 1, translateY(20px → 0), 700ms, custom easing `cubic-bezier(0.22, 1, 0.36, 1)`
- Use Framer Motion `AnimatePresence` with `mode="wait"` so the outgoing slide finishes before the new one enters. There should be a clean 100ms gap of empty (with petals still drifting) for a "page turn" feel.
- The chapter progress indicator and floating petals do NOT reset between slides.

### Per-slide content stagger

When a new slide enters, its text lines reveal with stagger:
- First line: 250ms delay after slide enters
- Each subsequent line: 180ms additional delay
- Each line: opacity 0 → 1, translateY(8px → 0), 600ms, ease-out

Implement this via Framer Motion variants with a parent `staggerChildren: 0.18` and child `delayChildren: 0.25`.

### Special slide animations

- **Slide 07** ("That is what makes you extraordinary"): The text fades in over 1.2s. Behind it, a soft gold radial glow scales from 0.6 to 1.0 opacity 0 → 0.4 over 1.5s, easing out. Hold the slide; do not advance until viewer taps.
- **Slide 10** (identity list): Each line uses a 400ms inter-line delay (longer than default), making it feel like a deliberate spoken list. The final line ("A superwoman...") gets an extra 600ms delay and fades up from a slightly lower position (16px), making it feel like a punchline.
- **Slide 17** ("You are remembered for both"): The final line gets a thin gold underline drawn left-to-right via SVG `pathLength` animation, 800ms ease-out, starting 400ms after the line appears.
- **Slide 18** (signature): The script "Sajid" appears last, scaled from 0.92 to 1.0 with opacity 0 → 1 over 900ms. Optional refinement: animate it as if hand-drawn using SVG path stroke animation.

### Continue button behavior

- Hidden on slide 1 (replaced by "tap to continue" pulsing hint)
- Fades in 400–600ms after the slide's content has finished revealing on slides 2–17
- On slide 18, the button is replaced by the music button and "read again" link

### Tap-to-advance affordance

- The whole slide background is tappable to advance forward
- Tapping interactive elements (buttons, music link, back arrow) does NOT trigger advance
- Add `cursor: pointer` on the slide container on desktop

### Reduced motion

- Respect `prefers-reduced-motion: reduce` via Framer Motion's `useReducedMotion` hook
- When enabled:
  - Disable petals entirely
  - Replace all transforms with simple opacity fades
  - Cap all durations at 200ms
  - Disable the gold glow build animations
  - Keep the staggered reveal but with shorter delays

---

## 8. Interaction specs

### Forward
- Tap anywhere on the slide background
- Tap the "Continue" button
- Right arrow key (desktop)
- Swipe left (mobile, threshold ~50px)

### Back
- Tap the back arrow in top-left (slides 2 onward)
- Left arrow key (desktop)
- Swipe right (mobile, threshold ~50px)

### Edge cases
- On the first slide, swipe right or left arrow does nothing
- On the last slide, swipe left or right arrow does nothing
- "Read again" link on slide 18 jumps to slide 1
- The browser back button does not navigate slides; treat the whole experience as a single page

### Touch targets
- Continue button: min 48px tall
- Back arrow: 44×44px tap zone
- Music button: 44px tall

---

## 9. Music

- Do **not** bundle any audio files
- Do **not** autoplay anything
- Slide 18 includes one optional button:
  - Label: `Play Music`
  - On click: `window.open('https://www.youtube.com/results?search_query=Life+of+Ram+Instrumental+Govind+Vasantha', '_blank')`
  - Below the button, smaller text: `Opens in a new tab`

---

## 10. Layout and responsiveness

### Mobile (primary target, iPhone 14/15 baseline at 390px)

- Container max-width 100%, padding 24px horizontal
- Top safe-area-inset for status bar
- Bottom safe-area-inset for home indicator
- Continue button anchored toward the bottom of the slide, never below the fold
- Letter slides (4–10): card has 16px margin from screen edges
- Hero typography sized to feel grand without overflow:
  - Slide 1 main heading: 44px
  - Slide 1 "Amma": 60px italic
  - Letter body: 17–18px Lora
  - Legacy body: 17–18px Lora
  - Final signature script: 44px

### Tablet and desktop

- Slide content centered, max-width 640px on tablet, 720px on desktop
- Type sizes scale up by ~1.25x on desktop
- Slides remain full-viewport, content vertically and horizontally centered
- Background petals span the full viewport

### Viewport handling

- Use `100dvh` for slide height (handles iOS Safari URL bar collapse correctly)
- Lock body scroll: `overflow: hidden` on `<html>` and `<body>`
- Slide transitions never cause layout shift

---

## 11. Accessibility

- Semantic HTML: `<main>`, `<section>`, `<button>`, `<nav>` where appropriate
- All interactive elements keyboard reachable
- Visible focus rings (subtle gold outline, not browser default)
- Color contrast meets WCAG AA at minimum
- Alt text not needed (no images), but decorative petals have `aria-hidden="true"`
- Text size remains comfortable at 200% browser zoom
- Respect `prefers-reduced-motion`
- Respect `prefers-color-scheme: dark`? **No.** The design is light-only and intentionally so. Do not auto-invert colors.
- The viewer can still read the full content with JS disabled? Not required. This is a designed experience, not a document.

---

## 12. Component architecture

```
app/
  layout.tsx               // root layout, fonts, global styles
  page.tsx                 // single page, hosts the experience
  globals.css              // CSS variables, base styles, petal animation keyframes

components/
  Experience.tsx           // top-level slide controller, AnimatePresence, state
  Slide.tsx                // generic slide wrapper, handles entrance animation
  ContinueButton.tsx
  BackArrow.tsx
  ChapterDots.tsx          // 4-dot progress indicator
  TapHint.tsx              // pulsing "tap to continue" for slide 1
  Petals.tsx               // fixed background, 9 drifting petals
  Background.tsx           // fixed gradient + grain layer
  LetterCard.tsx           // ivory card wrapper used by letter slides
  MusicButton.tsx
  ScriptSignature.tsx      // animated handwritten "Sajid"

slides/
  Slide01_Title.tsx
  Slide02_Reflection.tsx
  Slide03_LetterIntro.tsx
  Slide04_DearAmma.tsx
  Slide05_Teacher.tsx
  Slide06_HeartOfFamily.tsx
  Slide07_Extraordinary.tsx
  Slide08_LikeMyOwnMother.tsx
  Slide09_Appreciated.tsx
  Slide10_Identity.tsx
  Slide11_LegacyTeacher.tsx
  Slide12_LegacyMother.tsx
  Slide13_LegacyCaregiver.tsx
  Slide14_LegacyStrength.tsx
  Slide15_LegacyLegacy.tsx
  Slide16_MayYouFeel.tsx
  Slide17_Remembered.tsx
  Slide18_Signature.tsx

lib/
  slides.ts                // slide registry: id, chapter, component
  useSwipe.ts              // touch swipe hook
  useKeyboardNav.ts        // arrow key hook
```

### State management

Use a single React `useState` for `currentSlideIndex` (0–17). All navigation methods update this index. No state library needed.

Use a single React `useState` boolean for `hasInteracted` to control the slide-1 hint visibility.

---

## 13. Packages

```
next
react
react-dom
typescript
tailwindcss
postcss
autoprefixer
framer-motion
lucide-react
clsx
```

Google Fonts loaded via `next/font/google`: Cormorant Garamond, Lora, DM Sans, Caveat (or Sacramento).

---

## 14. Acceptance criteria

The build is correct only if all of these are true:

1. The experience opens directly into slide 1 on `/`. No nav bar, no header, no footer in the traditional sense.
2. There are exactly 18 slides in the order specified.
3. Each slide fills the viewport with no scrolling required.
4. Tapping the slide, pressing right arrow, or swiping left advances forward.
5. The back arrow appears from slide 2 onward and behaves correctly.
6. Chapter dots at the bottom show the 4 chapter progress correctly.
7. The "tap to continue" hint appears on slide 1 only and disappears after first interaction.
8. Slide transitions are smooth, never jumpy, with `AnimatePresence` `mode="wait"`.
9. Petals drift continuously across slide changes without resetting.
10. All copy matches section 6 exactly. "Amma" never replaced with a name.
11. The final signature on slide 18 uses a script font for "Sajid."
12. The "Play Music" button opens the correct YouTube search URL in a new tab. No audio files in the project.
13. `prefers-reduced-motion` disables petals and reduces animation durations.
14. The build runs cleanly with `npm install` and `npm run dev`.
15. `npm run build` succeeds and produces a static `out/` directory with no errors and no warnings about features incompatible with static export.
16. The contents of the `out/` directory deploy to **Cloudflare Pages free tier** as a static site with no build errors and no environment variables required.
17. iPhone 14/15 Safari renders the experience with respect for safe areas (notch/home indicator).
18. No console errors. No broken keyboard navigation. No layout shift.
19. No photos. No real images. No emoji. No copyrighted assets.

---

## 15. Implementation notes for Claude Code

- Use `"use client"` for any component using Framer Motion or React state.
- Wrap the root experience in a single client component to keep state simple.
- Lock body scroll via `globals.css`. Do not rely on JS scroll locking.
- For the script signature on slide 18, the simplest reliable path is a script Google Font (Caveat 600 or Sacramento) at large size with a 900ms scale + opacity reveal. Stroke-path animation is a nice-to-have, not required.
- Test the swipe gesture on actual mobile, not desktop dev tools. iOS sometimes hijacks swipes for browser navigation; if that happens, reduce swipe sensitivity or accept tap-only on iOS.
- The tap-to-advance behavior must NOT fire when the viewer taps interactive elements. Use `e.stopPropagation()` on buttons.
- Build the slide registry as data, not as 18 routes. State drives which slide renders.
- Do not add a "Skip" button, "Share" button, or any social features. The experience is intimate and linear.
- Do not add analytics. No tracking pixels.

### Cloudflare Pages compatibility checklist for the build

Before declaring the build done, Claude Code should verify all of these:

- `next.config.js` has `output: 'export'`, `images: { unoptimized: true }`, and `trailingSlash: true`
- Running `npm run build` produces an `out/` directory containing static HTML, CSS, and JS
- No `.next/server/` references are needed at runtime (everything in `out/` is enough to serve)
- No use of any of the disallowed Next.js features listed in section 3
- The `package.json` `build` script is `next build` (not `next build && next export`, which is deprecated)
- A `.gitignore` includes `node_modules/`, `.next/`, and `out/`
- A `README.md` includes a one-paragraph deploy guide for Cloudflare Pages (see section 17 below)

---

## 17. Deployment to Cloudflare Pages (free tier)

The build must work via either of the two paths below. Claude Code should prepare the project so that **either path works without modification**.

### Path A — direct upload (fastest, no GitHub required)

1. `npm install`
2. `npm run build`
3. Open https://dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets
4. Drag and drop the `out/` folder
5. Cloudflare gives a URL like `https://<project-name>.pages.dev`
6. Optionally bind a custom domain in the Pages project settings

### Path B — git-connected continuous deploy

1. Push the repo to GitHub
2. Cloudflare Pages → Create → Pages → Connect to Git → select repo
3. Build settings:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npx next build`
   - **Build output directory:** `out`
   - **Node version:** set environment variable `NODE_VERSION` to `20`
   - **Root directory:** leave blank
4. Save and deploy. Subsequent pushes auto-deploy.

### Free tier limits to be aware of

Cloudflare Pages free tier covers this project comfortably:
- Unlimited bandwidth
- Unlimited requests
- 500 builds per month (way more than needed)
- Custom domains free

No paid features are required.

---

## 18. What this experience must feel like

When the viewer opens the link:
- The screen fades in calmly. Petals are already drifting. Soft gold and rose live at the corners.
- The first words appear with grace, not urgency.
- Each tap reveals the next thought. The pace belongs to the viewer.
- The letter feels handwritten, even though it is typeset.
- The legacy chapters honor a real woman's life across multiple roles.
- The blessing closes with quiet weight.
- The signature lands like the writer just stepped away from the page.

If the build feels rushed, busy, or like a generic Mother's Day card, the build is wrong. Slow it down. Make it feel finished.
