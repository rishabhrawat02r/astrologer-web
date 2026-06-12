---
name: Dharma & Jyotisha
colors:
  surface: '#fff8f6'
  surface-dim: '#ffcfc7'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e6'
  surface-container-high: '#ffe2dd'
  surface-container-highest: '#ffdad4'
  on-surface: '#410000'
  on-surface-variant: '#554336'
  inverse-surface: '#690000'
  inverse-on-surface: '#ffedea'
  outline: '#887364'
  outline-variant: '#dbc2b0'
  surface-tint: '#8f4e00'
  primary: '#8f4e00'
  on-primary: '#ffffff'
  primary-container: '#ff9933'
  on-primary-container: '#693800'
  inverse-primary: '#ffb77a'
  secondary: '#bc0000'
  on-secondary: '#ffffff'
  secondary-container: '#e61a0e'
  on-secondary-container: '#fffbff'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#d3ae36'
  on-tertiary-container: '#544200'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc2'
  primary-fixed-dim: '#ffb77a'
  on-primary-fixed: '#2e1500'
  on-primary-fixed-variant: '#6d3a00'
  secondary-fixed: '#ffdad4'
  secondary-fixed-dim: '#ffb4a8'
  on-secondary-fixed: '#410000'
  on-secondary-fixed-variant: '#930000'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#fff8f6'
  on-background: '#410000'
  surface-variant: '#ffdad4'
typography:
  display-lg:
    fontFamily: Literata
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  section-padding: 80px
---

## Brand & Style

The design system is crafted to evoke the wisdom, authority, and sanctity of Vedic astrology. It balances traditional Indian spiritual aesthetics with a professional, high-end digital experience. The target audience seeks guidance, clarity, and a connection to ancient traditions, requiring a UI that feels both intellectually rigorous and spiritually grounded.

The style is **Tactile & Professional**, utilizing subtle paper textures and ornate gold detailing to mimic physical horoscopes and ancient manuscripts. It avoids the clutter of many spiritual sites, opting instead for a structured, editorial layout that commands respect.

- **Emotional Response:** Reverence, trust, clarity, and timelessness.
- **Visual Influence:** Traditional Vedic manuscripts, temple architecture, and premium stationery.

## Colors

The palette is rooted in the sacred colors of Hindu tradition. **Deep Saffron** serves as the primary energetic driver, used for calls to action and highlights. **Sacred Red** and **Deep Maroon** provide grounding and authority, used primarily for headers, borders, and significant semantic elements. **Elegant Gold** is reserved for iconography, ornate borders, and subtle gradients to imply premium quality.

The background is not a pure white but a warm **Paper Tint (#FDF9F3)**, reducing digital eye strain and enhancing the tactile feel of the design system.

## Typography

This design system utilizes **Literata** for all headings to provide an authoritative, bookish feel that mimics scholarly Vedic texts. It offers the refined serifs required for a "Sanskrit-adjacent" aesthetic while remaining highly legible. 

**Source Sans 3** is used for body copy and UI elements to ensure clarity and professionalism, providing a modern counterpoint to the traditional headlines. 

- **Hierarchy:** Use large display type for Sanskrit mantras or primary section titles.
- **Styling:** Key headings should be rendered in Deep Maroon or Sacred Red. Captions and labels benefit from a slight letter-spacing increase to maintain a clean, organized appearance.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain the "manuscript" feel, centering content within a generous container. On mobile, the system transitions to a fluid single-column layout with increased vertical breathing room.

- **Rhythm:** An 8px base unit governs all padding and margins. 
- **Margins:** Large vertical gutters (80px+) are used between sections to separate different astrological services, ensuring the user does not feel overwhelmed.
- **Mandala Alignment:** Decorative elements (Mandala segments) should be positioned at the edges of the container or used as subtle, fixed background elements behind content sections.

## Elevation & Depth

This design system avoids heavy drop shadows, opting instead for **Tonal Layers** and **Gold Outlines**. Depth is created through the stacking of surfaces rather than light sources.

- **Surfaces:** Use a slightly lighter paper tint or a very subtle Gold border (1px) to elevate cards from the background.
- **Textures:** A very faint grain or "handmade paper" texture should be applied to the primary background layer.
- **Dividers:** Use ornate, horizontal "Kalash" or "Lotus" inspired divider lines in Gold or Maroon instead of simple grey lines.

## Shapes

The shape language is **Soft and Traditional**. While modern buttons use a slight radius (4px), containers for charts (Kundali) and high-level sections should remain sharp or use "bracketed" corners to reflect traditional architectural details.

- **Primary Corners:** 4px radius for a subtle, professional softness.
- **Accents:** Circular shapes are reserved for Mandala elements and Chakra icons, creating a visual distinction between functional UI and spiritual symbols.

## Components

- **Buttons:** Primary buttons use a Saffron-to-Deep Saffron vertical gradient with a 1px Gold border. Text is set in Source Sans 3, Semi-bold, in Deep Maroon.
- **Cards:** Used for Horoscopes or Service listings. Cards feature a 1px Gold border and a subtle Deep Maroon top-border (4px) to denote importance. 
- **Input Fields:** Traditional "underline-only" inputs or fields with a very light Paper-tint fill. Focus state uses a Sacred Red underline.
- **Kundali (Charts):** Should be rendered with Deep Maroon lines and Gold text for planets. The grid must be crisp and high-contrast.
- **Iconography:** Use line-art style icons with a Gold stroke. Icons should incorporate subtle Vedic motifs (Lotus, Om, Sun, Moon).
- **Navigation:** A sticky top bar in Deep Maroon with Gold text links, ensuring the "Premium" feel is constant as the user scrolls.