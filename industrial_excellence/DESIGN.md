---
name: Industrial Excellence
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#b9c8de'
  on-secondary: '#233143'
  secondary-container: '#39485a'
  on-secondary-container: '#a7b6cc'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00a572'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#d4e4fa'
  secondary-fixed-dim: '#b9c8de'
  on-secondary-fixed: '#0d1c2d'
  on-secondary-fixed-variant: '#39485a'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  headline-xl:
    fontFamily: IBM Plex Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: IBM Plex Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
The design system embodies "Industrial Excellence"—a philosophy rooted in precision, durability, and high-performance engineering. It is designed for mission-critical applications where clarity and structural integrity are paramount. The target audience includes engineers, data analysts, and technical operators who require immediate information retrieval without visual fatigue.

The aesthetic is a sophisticated blend of **Corporate Modern** and **Technical Minimalism**. It utilizes a dark-mode-first approach that emphasizes functional depth over decorative flair. Every interface element feels machined rather than drawn, evoking a sense of reliability and expert craftsmanship. The UI should feel substantial, authoritative, and perfectly calibrated.

## Colors
The palette is optimized for extreme legibility in low-light, high-productivity environments. The core background uses a deep charcoal-black (`#020617`) to maximize contrast ratios.

- **Primary:** A high-vibrancy engineering blue (`#3B82F6`) used for critical actions. It is tested against pure white (`#FFFFFF`) to ensure WCAG AAA compliance for text-on-primary.
- **Surface Hierarchy:** Depth is achieved through "Tonal Tiering" rather than shadows. Surfaces get lighter as they rise in the stack, moving from `surface-lowest` (base containers) to `surface-high` (modals and popovers).
- **Text Contrast:** `on-surface-high` is reserved for headings and primary content, while `on-surface-low` is used for metadata, ensuring a clear information hierarchy through value rather than just size.

## Typography
The typographic system utilizes a tri-font strategy to differentiate information types. 

1. **Headlines (IBM Plex Sans):** The industrial-humanist hybrid provides a technical yet readable structure. 
2. **Body (Inter):** Chosen for its exceptional legibility on digital screens and high x-height, ensuring long-form technical data remains accessible.
3. **Labels & Data (JetBrains Mono):** Used for micro-copy, status codes, and numerical data. The monospaced nature reinforces the industrial identity and ensures tabular data aligns perfectly.

Text-on-surface tokens must always use the highest contrast weights for primary data points.

## Layout & Spacing
The layout follows a rigorous **8pt Grid System** to maintain mathematical alignment.

- **Desktop:** A 12-column fluid grid with 24px gutters. Content is often grouped in functional "modules" or panes that mimic industrial control panels.
- **Mobile:** A 4-column grid with 16px margins.
- **Rhythm:** Vertical rhythm is strictly enforced. Elements should be spaced using `md` (16px) or `lg` (24px) increments to ensure the UI feels organized and intentional. 

Components should use "High-Density" spacing for data-heavy views, reducing internal padding to allow more information on-screen without sacrificing clarity.

## Elevation & Depth
In this dark-themed industrial system, depth is communicated through **Tonal Layering** and **Subtle Outlines** rather than traditional shadows.

- **Layering:** Elements "lift" off the surface by becoming lighter. A modal (Surface High) is visually closer to the user because it uses a lighter slate-gray than the base background.
- **Borders:** Every container and card must use a 1px solid border. The border color should be one tier lighter than the surface it sits on (e.g., a `surface-low` card uses a `surface-mid` border). This creates "Ghost Outlines" that define the structure in low-light environments.
- **Shadows:** If used, they are reserved only for the highest-level overlays (modals) and should be "Ambient" (0% offset, large blur, 40% black) to prevent a muddy appearance.

## Shapes
Shapes are disciplined and "Soft-Industrial." We avoid pure sharp corners to prevent a dated "Windows 95" look, but maintain a low radius to preserve a professional, tool-like feel.

- **Standard Elements (Buttons, Inputs):** 0.25rem (4px).
- **Large Containers (Cards, Panes):** 0.5rem (8px).
- **Interactive Feedback:** Focus states should utilize a 2px offset ring in the Primary color to ensure high visibility for keyboard navigation.

## Components
- **Buttons:** Primary buttons are solid `#3B82F6` with `#FFFFFF` text. Secondary buttons are outlined with a 1px border. The hover state should increase surface brightness by 10%.
- **Input Fields:** Use a `surface-low` fill with a `surface-mid` border. The label uses `label-sm` (JetBrains Mono) and sits above the field, never inside as a placeholder, to maintain visibility during data entry.
- **Cards:** Cards should not have shadows. They are defined by their border-stroke and a subtle background shift from the main page background.
- **Chips/Status:** Use Tertiary (`#10B981`) for success/active states. Status indicators should pair a small colored dot with `label-sm` typography.
- **Lists:** High-density rows with 1px dividers. Use `surface-mid` for hover states on list items.
- **Data Tables:** Header cells must use `surface-low` background with `label-sm` uppercase text for maximum "Industrial" feel.