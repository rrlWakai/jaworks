---
name: High-Contrast Industrial
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#576400'
  on-secondary: '#ffffff'
  secondary-container: '#d0ed00'
  on-secondary-container: '#5b6900'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00174b'
  on-tertiary-container: '#497cff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#d3f000'
  secondary-fixed-dim: '#b9d300'
  on-secondary-fixed: '#191e00'
  on-secondary-fixed-variant: '#414c00'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#b4c5ff'
  on-tertiary-fixed: '#00174b'
  on-tertiary-fixed-variant: '#003ea8'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Archivo Narrow
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Archivo Narrow
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Archivo Narrow
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Archivo Narrow
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is engineered for utility, efficiency, and unwavering clarity. Targeted at professional environments where data density and rapid decision-making are paramount, it adopts a **High-Contrast Industrial** aesthetic. This style merges the raw, structural honesty of Brutalism with the refined precision of modern SaaS.

The UI evokes an emotional response of reliability and authority. It uses heavy strokes, intentional whitespace, and a rigid adherence to a mathematical grid to ensure that information hierarchy is never ambiguous. Visual impact is achieved through stark contrasts and a "form follows function" philosophy, eliminating decorative fluff in favor of high-visibility interface mechanics.

## Colors
This design system utilizes a high-contrast palette optimized for WCAG AA compliance. The primary interaction color is a deep, absolute black (#000000), providing maximum "ink-on-paper" legibility. A vibrant electric lime (#E0FF00) serves as a functional secondary color for highlighting active states and critical calls to action, while a precision blue (#2563EB) is reserved for informational links and system messaging.

Surface containers are strictly tiered to ensure separation without relying on shadows. Text contrast is strictly enforced: all body copy on light surfaces must maintain a ratio of at least 4.5:1, while headlines aim for 7:1. Outlines are used aggressively to define boundaries, using absolute black for primary containers and a mid-gray for secondary grouping.

## Typography
The typographic system is built on a foundation of industrial efficiency. **Archivo Narrow** is used for headlines to maximize character density and impact, allowing for large-scale titles that remain legible even at condensed widths. 

**Inter** handles the primary body copy, chosen for its neutral tone and exceptional legibility at small sizes. For technical metadata, code, and UI labels, **JetBrains Mono** provides a monospaced structure that reinforces the technical nature of the design system. All type is rendered with "antialiased" smoothing and high-contrast color tokens to ensure accessibility.

## Layout & Spacing
The layout operates on a strict 4px baseline grid. It uses a **Fixed Grid** model for desktop environments (12 columns, 1200px max-width) to maintain structural integrity, transitioning to a fluid layout for mobile devices.

Spacing is used to create "zones" of information. High-density data areas use the `sm` (8px) and `md` (16px) tokens to keep related items grouped tightly, while layout-level separation uses `xl` (32px) to provide breathing room. Gutters are kept consistent at 16px to ensure a rhythmic vertical flow across all screen sizes.

## Elevation & Depth
In this design system, depth is achieved through **Bold Borders** and **Tonal Layers** rather than shadows. Ambient shadows are strictly avoided to maintain a crisp, technical look. 

Hierarchy is communicated by "stacking" surfaces. The base background is white; higher-level containers use light gray backgrounds with 2px solid black borders. When an element is focused or active, it may receive a secondary color fill or a thicker 3px border. This "flat-depth" approach ensures that even in low-light or high-glare environments, the structural boundaries of the UI remain unmistakable.

## Shapes
The shape language is strictly **Sharp (0)**. Every corner is a 90-degree angle. This reinforces the industrial, grid-bound nature of the design system. Rounded corners are perceived as "soft" or "friendly," which contradicts the utilitarian and authoritative goals of this UI. Square corners allow for perfectly seamless tiling of components and a more aggressive visual profile.

## Components
- **Buttons:** Primary buttons are solid black with white JetBrains Mono text in all-caps. Secondary buttons use a 2px black outline. Hover states trigger a fill of the secondary "Electric Lime" color.
- **Inputs:** Text fields use a 2px black border with 12px internal padding. Labels are always positioned above the field in `label-sm` (monospaced).
- **Cards:** Defined by a 1px `outline-muted` border for standard content and a 2px `outline-strong` border for featured or interactive content. No shadows.
- **Chips:** Small, rectangular blocks with a gray background and monospaced text. Active chips flip to a black background with white text.
- **Lists:** Separated by 1px horizontal dividers. Selected items use a subtle `surface-low` background tint and a 4px vertical "accent bar" of the primary color on the left edge.
- **Checkboxes/Radios:** Large 20px squares/circles with heavy 2px borders. High-contrast checkmarks ensure state clarity.