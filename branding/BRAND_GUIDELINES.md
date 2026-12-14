# DawraLab — Brand Guidelines

**Document ID:** BRD-02  
**Version:** 1.0.0-draft  
**Status:** Draft for owner review  
**Phase:** Brand identity  
**Repository branch:** `rebrand-v1`  
**Date:** 2026-12-14

> **Scope clarification:** This document remains a draft identity reference pending owner approval. The Phase 02 scope statements below describe the original document-preparation scope on 2026-12-14; they do not describe the full current contents of `rebrand-v1`. Current implementation findings are tracked in `docs/REBRAND_V1_REMAINING_AUDIT.md`.

## 1. Brand strategy

### 1.1 Brand essence

**DawraLab makes electrical ideas tangible.** It is a free, browser-based 3D circuit laboratory that brings guided learning and an engineering workspace together without making the experience depend on AI, accounts, paid services, or cloud storage.

### 1.2 Product description

**Short description (English):**  
DawraLab is a free 3D circuit laboratory for learning, exploring, and building electrical ideas in an interactive engineering workspace.

**الوصف المختصر (العربية):**  
DawraLab مختبر دوائر كهربائية ثلاثي الأبعاد ومجاني، يجمع التعلّم العملي واستكشاف الدوائر مع مساحة عمل هندسية تفاعلية.

**One-line value proposition:**  
Learn the circuit. Shape the system. See the connection.

### 1.3 Brand promise and pillars

1. **Understand by doing:** concepts become visible through interactive circuit construction and simulation.
2. **A workspace, not a toy:** the visual language respects learners while remaining credible to practitioners.
3. **Open access:** the product is free; core use does not require an account, cloud sync, paid service, or AI.
4. **Clarity over spectacle:** 3D is used to improve spatial understanding, not as decoration.
5. **Honest engineering:** simulations and generated code are clearly distinguished from physical hardware testing or execution.

### 1.4 Audience and tone

| Audience | Primary need | Brand expression |
|---|---|---|
| Learners and students | Understand components, connections and circuit behavior | Encouraging, clear, progressive; explain before assuming expertise |
| Practitioners and engineers | Explore, prototype concepts and inspect systems | Precise, calm, technical; avoid childish visual metaphors |
| Educators (provisional audience) | Demonstrate concepts and structure practice | Structured and legible; educator is not yet confirmed as a separate primary persona |

**Voice:** confident, precise, curious, supportive, technically honest.  
**Avoid:** exaggerated claims, “AI-powered” positioning, claims of real-world electrical validation, childish language, and sales-led language.

### 1.5 Name rationale and positioning

**DawraLab** combines the Arabic idea of a *dawra* (دائرة / circuit, and also a cycle or loop) with *Lab*, a recognizable signal for experimentation and learning. The name bridges Arabic context and an internationally readable technical suffix. It supports a platform that is both a learning environment and an engineering workspace.

The intended position is: **a free 3D circuit laboratory combining learning and an engineering workspace**—not a replacement for certified electrical engineering tools, physical test equipment, or hardware validation.

**Trademark and domain caution:** this document does not establish ownership, availability, registrability, or legal clearance of “DawraLab”. Before public launch, conduct jurisdiction-specific trademark searches, confusingly-similar mark review, company/name checks where relevant, and domain plus social-handle availability checks. Obtain qualified legal advice. Record the jurisdictions, classes, search date, results, and decision. Do not represent the name as registered or guaranteed.

## 2. Logo exploration — three original directions

All directions below are original DawraLab concepts. They do not reuse third-party logos, stock vectors, or unlicensed visual assets.

### Direction A — Circuit Orbit (selected for this draft)

A custom monoline path suggests a rounded “D” / circuit loop: a stable vertical spine, a curved return path, and three terminal nodes. The open side implies an invitation into a laboratory; the nodes represent connection, learning, and experimentation. It is readable at small sizes and can be used as an app icon without a wordmark.

**Strengths:** distinct silhouette, strong app-icon behavior, works in one color, connects circuit and “Dawra” loop ideas.  
**Risk:** the curve must remain simple; avoid adding tiny traces or decorative pins.

### Direction B — Layered Bench

Three offset rectangular planes form a shallow 3D workbench, with one trace crossing the planes. It emphasizes the workspace and spatial construction.

**Strengths:** communicates 3D workspace and engineering structure.  
**Risk:** can resemble generic isometric software marks; detail may collapse at favicon sizes.

### Direction C — Learning Loop

A continuous loop forms a subtle open-book / circuit hybrid, with a single central node. It emphasizes learning and repeated experimentation.

**Strengths:** approachable and education-forward.  
**Risk:** can skew toward an education-only identity and underrepresent practitioner workflows.

