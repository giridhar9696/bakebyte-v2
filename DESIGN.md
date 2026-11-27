---
name: BAKE BYTE
description: Homemade celebration cakes with the owner's original golden pastry-house identity.
colors:
  paper: "#fdfdfb"
  paper-2: "#f5f2ea"
  paper-3: "#eee8dc"
  ink: "#3e2112"
  ink-2: "#654a3c"
  muted: "#71655c"
  rule: "#d9d0c4"
  field-edge: "#8b7a68"
  accent: "#ffb31a"
  accent-ink: "#321c0c"
  focus: "#a45c00"
  glass: "#fffdf2d9"
  glass-rule: "#ffffff73"
  on-dark: "#fff9eb"
  on-dark-muted: "#e0ccae"
  dark-soft: "#563521"
  progress: "#f2d592"
  error: "oklch(52% 0.19 27)"
typography:
  display:
    fontFamily: '"Playfair Display", Georgia, serif'
    fontSize: "clamp(2.75rem, 5.4vw, 5.2rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.045em"
  headline:
    fontFamily: '"Playfair Display", Georgia, serif'
    fontSize: "clamp(2.2rem, 4vw, 3.7rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: '"Plus Jakarta Sans", Arial, sans-serif'
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: normal
  body:
    fontFamily: '"Plus Jakarta Sans", Arial, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: '"Plus Jakarta Sans", Arial, sans-serif'
    fontSize: "0.875rem"
  hero-display:
    fontFamily: '"Playfair Display", Georgia, serif'
    fontSize: "clamp(2.6rem, 4.55vw, calc(16px * 1.618 * 1.618 * 1.618))"
    fontWeight: 500
    lineHeight: 1.07
    letterSpacing: "-0.03em"
  hero-body:
    fontFamily: '"Plus Jakarta Sans", Arial, sans-serif'
    fontSize: "clamp(1.1rem, 1.74vw, calc(16px * 1.618))"
    lineHeight: 1.5
rounded:
  control: "8px"
  card: "16px"
  pill: "999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.paper-3}"
    textColor: "{colors.accent-ink}"
  button-quiet:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-glass:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px"
  navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  cake-image:
    rounded: "{rounded.card}"
  step-current:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    width: "28px"
    height: "28px"
---

# Design System: BAKE BYTE

## Overview

**Creative North Star: "The Golden Pastry House"**

The owner's supplied golden pastry-house logo is the identity anchor. Porcelain surfaces, chocolate text and logo gold frame photographs of the owner's cakes. Playfair Display adds a personal celebration tone; Plus Jakarta Sans carries practical ordering details.

The original logo and approved storyboard supersede the previous terracotta guide. Shared navigation, type, controls and footer connect the pages, while each surface keeps its own composition. The guided inquiry's dark introduction and bright workspace belong to that surface, not a universal page template.

**Key Characteristics:**
- Original pastry-house logo with porcelain, chocolate and gold.
- Serif celebration headings with readable sans-serif details.
- Real cake imagery and clear owner contact.
- Purposeful motion with static reduced-motion content.

## Colors

Warm bakery neutrals carry most content; logo gold marks actions, progress and owner contact. Color values in the frontmatter are normative.

### Primary
- **Logo Gold** (`accent`): primary controls, current inquiry step and progress fill.
- **Chocolate Ink** (`ink`): headings and dark inquiry/footer surfaces.
- **Deep Chocolate** (`accent-ink`): text on golden controls.

### Secondary
- **Warm Glass** (`glass`, `glass-rule`): translucent homepage CTA panel and button.
- **Golden Progress Wash** (`progress`): process-page background progress.

### Neutral
- **Porcelain** (`paper`), **Warm Ivory** (`paper-2`) and **Biscuit Paper** (`paper-3`): page, workspace, featured and hover surfaces.
- **Cocoa Text** (`ink-2`) and **Muted Cocoa** (`muted`): supporting prose and field help.
- **Pastry Rule** (`rule`) and **Field Edge** (`field-edge`): dividers and field boundaries.
- **Cream on Chocolate** (`on-dark`, `on-dark-muted`): dark-surface text; `dark-soft` supplies dark dividers.
- **Burnished Focus** (`focus`): keyboard outlines on light surfaces; dark sections use gold.
- **Error** (`error`): invalid field edges and messages.

**The Original Identity Rule.** Preserve the supplied logo and established porcelain, chocolate and gold palette when extending the site.

## Typography

**Display Font:** Playfair Display, with Georgia and serif fallbacks.
**Body Font:** Plus Jakarta Sans, with Arial and sans-serif fallbacks.

**Character:** Serif headings provide warmth; the sans-serif keeps captions, policies and controls direct. Display weight is 500; body weights are 400, 500 and 700.

### Hierarchy
- **Display / Headline:** the fluid sizes in the frontmatter, with tightly spaced, balanced lines.
- **Title:** sans-serif cake captions; process and inquiry headings retain the display face.
- **Body:** 16px at the default root; unclassed paragraphs cap at 65ch.
- **Label:** 14px at the default root; help and errors use 13px.
- **Homepage:** the 16px button base with phi 1.618 yields a 25.888px prose cap and a 67.772816512px heading cap, approximately the requested 67.776px. These are actual CSS calculations, constrained by viewport clamps. Below 760px, prose is 1.1rem and the heading uses `clamp(2.6rem,9vw,3.2rem)`.

