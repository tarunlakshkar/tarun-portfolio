---
name: Obsidian Atelier
colors:
  surface: '#141312'
  surface-dim: '#141312'
  surface-bright: '#3a3937'
  surface-container-lowest: '#0e0e0d'
  surface-container-low: '#1c1b1a'
  surface-container: '#201f1e'
  surface-container-high: '#2b2a28'
  surface-container-highest: '#353533'
  on-surface: '#e5e2df'
  on-surface-variant: '#cbc6bc'
  inverse-surface: '#e5e2df'
  inverse-on-surface: '#31302f'
  outline: '#949088'
  outline-variant: '#49473f'
  surface-tint: '#cac6be'
  primary: '#cac6be'
  on-primary: '#32302b'
  primary-container: '#949089'
  on-primary-container: '#2b2a24'
  inverse-primary: '#615e58'
  secondary: '#c9c6c1'
  on-secondary: '#31302d'
  secondary-container: '#484743'
  on-secondary-container: '#b8b5b0'
  tertiary: '#cac5c9'
  on-tertiary: '#323033'
  tertiary-container: '#948f93'
  on-tertiary-container: '#2b292c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e7e2d9'
  primary-fixed-dim: '#cac6be'
  on-primary-fixed: '#1d1c16'
  on-primary-fixed-variant: '#494740'
  secondary-fixed: '#e6e2dd'
  secondary-fixed-dim: '#c9c6c1'
  on-secondary-fixed: '#1c1c19'
  on-secondary-fixed-variant: '#484743'
  tertiary-fixed: '#e7e1e5'
  tertiary-fixed-dim: '#cac5c9'
  on-tertiary-fixed: '#1d1b1e'
  on-tertiary-fixed-variant: '#494649'
  background: '#141312'
  on-background: '#e5e2df'
  surface-variant: '#353533'
typography:
  display:
    fontFamily: Inter
    fontSize: 4rem
    fontWeight: '600'
    lineHeight: 4.5rem
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Inter
    fontSize: 2.5rem
    fontWeight: '600'
    lineHeight: 3rem
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Inter
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.75rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: 2rem
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: '500'
    lineHeight: 1.75rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: 1.875rem
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: 1.625rem
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.375rem
    letterSpacing: '0'
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.25rem
    letterSpacing: -0.01em
  label-tag:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
  space-2xl: 5rem
---

## Brand & Style

The design system establishes an ultra-clean, deeply refined black aesthetic tailored for a high-caliber developer and AI & Data Science specialist. It blends minimal editorial luxury with precise, technical developer utility. The experience rejects flashy gradients, loud neon accents, and heavy decorative ornament in favor of disciplined negative space, razor-sharp architectural layout lines, tactile monolithic surfaces, and restrained typography.

The target audience includes enterprise engineering leaders, seed-to-growth stage startup founders, AI research collaborators, and premium freelance design-engineering clients. The visual atmosphere conveys calm technical mastery, academic rigor, and boutique craftsmanship. 

Visual style foundation:
- **Disciplined Dark Minimalism:** Deep pitch-black base layers contrasted with muted metallic grays and sophisticated stone tones.
- **Architectural Line Grid:** Clean hairline dividers (`#797775`) that segment technical content cleanly without cognitive clutter.
- **Technical Monospace Counterpoints:** Code metrics, timestamps, status indicators, and model parameters set in an engineered monospace typeface against a clean, modern grotesk system.

## Colors

The palette is anchored in an intentional dark hierarchy that preserves pure contrast and optical depth without eye fatigue:

- **Canvas & Layering:**
  - `Base Canvas`: `#797775` — Muted stone canvas for viewport base.
  - `Secondary Surface`: `#111111` — Structural grouping surfaces, side rails, and distinct sections.
  - `Elevated Surface (Card)`: `#151515` — Floating modules, technical artifacts, project cards, and code windows.
  - `Border / Line Structure`: `#797775` — Ultra-subtle, non-distracting hairline delimiters.
- **Typography & Content Hierarchy:**
  - `Primary Foreground`: `#F5F5F5` — Primary editorial titles, vital metrics, and active states.
  - `Secondary Foreground`: `#797773` — Supporting technical descriptions, prose, and metadata.
  - `Accent / Focal Neutral`: `#7a7770` (Muted Pewter) — Strategic focal highlights, active states, key interactive indicators, and primary callouts.
- **Functional Semantics:**
  - Status indicators (e.g., "Available for Q3 Projects", "Model Deployed") utilize muted, desaturated emerald (`#2E6F4E`) or muted amber (`#9E7B35`) at low saturation to prevent breaking the monochrome discipline.

## Typography

The typography system pairs **Inter** for pure human-scale clarity with **JetBrains Mono** for algorithmic and technical expressions:

- **Inter**: Drives all narrative, project headlines, and bio statements. Negative letter-spacing on display headlines yields an authoritative editorial signature, while generous line heights in body text ensure comfortable reading against high-contrast pitch backgrounds.
- **JetBrains Mono**: Used selectively for tags, tech stack badges, terminal outputs, AI model performance specs, and micro metadata. Uppercase usage is strictly reserved for `label-tag` tokens paired with positive tracking (`letterSpacing: 0.06em`).

## Layout & Spacing