### Selection

**Direction A — Circuit Orbit** is the primary identity direction in this draft because it balances learning and practitioner credibility, has the strongest small-size silhouette, and is easiest to reproduce in monochrome. Direction B and C remain documented alternatives, not approved production marks. Owner review is required before final brand approval.

## 3. Logo family and supplied vector masters

The following original SVG source assets are included in `branding/assets/`:

- `dawralab-mark.svg` — symbol master.
- `dawralab-logo-primary.svg` — primary stacked logo.
- `dawralab-logo-horizontal.svg` — horizontal lockup.
- `dawralab-logo-simple.svg` — simplified one-color mark.
- `dawralab-app-icon.svg` — square application icon master.

### Usage hierarchy

1. Primary stacked logo: brand pages, cover pages, spacious title areas.
2. Horizontal lockup: website header, documentation masthead and compact navigation.
3. Simplified mark: small UI placements, monochrome printing and constrained surfaces.
4. App icon: application tile, favicon derivation and install surfaces.

**Clear space:** maintain at least the width of one terminal node around the full logo.  
**Minimum digital size:** symbol 24 px; horizontal lockup 140 px wide; stacked logo 112 px wide. Below these sizes, use the symbol only.  
**Background:** use the dark mark on light backgrounds and the white/olive reversed mark on dark backgrounds. Keep sufficient contrast.  
**Scaling:** preserve aspect ratio; never stretch, skew, rotate, outline, bevel, or add unapproved effects.  
**Wordmark:** use the exact “DawraLab” casing. Do not split, translate, or re-typeset the wordmark in a different font in production lockups.

### Prohibited use

- Do not recreate or imitate any third-party brand identity or mark.
- Do not add gradients, glow, bevels, shadows, 3D extrusion, outlines or animation to the logo.
- Do not recolor individual nodes arbitrarily.
- Do not place the logo over busy circuit screenshots or low-contrast imagery.
- Do not use the icon as a generic “AI” symbol.
- Do not use the logo to imply certification, safety approval, or hardware validation.
- Do not alter the symbol-to-wordmark proportions or spacing.

## 4. Color identity

The palette is designed around deep olive green, warm sand, and restrained matte gold. Color is semantic, not decorative. Olive defines structural surfaces; matte gold is the primary action and focus accent; sand is used for secondary emphasis.

### 4.1 DawraLab night palette

| Token | HEX | Purpose |
|---|---|---|
| `color.canvas` | `#0F140F` | App canvas |
| `color.surface` | `#171F16` | Panels and cards |
| `color.surface-muted` | `#1A2E1A` | Secondary surfaces |
| `color.text` | `#F5F0E6` | Primary text |
| `color.text-muted` | `#B8B09A` | Secondary text |
| `color.border` | `#394536` | Standard borders |
| `color.primary` | `#1A2E1A` | Primary actions and links |
| `color.primary-hover` | `#223D22` | Hover/pressed state |
| `color.accent` | `#E8DCC3` | Highlights and active traces |
| `color.signal` | `#C9A227` | Caution and attention |
| `color.success` | `#8FAF75` | Success status |
| `color.warning` | `#C9A227` | Warning text/status |
| `color.danger` | `#C77C64` | Error/destructive status |
| `color.focus` | `#C9A227` | Keyboard focus ring |

### 4.2 High-contrast night surfaces

| Token | HEX | Purpose |
|---|---|---|
| `color.canvas` | `#0F140F` | App canvas |
| `color.surface` | `#171F16` | Panels and cards |
| `color.surface-muted` | `#1A2E1A` | Secondary surfaces |
| `color.text` | `#F5F0E6` | Primary text |
| `color.text-muted` | `#B8B09A` | Secondary text |
| `color.border` | `#394536` | Standard borders |
| `color.primary` | `#C9A227` | Primary actions and links |
| `color.primary-hover` | `#D7B84A` | Hover/pressed state |
| `color.accent` | `#E8DCC3` | Highlights and active traces |
| `color.signal` | `#C9A227` | Caution and attention |
| `color.success` | `#8FAF75` | Success status |
| `color.warning` | `#D9B85C` | Warning text/status |
| `color.danger` | `#C77C64` | Error/destructive status |
| `color.focus` | `#C9A227` | Keyboard focus ring |

**Usage rules:** never rely on color alone to convey status; pair status colors with text/icon/shape. Do not use signal matte gold as long-form text on white. Use semantic tokens rather than hard-coded colors in UI components.

## 5. Typography

### Typeface choices

