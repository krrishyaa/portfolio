# Krrish — Software Engineer | Portfolio '21

An interactive, single-page scrollable portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed around a clean editorial off-white & cobalt-blue aesthetic with physics-driven UI details, bespoke illustrations, and interactive project case studies.

## Featured projects

| Project | Focus | Links |
| --- | --- | --- |
| DevSphere | Private developer command center | [GitHub](https://github.com/krrishyaa/DevSphere) · [Live App](https://devsphere-delta-roan.vercel.app/login) |
| SeatFlow | Concurrent venue and seat reservations | [GitHub](https://github.com/krrishyaa/SeatFlow) · [Live App](https://seatflow-beryl.vercel.app) |

---

## Highlights & Features

- **Frame 1 — Playful Cut-Out Hero (`src/components/HeroSection.tsx`)**
  - Tilted `PORTFOLIO` cut-out typography with letter-by-letter spring bounce on load and hover micro-animations.
  - Layered cobalt `'21` badge, `KRRISH` serif accent, and chest-cropped character illustration with scroll parallax.
- **Frame 2 — 3D Swinging Lanyard ID Badge & Resume Grid (`src/components/BioLanyardSection.tsx`)**
  - Full hanging cobalt lanyard with frosted PVC badge sleeve (`KRRISH // SOFTWARE DEV`), scroll-velocity pendulum sway, interactive 3D mouse tilt, and specular glare sheen.
  - Client-side PDF generator (`src/utils/generateResumePdf.ts`) downloading `Krrish_Resume.pdf`, paired with an accessible Resume Preview modal (`src/components/ResumeModal.tsx`).
  - Clean 3-column **Experience**, **Skills**, **Contact** (with one-click email copy), and **Toolkit** row (`src/components/ToolkitIcons.tsx`).
- **Frame 3 — `PROJECTS` & Interactive Pillars (`src/components/ProjectsSection.tsx`, `src/components/ProjectMockups.tsx`)**
  - Full-width outlined `PROJECTS` display header with aligned cobalt `01`–`05` markers.
  - Five color-blocked project pillars (**DevSphere**, **SeatFlow**, **NetGuard**, **CivicOS**, **MoonKnight**) with custom UI mockups that smooth-scroll into deep-dive case studies on click.
- **Interactive Snowy Twilight Scene & Articulated Fox Companion (`src/components/FoxTrack.tsx`, `src/components/SnowSceneBackdrop.tsx`, `src/utils/foxAudio.ts`)**
  - Seamless, feathered winter twilight forest backdrop with a glowing amber lantern and falling snowflakes.
  - Multi-layer articulated chibi fox carrying a sunflower: walks autonomously across the snow, **sits politely on hover**, and **dances with dispersing golden musical notes + custom audio** (`/assets/fox-sing.mp3`) on click until the track finishes, controlled by the top-right **Sound / Muted** toggle.
- **Architecture, Case Studies & Contact (`src/components/CaseStudiesSection.tsx`)**
  - Switchable project deep-dive cards (Problem, Engineering Solution, Key Highlights, Stack, GitHub link), Hackathons & Competitive Engineering highlights, and a bottom **Let's Connect** bar.

---

## Tech Stack

- **Framework & Language:** React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React & custom SVG icons
- **Build & Lint:** Vite 8, Oxlint

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint & type-check / production build
npm run lint
npm run build
```

---

## Version History (`v4.0` → `v4.7`)

Each iteration is tagged in Git so any milestone can be inspected or checked out directly (`git checkout <tag>`):

- **`v4.0`** — Verified baseline `v4` portfolio build: Hero (`PORTFOLIO '26`, `KRRISH`, character cutout), hanging blue lanyard ID card with 3D tilt/swing, `Download Resume` PDF generator + preview modal below the badge, `EXPERIENCE` / `SKILLS` / `CONTACT` + `TOOLKIT`, `PROJECTS` (`01`–`05`) 5-column pillars, sunflower fox track, and Case Studies section.
- **`v4.1`** — Full-viewport Hero sizing & `KRRISH` clearance polish, tightened `TOOLKIT` placement directly beneath `CONTACT`, autonomous left ↔ right jiggling fox patrol (decoupled from scrollbar), and added the bottom `Let's Connect` contact strip above the footer.
- **`v4.2`** — Segmented the fox into 6 articulated layers (`body`, `tail`, `4 legs`) for independent leg stride and tail wag animations, plus an initial minimalist winter snowfall overlay with a nav toggle.
- **`v4.3`** — Upgraded winter effects to a 60fps multi-layer `<canvas>` bokeh/pearl/crystal snowfall, widened the 4-beat fox leg stride, added hover-to-sit (`sit.png`), and tested minimalist editorial additions to the Hero.
- **`v4.4`** — Restored the clean `v4.2` Hero layout, removed the full-page winter overlay, added a snowy fox path, replaced the `Winter` toggle with a **`Sound` / `Muted`** toggle, and introduced click-to-sing golden musical notes.
- **`v4.5`** — Removed the boxed path border so the snow trail blended seamlessly into the `#F7F6F2` canvas, restored hover-to-sit, looped continuous golden musical notes + prancing dance-walk until song completion, and resolved Framer Motion WAAPI exit errors.
- **`v4.6`** — Removed the dotted trajectory line, built a feathered winter twilight forest backdrop (`SnowSceneBackdrop`) with a glowing amber lantern, and integrated the trimmed `6.8s` custom melodic audio (`/assets/fox-sing.mp3`).
- **`v4.7`** — Scaled desktop layout natively to match `110%` Chrome browser proportions at `100%` zoom (`17.6px` root size on desktop & expanded containers), shifted **Architecture & Case Studies** upwards closer beneath the snow scene, and refined page-wide contrast and lighting.
- **`v4.8`** — Updated portfolio `'26` branding badge, page title, and footer to `'21`, pushed to GitHub, and deployed to Vercel (`https://iamkrrish.vercel.app`).
