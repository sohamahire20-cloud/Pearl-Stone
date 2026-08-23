---
name: Pearlstone Villa
colors:
  surface: '#fdf8f7'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f1'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e5e2e0'
  on-surface: '#1c1b1b'
  on-surface-variant: '#484740'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ee'
  outline: '#79776f'
  outline-variant: '#cac6bd'
  surface-tint: '#605e59'
  primary: '#605e59'
  on-primary: '#ffffff'
  primary-container: '#f5f1ea'
  on-primary-container: '#6f6d68'
  inverse-primary: '#c9c6c0'
  secondary: '#605e5a'
  on-secondary: '#ffffff'
  secondary-container: '#e3dfda'
  on-secondary-container: '#64625e'
  tertiary: '#625e57'
  on-tertiary: '#ffffff'
  tertiary-container: '#f8f0e7'
  on-tertiary-container: '#726d66'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e6e2db'
  primary-fixed-dim: '#c9c6c0'
  on-primary-fixed: '#1c1c18'
  on-primary-fixed-variant: '#484742'
  secondary-fixed: '#e6e2dd'
  secondary-fixed-dim: '#cac6c1'
  on-secondary-fixed: '#1c1b19'
  on-secondary-fixed-variant: '#484743'
  tertiary-fixed: '#e9e1d8'
  tertiary-fixed-dim: '#ccc5bd'
  on-tertiary-fixed: '#1e1b16'
  on-tertiary-fixed-variant: '#4a4640'
  background: '#fdf8f7'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e0'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '400'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '300'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  nav-link:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.15em
  label-sm:
    fontFamily: Montserrat
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.05em
spacing:
  container-max: 1440px
  edge-margin-desktop: 80px
  edge-margin-mobile: 24px
  gutter: 32px
  section-gap: 120px
  element-gap: 16px
---

## Brand & Style

The design system is built upon a philosophy of "Quiet Luxury." It targets a high-discerning clientele seeking exclusivity, privacy, and architectural harmony. The visual language is cinematic and editorial, leaning heavily into **Minimalism** with a focus on structured whitespace and large-scale photography.

The emotional response should be one of immediate decompression—calm, grounded, and sophisticated. Avoid all "app-like" trends; there are no playful interactions or vibrant gradients. Instead, the UI acts as a silent frame for the waterfront estate's natural beauty. Layouts are inspired by high-end architectural journals and luxury hospitality brochures, emphasizing a boutique, human-centric experience rather than a transactional one.

## Colors

This design system utilizes a high-contrast, nature-inspired palette to establish a sense of place.

- **Primary Background (Warm Ivory):** Replaces pure white to provide a softer, more organic feel that mimics natural stone and high-quality paper stock.
- **Primary Text (Deep Charcoal):** Used for all critical information and body text to ensure maximum legibility against the ivory background without the harshness of pure black.
- **Secondary Elements (Muted Stone):** Applied to subtle borders, dividers, and secondary captions.
- **Accents (Subtle Forest Green):** Used for icons and small decorative elements that signify the estate's lush environment.
- **CTA Accents (Restrained Bronze):** Reserved exclusively for primary call-to-actions and "Book Now" prompts. Use sparingly to maintain its premium impact.

## Typography

Typography is the primary driver of the "Editorial" feel. 

**Playfair Display** is used for all major headings. It should be typeset with generous leading and occasional negative letter-spacing for large display sizes to create a cinematic, high-fashion look.

**Montserrat** is used for utility and body copy. To maintain the luxury feel, body text should utilize the 'Light' (300) weight for long-form descriptions to avoid visual heaviness. Navigation and labels are always uppercase with increased tracking (letter-spacing) to signify precision and order.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop, centered within a 1440px container. 

- **Columns:** A 12-column grid is used for structured content, but editorial sections should often break the grid—for instance, using 1-column offsets to create asymmetrical balance.
- **Whitespace:** Use significant vertical padding (`section-gap`) between content blocks to allow the imagery to breathe.
- **Photography:** Images should alternate between full-bleed hero sections and contained, "museum-framed" blocks with wide margins.
- **Mobile:** Transition to a single-column layout with 24px side margins. Typography scales down significantly to ensure the serif headings remain elegant rather than overwhelming.

## Elevation & Depth

This design system rejects all depth-mimicking effects. 

- **Flat Hierarchy:** No drop shadows or inner glows are permitted.
- **Border-Based Definition:** Use thin, 1px solid lines in `Muted Stone` to separate sections or define form fields.
- **Tonal Layering:** Depth is achieved solely through color blocking (e.g., placing a `Deep Charcoal` text block over a `Warm Ivory` background) and the strategic use of high-resolution imagery.
- **Overlays:** Text may occasionally overlap imagery using a simple scrim or direct placement if the image contrast allows, maintaining a flat, printed-matter aesthetic.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Every UI element—including buttons, input fields, image containers, and cards—must have square corners. This reinforces the architectural and "stone-cut" nature of the Pearlstone Villa brand. Rectilinear forms provide a sense of stability and timelessness that rounded corners (which often feel digital or consumer-grade) cannot achieve.

## Components

### Buttons
- **Primary:** Sharp-edged, solid `Deep Charcoal` with `Warm Ivory` text. Text is uppercase Montserrat with 0.1em tracking.
- **Secondary:** Transparent background with a 1px `Deep Charcoal` border. 
- **CTA:** Solid `Restrained Bronze`. Used only for final booking actions.

### Input Fields
- Underline-style only (1px border-bottom in `Muted Stone`) or fully enclosed sharp boxes. No background fill. Labels are small, uppercase, and positioned above the line.

### Cards
- No shadows or borders. The "card" is defined by the image it contains. Titles are placed below the image in Playfair Display, with a small Montserrat label above for categorization.

### Navigation
- A minimal top bar. Links are spaced widely. The brand wordmark is centered. Use a simple "hamburger" icon for mobile that opens a full-screen `Warm Ivory` overlay.

### Lists & Dividers
- Lists use `Muted Stone` horizontal rules (1px) between items. Bullets are replaced by small, custom `Subtle Forest Green` squares or are omitted entirely in favor of indentation.