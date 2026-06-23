# DESIGN.md — IOTANI Hydroponic Farm Landing Page

> Source: Stitch project `7551142633421662803` — "Hydroponic IoT Landing Page"

---

## Brand & Style

The brand personality is **Trustworthy, Vital, and Sophisticated**. It positions agricultural technology not as a cold industrial process, but as a refined, natural evolution of farming. The UI should evoke a sense of "digital freshness"—where the crispness of the technology matches the crispness of the produce.

The chosen design style is **Corporate Modern with a Tactile Glassmorphic edge**. It utilizes:

- **Generous Whitespace:** To convey cleanliness and the "airy" feel of a controlled greenhouse.
- **Natural Realism:** Using high-fidelity photography as the emotional anchor, framed by precise, tech-forward UI components.
- **Integrated IoT:** Data visualizations are treated as secondary "layers of intelligence" that float over natural scenes, suggesting seamless monitoring without visual clutter.

---

## Color Palette

### Core Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#0d631b` | Core branding, primary buttons, authoritative headers |
| `primary-container` | `#2e7d32` | Primary container fills |
| `on-primary` | `#ffffff` | Text on primary surfaces |
| `on-primary-container` | `#cbffc2` | Text on primary container |
| `secondary` | `#3c6a00` | Success states, active indicators |
| `secondary-container` | `#b8f47a` | Secondary container fills |
| `on-secondary` | `#ffffff` | Text on secondary surfaces |
| `tertiary` | `#445e00` | Tertiary accents |
| `tertiary-container` | `#587800` | Tertiary container fills |
| `on-tertiary` | `#ffffff` | Text on tertiary surfaces |

### Named Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `background-mint` | `#F1F8E9` | Section alternator, "natural" canvas |
| `dark-forest` | `#1B5E20` | Deep accent |
| `muted-slate` | `#607D8B` | Neutral supporting text |
| `earth-brown` | `#8D6E63` | Warm accent |

### Surface Colors

| Token | Hex |
|-------|-----|
| `surface` | `#f4faff` |
| `surface-dim` | `#cfdce4` |
| `surface-bright` | `#f4faff` |
| `surface-container-lowest` | `#ffffff` |
| `surface-container-low` | `#e9f6fd` |
| `surface-container` | `#e3f0f8` |
| `surface-container-high` | `#ddeaf2` |
| `surface-container-highest` | `#d7e4ec` |
| `surface-variant` | `#d7e4ec` |

### Text & Outline Colors

| Token | Hex |
|-------|-----|
| `on-surface` | `#111d23` |
| `on-surface-variant` | `#40493d` |
| `outline` | `#707a6c` |
| `outline-variant` | `#bfcaba` |

### Error Colors

| Token | Hex |
|-------|-----|
| `error` | `#ba1a1a` |
| `on-error` | `#ffffff` |
| `error-container` | `#ffdad6` |
| `on-error-container` | `#93000a` |

### Inverse Colors

| Token | Hex |
|-------|-----|
| `inverse-surface` | `#263238` |
| `inverse-on-surface` | `#e6f3fb` |
| `inverse-primary` | `#88d982` |
| `surface-tint` | `#1b6d24` |

### Fixed Colors

| Token | Hex |
|-------|-----|
| `primary-fixed` | `#a3f69c` |
| `primary-fixed-dim` | `#88d982` |
| `secondary-fixed` | `#b8f47a` |
| `secondary-fixed-dim` | `#9dd761` |
| `tertiary-fixed` | `#b9f61d` |
| `tertiary-fixed-dim` | `#a0d800` |

### Color Strategy Notes