- **Latin (current implementation):** Geist Variable, loaded locally through `@fontsource-variable/geist` and imported by `src/index.css`.
- **Arabic (current implementation):** the CSS requests Noto Sans Arabic and falls back to Tahoma and generic sans-serif. A Noto Sans Arabic font package or font binary is not currently declared in `package.json`; actual rendering therefore depends on font availability on the user's device.
- **Design-system requirement:** select and bundle a licensed Arabic font if consistent cross-device Arabic typography is required. Preserve its upstream license and notices with the shipped font assets.
- **Fallbacks in the current CSS:** `'Geist Variable', sans-serif` for Latin and `'Noto Sans Arabic', 'Tahoma', sans-serif` for Arabic.

The implementation currently uses Geist Variable rather than the previously proposed Inter. This section records the observed implementation and the remaining Arabic font-delivery gap; it does not claim a final typographic approval.

### Type scale

| Token | Size / line height | Use |
|---|---|---|
| `type.display` | 40 / 1.15 | Brand/marketing hero only |
| `type.h1` | 32 / 1.2 | Page title |
| `type.h2` | 24 / 1.3 | Major section |
| `type.h3` | 20 / 1.35 | Panel/section heading |
| `type.body-lg` | 18 / 1.55 | Introductory copy |
| `type.body` | 16 / 1.5 | Default body |
| `type.body-sm` | 14 / 1.45 | Secondary/supporting copy |
| `type.caption` | 12 / 1.4 | Metadata; never essential instructions |
| `type.code` | 13 / 1.5 | Code and technical values |

Use a minimum 14 px for ordinary interface text where practical. Avoid long passages in all caps. Use tabular numerals for measurements, component values and instrument readings.

## 6. Arabic and RTL interface rules

