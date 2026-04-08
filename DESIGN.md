# Design Brief

## Direction

Rotaract Club Presidential Legacy — Modern classical showcase blending deep black backgrounds with rich gold accents, evoking prestige, timelessness, and institutional excellence.

## Tone

Luxury refined. Bold gold and deep black palette with serif headlines and clean body copy, conveying legitimacy and memorable institutional brand.

## Differentiation

Circular design motifs referencing the Rotaract wheel, gold accent borders on all cards, and a shimmer-gradient hero create a distinctive, presidentially authoritative visual identity.

## Color Palette

| Token      | OKLCH          | Role                          |
| ---------- | -------------- | ----------------------------- |
| background | 0.98 0 0       | Light default backgrounds     |
| foreground | 0.12 0 0       | Deep text on light surfaces   |
| card       | 0.98 0 0       | Content card surfaces         |
| primary    | 0.73 0.25 107  | Gold accent, interactive      |
| accent     | 0.73 0.25 107  | Gold borders, highlights      |
| secondary  | 0.22 0.02 0    | Dark slate, subtle elements   |
| muted      | 0.92 0 0       | Muted surfaces, dividers      |

## Typography

- Display: Lora — Serif headings, presidential tone, hero & section titles
- Body: General Sans — Clean, legible paragraphs, UI labels, card content
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-4xl font-bold`, labels `text-sm font-semibold uppercase tracking-widest`

## Elevation & Depth

Cards use thin gold borders (2px) with subtle shadows; header features gold bottom border; footer gold top border. Dark mode maintains deep blacks with gold accents for consistent contrast and prestige.

## Structural Zones

| Zone    | Background      | Border              | Notes                                       |
| ------- | --------------- | ------------------- | ------------------------------------------- |
| Header  | card (light)    | gold bottom (2px)   | Instagram/LinkedIn icons top-right          |
| Hero    | gradient dark   | —                   | AURA tagline, core line, subtle shimmer    |
| Content | card/muted      | gold (select cards) | Alternating section backgrounds             |
| Footer  | secondary dark  | gold top (2px)      | Social links, club info, copyright          |

## Spacing & Rhythm

Generous padding (3–6 rem) between sections; cards use consistent 1.5rem gutters. Micro-spacing: 0.75rem between related elements, 2rem between logical groupings. Balanced density creates editorial, gallery-like composition.

## Component Patterns

- Buttons: Gold primary (bg-accent text-black) with smooth hover transition; outlined secondary variants
- Cards: 2px gold border, light/dark backgrounds, subtle shadow elevation (0 2px 8px rgba)
- Badges: Circular badges with gold outline, centered icons for team member roles

## Motion

- Entrance: Fade-in + 0.6s stagger for card sections (cubic-bezier smooth)
- Hover: Cards lift 2px shadow expansion + gold border glow effect
- Decorative: Subtle pulse animation on accent elements (optional)

## Constraints

- Always use gold (#D4AF37 / 0.73 0.25 107) for primary accent and borders—never substitute
- Dark mode default; light surfaces reserved for card content only
- No arbitrary colors; use semantic tokens exclusively
- Typography hierarchy must be aggressively sized (hero 6xl+, body 1rem base)

## Signature Detail

Circular design motif (Rotaract wheel reference) rendered as decorative accent borders on hero and key cards, reinforcing institutional and rotary club identity.