**The Readable Brief Rule.** Keep ordering details and the final review in the body face, with explicit labels and wrapping values.

## Layout

The active cascade is `tokens.css` and `base.css` imported by `css/site.css`, followed by `css/refinements.css`. Later active overrides govern legacy token values. The effective container maximum is 1400px; gutters are `clamp(20px,4vw,64px)`. Reused spacing runs from small field gaps to 96px section spacing.

The desktop homepage has a two-column copy/photo hero, three featured designs and a photographic inquiry close. Below 760px the hero and featured grid stack, and the photo becomes 4:5. The guided inquiry joins a 0.9fr dark introduction to a 1.1fr workspace, stacking below 900px. Fields use two columns, becoming one below 760px.

The React gallery uses three columns with the middle pair sticky below the header, becoming static on phone and with reduced motion. The sticky header is 104px high on desktop and 84px on phone. The footer has three desktop columns and one phone column. Privacy text caps at 68ch.

## Elevation & Depth

Surfaces mainly use color, photographic cropping and hairline borders. The homepage CTA is the deliberate glass exception: a warm translucent panel with 18px backdrop blur; its button uses 12px blur and an ambient shadow. This does not make glass the default for forms or gallery tiles.

### Shadow Vocabulary
- **Glass action:** `0 8px 24px #21110724`, used by the homepage CTA button.

## Shapes

Cake images and large joined surfaces use the card radius; fields use the smaller control radius; buttons and navigation actions use pills. The homepage hero forms an arch with 160px upper corners on desktop and 100px on phone. Step indicators are circles. The inquiry introduction and workspace share outer corners instead of forming separate stacked cards.

## Components

### Buttons
Golden primary and transparent quiet controls share 12px by 24px padding and a minimum 52px height. Primary hover switches to biscuit paper with a chocolate border; active moves down 1px. Disabled controls dim. Focus uses a 3px outline with 4px offset. The homepage CTA button uses the glass treatment above.

### Cards / Containers
Cake tiles pair rounded photographs with readable captions. Homepage images lift 4px on hover; sticky gallery images scale to 1.025 inside clipped corners. They add no invented testimonial, price or badge.

### Inputs / Fields
Porcelain fields have a field-edge border, 12px padding, control radius and minimum 52px height. Hover adds ivory; focus remains visible. Invalid fields use the error color, `aria-invalid` and adjacent explanatory text. The design textarea resizes vertically and has a 120px minimum height.

### Navigation
The original logo and inline links anchor the header. Current-page links carry a 3px golden underline. The phone menu exposes expanded state and closes with Escape. The dark footer groups exploration and contact links, with a separate privacy link.

### Guided cake inquiry
The React island moves through Occasion, Your cake and Review, highlighting the current numbered circle and focusing the task heading on step changes. Required details validate per step; errors focus the first affected field. Review shows pickup date/time, servings, flavor, design/reference and budget.

Valid final preparation reveals Open WhatsApp and launches balloons when motion is allowed. Preparing never sends a message or confirms an order. The owner confirms availability, price and pickup. Details remain in page state until the visitor opens the prepared WhatsApp message; `privacy.html` explains storage and external-service handling. This flow is scoped by `.impeccable/surfaces/customization.md`.

### Sticky Instagram gallery
`components/ui/sticky-scroll.tsx` renders seven locally enhanced thumbnails with exact Instagram source links: five Reels and two posts. React Lenis supplies smooth wheel scrolling when motion is allowed. The center pair pins on desktop; phone/reduced-motion content is static. Posts retain post labels. No additional Reels were exposed publicly without login during collection.

### Process progress and introduction
The process page combines a 4px progress rail with a golden page wash. GSAP ScrollTrigger reveals alternating photographs and copy from opposing horizontal directions, once per row. Process images are explicitly illustrative.

The introduction animates curved SVG-clipped layers of the original raster logo, then pops individual BAKE BYTE letters. It runs once per tab session, supports Skip introduction, has a four-second fallback and bypasses reduced motion. Reduced-motion styles remove decorative transitions and the progress wash; core content remains visible.

## Do's and Don'ts

### Do:
- **Do** preserve the owner's original logo, palette and established type pairing.
- **Do** link real cake imagery to its exact Instagram source and label process art as illustrative.
- **Do** retain pickup-only and at-least-24-hours guidance beside the inquiry.
- **Do** keep WhatsApp explicit and describe preparation as an inquiry.
- **Do** preserve visible focus, field errors and static reduced-motion content.
- **Do** record shipping raster origins in `assets/image-provenance.json` or matching sidecars.

### Don't:
- **Don't** require the guided inquiry composition on every page.
- **Don't** turn the gallery's two posts into Reel claims.
- **Don't** invent testimonials, fixed prices, delivery promises or ingredient guarantees.
- **Don't** replace the owner's supplied logo with a recreation.

Not canonized or repaired: the detector's retained Plus Jakarta Sans warning is an incumbent-brand exception, not a new typography rule. Finish review disposition is ship; no material visual fixes remained.