1. Set document direction and language at the application shell according to the selected locale (`lang="ar"`, `dir="rtl"` for Arabic).
2. Use CSS logical properties (`margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `border-inline-start`) rather than left/right assumptions.
3. Mirror directional navigation affordances (back/forward, breadcrumb progression, drawer placement) where their meaning is directional.
4. Do **not** mirror universal symbols, brand marks, electrical symbols, circuit diagrams, pin layouts, coordinate axes, charts whose axes encode physical meaning, or engineering diagrams.
5. The **circuit board/canvas and circuit editor must not be automatically mirrored**. Keep coordinate systems, component orientation, pin numbering, wire geometry, and engineering conventions stable in both locales.
6. The **code editor must not be automatically mirrored**. Code remains LTR with explicit `dir="ltr"`, monospaced font, and isolated bidirectional text handling.
7. Use `dir="auto"` only for user-generated prose where direction is unknown. Use `<bdi>` or equivalent isolation for mixed-direction identifiers, file names, paths, values and code tokens.
8. Keep numeric values, units, formulae, component references and API identifiers in their correct direction; do not reverse character order to simulate RTL.
9. Verify mixed Arabic/Latin labels, validation messages, tooltips, keyboard navigation, dialogs, tables and responsive layouts at narrow widths.
10. Locale switching must not reset a user's project, selection, zoom, simulation state or editor content.

**RTL acceptance examples:** Arabic navigation reads right-to-left; the circuit canvas retains the same coordinate and component layout; code remains left-to-right; identifiers such as `R1`, `GPIO_2`, `10 kΩ` remain readable and ordered.

## 7. Iconography and supporting graphics

- Use a consistent 2 px stroke at a 24 px reference grid, rounded joins and caps, simple silhouettes and no filled ornamental backgrounds by default.
- Prefer original geometric line icons for circuit-specific concepts. Generic interface icons may use a permissively licensed library only after its license and attribution requirements are recorded.
- Keep icon meanings stable across light/dark themes; use semantic color tokens.
- Circuit symbols must follow recognized electrical conventions and must not be stylized in ways that change meaning.
- Supporting illustrations: abstract traces, grid fields, component silhouettes and restrained isometric lab diagrams. Draw these as original vector artwork; do not use unlicensed screenshots, stock imagery or external brand assets.
- Avoid generic AI sparkles, robot heads, purple gradients, cartoon mascots, photorealistic stock engineers and decorative circuit-board wallpaper.
- Do not use an icon alone for a critical action unless its accessible name and tooltip are available.

## 8. Motion principles

- Motion communicates state change, focus, connection, or spatial transition; it is not decoration.
- Use short, calm transitions; avoid parallax, perpetual motion, flashing, spring overshoot and animated logo treatments.
- Respect `prefers-reduced-motion: reduce`; remove non-essential movement and replace animated transitions with immediate state changes.
- Do not animate electrical behavior in a way that implies real hardware measurement or safety certification.
- Motion tokens and implementation guidance are defined in DESIGN_SYSTEM.md.

## 9. Accessibility and preliminary contrast review

Target **WCAG 2.2 AA** for text and essential controls. Contrast figures below are calculated from the proposed HEX values using the WCAG relative-luminance formula; they are a palette-level preliminary check, not a full interface audit.

| Foreground | Background | Approx. ratio | Initial assessment |
|---|---|---:|---|
| Primary text `#F5F0E6` | Canvas `#0F140F` | 16.40:1 | AAA |
| Secondary text `#B8B09A` | Canvas `#0F140F` | 8.62:1 | AAA |
| Matte gold `#C9A227` | Canvas `#0F140F` | 7.70:1 | AAA |
| Sand `#E8DCC3` | Olive `#1A2E1A` | 10.66:1 | AAA |
| Primary text `#F5F0E6` | Olive `#1A2E1A` | 12.75:1 | AAA |
| Matte gold `#C9A227` | Panel `#171F16` | 6.98:1 | AA |
| Secondary text `#B8B09A` | Panel `#171F16` | 7.81:1 | AAA |

**Caution:** matte gold on white is not approved for small text. Use dark matte gold text `#C9A227` on light surfaces or pair matte gold fills with dark text. The primary olive is approved for text on white; the bright accent olive is for large graphic elements or dark surfaces, not small text on white.

### Accessibility recommendations

- Meet 4.5:1 for normal text, 3:1 for large text and essential non-text UI boundaries/icons.
- Provide visible keyboard focus, logical tab order, semantic landmarks, labels, accessible names and error announcements.
- Do not encode wire state, voltage, success, warnings or simulation status by color alone; add labels, patterns or shapes.
- Provide keyboard alternatives for canvas actions and a non-canvas way to inspect key component properties where feasible.
- Ensure zoom, selection and drag operations have accessible alternatives; do not make color perception the only way to distinguish wires.
- Test text scaling to 200%, reflow at 320 CSS px, reduced motion, high contrast modes and screen-reader reading order.
- Conduct a full component-level contrast and keyboard audit during UX/UI phase; no full application audit is claimed here.

## 10. Brand asset inventory and export specification

| Asset | Master format | Export variants | Notes |
|---|---|---|---|
| Symbol | SVG | SVG, PNG 1x/2x/3x | Transparent background |
| Primary stacked logo | SVG | SVG, PNG 1x/2x/3x | Light and reversed |
| Horizontal logo | SVG | SVG, PNG 1x/2x/3x | Header use |
| Simplified monochrome mark | SVG | SVG, PNG 1x/2x/3x | One-color |
| App icon | SVG | PNG 1024, 512, 256, 192, 180,  favicon 48/32/16 | Square safe area |
| Social avatar | SVG master | PNG 800×800 | Symbol only |
| Social cover | Source design | PNG 1500×500 and platform-specific crops | Create only when required |
| Color swatches | CSS/JSON tokens | CSS, JSON, PDF reference | Keep token names stable |
| Brand guide | Markdown | PDF optional | Markdown remains source of truth |

**Export rules:** SVG viewBox must be tight and deterministic; remove editor metadata; preserve transparent backgrounds unless a solid app-icon tile is specified; raster exports use sRGB; avoid lossy JPEG for logos; verify at 16, 24, 32, 48, 128 and 256 px; include light/dark versions; outline text only in delivery copies while retaining editable source; include font licenses if font binaries are redistributed.

## 11. Governance, legal and release checks

- This is a proposed identity system, not a trademark clearance opinion.
- Before launch: trademark search, domain search, social handle review, legal review, and written owner approval of the chosen name and mark.
- Record licenses for every font, icon pack and third-party asset used in the final delivered identity.
- Do not alter or remove the original repository LICENSE, copyright notices or third-party notices.
- **Historical Phase 02 scope (2026-12-14):** the original identity-document deliverable covered documentation and original SVG source assets only. This historical boundary is not a claim that the current `rebrand-v1` branch contains no application, package, HTML, PWA or workflow changes; consult `docs/REBRAND_V1_REMAINING_AUDIT.md` for the current branch status.

## 12. Approval checklist

- [ ] Owner approves brand strategy and product description.
- [ ] Owner selects/approves one of the three logo directions.
- [ ] Owner approves the proposed Circuit Orbit logo family.
- [ ] Owner approves light and dark palettes.
- [ ] Owner approves typography and font licensing plan.
- [ ] Arabic/RTL behavior is accepted, including non-mirroring of circuit canvas and code editor.
- [ ] Preliminary contrast review accepted; full UI audit remains scheduled.
- [ ] Trademark, domain and social handle checks completed by the responsible owner/legal reviewer.
- [ ] Asset export package and final production formats approved.