- **Primary Green (#2E7D32):** Core branding, primary buttons, authoritative headers. Establishes trust.
- **Fresh Green (#7CB342):** Success states, active indicators, secondary UI accents. Keeps the interface feeling "alive."
- **Lime Accent (#AEEA00):** Reserved for high-priority CTAs and critical data highlights. Represents the "tech" spark.
- **Background:** White (#FFFFFF) for content cards. Soft Mint (#F1F8E9) as section alternator.

---

## Typography

### Font Families

| Role | Font | Weight(s) |
|------|------|-----------|
| Headlines | **Plus Jakarta Sans** | 700 (bold), 800 (extrabold) |
| Body / UI | **Inter** | 400 (regular), 600 (semibold) |

### Type Scale

| Token | Font | Size | Weight | Line Height | Letter Spacing |
|-------|------|------|--------|-------------|----------------|
| `headline-xl` | Plus Jakarta Sans | 48px | 800 | 56px | -0.02em |
| `headline-lg` | Plus Jakarta Sans | 36px | 700 | 44px | -0.01em |
| `headline-lg-mobile` | Plus Jakarta Sans | 28px | 700 | 36px | — |
| `headline-md` | Plus Jakarta Sans | 24px | 700 | 32px | — |
| `body-lg` | Inter | 18px | 400 | 28px | — |
| `body-md` | Inter | 16px | 400 | 24px | — |
| `label-sm` | Inter | 14px | 600 | 20px | 0.05em |

### Typography Notes

- Headlines use tighter letter-spacing to feel "locked-in" and professional.
- Labels for IoT metrics use uppercase Inter with slight tracking to differentiate "data" from "narrative."

---

## Spacing & Layout

### Spacing Tokens

| Token | Value |
|-------|-------|
| `container-max` | 1280px |
| `gutter` | 24px |
| `margin-desktop` | 64px |
| `margin-mobile` | 20px |
| `section-gap` | 120px |
| `stack-sm` | 8px |
| `stack-md` | 16px |
| `stack-lg` | 32px |

### Border Radius

| Token | Value |
|-------|-------|
| `sm` | 0.25rem (4px) |
| `DEFAULT` | 0.5rem (8px) |
| `md` | 0.75rem (12px) |
| `lg` | 1rem (16px) |
| `xl` | 1.5rem (24px) |
| `full` | 9999px (pill) |

### Grid System

- **12-column Fixed Grid** for desktop (max 1280px).

#### Responsive Breakpoints

| Viewport | Columns | Gutters | Side Margins |
|----------|---------|---------|--------------|
| Desktop | 12 | 24px | 64px |
| Tablet | 8 | 20px | 40px |
| Mobile | 4 | 16px | 20px |

#### Vertical Rhythm

- `section-gap` of 120px between major landing page modules.
- Content stacking: "Rule of Three" for product/benefit cards on desktop, single column on mobile.

---

## Elevation & Depth

### Surface Strategy

- Base layer: white or soft mint.
- Interactive cards: 1px border (`#2E7D32` at 8% opacity) + soft diffused shadow (15% opacity primary color tint).

### Glassmorphism (IoT Metric Cards)

- `backdrop-filter: blur(20px)`
- `background: rgba(255, 255, 255, 0.6)`
- Used for pH, Temperature, and other metric cards floating over greenhouse photos.

### Flat Elements

- Form inputs and static benefit cards remain flat with subtle fills.

---

## Components

### Buttons

| Variant | Style | Usage |
|---------|-------|-------|
| **Primary** | Solid `#2E7D32`, white text, bold weight | Core actions |
| **Secondary / CTA** | Solid `#AEEA00`, `#263238` text | "Pesan Sekarang" and high-priority CTAs |
| **Ghost** | Transparent bg, 2px `#2E7D32` border | Secondary actions |

### Cards

- **Product Card:** Image-top layout. Title in Plus Jakarta Sans, price/details in Inter. Subtle hover lifts card and deepens shadow.
- **IoT Metric Card:** Semi-transparent glassmorphic background. Large value text in `#2E7D32`. Includes sparkline or status icon (e.g., checkmark for "Optimal").

### Input Fields

- Soft Mint background (`#F1F8E9`) with 1px border that turns Primary Green on focus.
- Labels sit above the field in `label-sm` typography.

### Process Steps (Lists)

- Numbered circles using Lime Accent (`#AEEA00`).
- Connecting lines: thin, muted gray dotted lines.

### Navigation

- Sticky header with `backdrop-filter: blur(10px)`.
- Layout: Logo left, centered links, primary CTA button far right.

---

## Screen List

| # | Screen Title | ID | Dimensions |
|---|-------------|-----|------------|
| 1 | IOTANI Hydroponic Farm - Landing Page | `be5cf256a00144cba9bc209157b9e866` | 2560 × 7336 |
| 2 | IOTANI Landing Page - Dark Mode | `8dd913f2436643e4bc3e0a8a583d4f23` | 2560 × 7336 |
| 3 | design_hidroponik_iot_google_stitch.md | `14303554715286159422` | 780 × 1768 |
| 4 | design_hidroponik_iot_google_stitch.md | `14303554715286160516` | 780 × 1768 |
| 5 | 105eb60e-6a98-4699-bee2-327036627491.png | `12586979038591905629` | 1254 × 1254 |
| 6 | 105eb60e-6a98-4699-bee2-327036627491.png | `12586979038591904265` | 1254 × 1254 |
| 7 | cf178c7d-299c-4d98-bcbd-9ea7210bb69e.png | `12586979038591902901` | 1448 × 1086 |
| 8 | 5e2540af-401b-43cc-a0a7-b5603a45947e.png | `12586979038591904263` | 1448 × 1086 |
| 9 | c1d9e9c2-9e8d-4b3d-acbc-a997e975cd99.png | `12586979038591905631` | 1448 × 1086 |
| 10 | f5065411-3ced-4fe2-a741-d2267beb3680.png | `12586979038591904267` | 1672 × 941 |
| 11 | 90b93e47-93f2-4e34-9aec-472557242ce4.png | `12586979038591902897` | 1672 × 941 |
| 12 | 90b93e47-93f2-4e34-9aec-472557242ce4.png | `12586979038591902899` | 1672 × 941 |
| 13 | logo.png | `12586979038591905633` | 2000 × 2000 |