The layout model implements a structured 12-column responsive fluid grid pinned within an expansive maximum container of `1280px`.

- **Desktop (1024px+)**: 12 columns with `2.5rem` gutters and minimum `4rem` outer margins. Sections are distinguished by deliberate vertical cadences (`space-2xl`), offering an unhurried, artful pacing between portfolio features.
- **Tablet (768px – 1023px)**: 8 columns with `1.5rem` gutters and `2.5rem` margins. Complex horizontal panels collapse into stacked split views.
- **Mobile (<768px)**: 4 columns with `1rem` gutters and `1.25rem` margins. Grids reflow into unified vertical flows. Padding scales down dynamically to maximize viewport efficiency.

Layout rules:
- Structural elements align cleanly to the 8px baseline rhythm.
- Spacing around code blocks and technical case studies remains strict to preserve alignment between monospaced markers and body text.

## Elevation & Depth

Visual hierarchy does not rely on diffused drop shadows or blurred glass ornamentation. Depth is constructed strictly through:

1. **Tonal Planar Stacking:**
   - Level 0: Screen background at `#797775`.
   - Level 1: Inset modules, section dividers, and table heads at `#111111`.
   - Level 2: Project cards, tech stack modules, and active state panels at `#151515`.
2. **Low-Contrast Hairline Outlines:**
   - All interactive containers, modal panels, and code windows receive a 1px solid border in `#797775`.
   - Hover and focus states do not lift via vertical displacement; instead, the border color shifts smoothly to `#7a7770` (accent) or an interior surface lightening to `#1A1A1A`.
3. **Ambient Occlusion for Modals:**
   - In rare instances where overlay panels (e.g., interactive demo inspectors) surface over the canvas, an ultra-subtle tinted shadow is permitted: `0 24px 48px -12px rgba(0, 0, 0, 0.8)`.

## Shapes

The interface embraces a crisp, precision-machined aesthetic with **Soft** corner radiuses (`roundedness: 1`):

- **Default Elements (`0.25rem` / 4px)**: Buttons, code chips, input fields, tags, and small badges.
- **Medium Structural Units (`0.5rem` / 8px)**: Project cards, case study media containers, terminal windows, and interactive preview boxes.
- **High-Order Containers (`0.75rem` / 12px)**: Floating menus, major section canvas blocks, and modal dialogs.

Fully pill-shaped geometries (`9999px`) are strictly reserved for tiny live status badges (e.g., pulse dot indicators). All other UI components maintain architectural, rectilinear restraint.

## Components

### Buttons
- **Primary Action**: Background `#7a7770`, text `#080808`, font `Inter` 500 weight (`0.875rem`), border 1px solid `#7a7770`, radius `4px`, padding `0.625rem 1.25rem`. Hover: Background `#F5F5F5`, border-color `#F5F5F5`.
- **Secondary Action**: Background transparent, text `#F5F5F5`, border 1px solid `#797775`, radius `4px`, padding `0.625rem 1.25rem`. Hover: Border-color `#797773`, background `#111111`.
- **Monospace Utility Button (e.g., "Copy SSH", "View Diff")**: JetBrains Mono 500 (`0.75rem`), text `#797773`, border 1px solid `#797775`, radius `4px`, padding `0.375rem 0.75rem`.

### Chips & Badges
- **Tech Stack / Skill Tag**: Background `#111111`, border 1px solid `#797775`, radius `4px`, text `#797773`, font `JetBrains Mono` (`label-tag`), uppercase, padding `0.25rem 0.5rem`.
- **Live Status Chip**: Pill wrapper with `#111111`, border `#797775`, housing a 6px circular dot (`#2E6F4E` or `#7a7770`) accompanied by monospace status text.

### Cards & Artifact Panels
- Base surface `#151515`, 1px border `#797775`, radius `8px`, internal padding `1.75rem`.
- Split structure: Header section featuring monospaced sub-meta (e.g., date, stack, research domain) paired with clean `headline-sm` title, followed by `body-md` in `#797773`, and anchored by bottom metadata chips or outbound code repository links.
- Interactive cards transition border color to `#797773` with no physical translation.

### Input Fields & Contact Modules
- Background `#111111`, border 1px solid `#797775`, radius `4px`, text `#F5F5F5`, placeholder `#555555`, padding `0.75rem 1rem`. Focus state: border-color `#7a7770`, outline none.

### Checkboxes & Radio Selectors
- Geometric square (checkbox) and circle (radio) with 1px border `#797775`, background `#111111`, size `16px`. Checked state: background `#7a7770`, inner mark `#080808`.

### Lists & Activity Feeds
- Hairline horizontal dividers (`1px solid #797775`) between items.
- Tabular row layouts featuring `JetBrains Mono` for dates and version releases on the left, primary descriptive title in `Inter` center-aligned, and outbound arrow indicators right-aligned.

### Domain-Specific Components
- **Code & Query Snippet Windows**: Container with dark title-bar `#111111`, bottom canvas `#0D0D0D`, monospaced syntax highlighting muted in shades of off-white, pewter, and stone.
- **Model Parameter / Metrics Gauges**: Dual-column technical statistics grid displaying high-contrast metric values (`F5F5F5`, `headline-md`) alongside subdued labels (`JetBrains Mono`, `797773`).