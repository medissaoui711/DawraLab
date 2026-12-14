# DawraLab — Design System

**Document ID:** DS-02  
**Version:** 1.0.0-draft  
**Status:** Draft for owner review  
**Related:** BRAND_GUIDELINES.md (BRD-02)  
**Date:** 2026-12-14

> **Scope clarification:** This remains a draft design reference pending owner approval. Phase 02 references in this document describe the original design-document scope on 2026-12-14, not the full current contents of `rebrand-v1`. Current implementation findings are tracked in `docs/REBRAND_V1_REMAINING_AUDIT.md`.

## 1. Purpose and scope

This document defines the proposed visual foundations and implementation-facing design tokens for DawraLab. It is a design specification only. It does not authorize or perform changes to `src/`, dependencies, `package.json`, `index.html`, PWA configuration/assets, workflows, Vercel settings or deployment.

The system must serve two modes of use—learning and practitioner workspace—without fragmenting the product into unrelated visual styles. The interface should feel like a precise instrument environment: calm surfaces, clear hierarchy, restrained accent color, and engineering data that remains legible.

## 2. Design principles

1. **Workspace first:** preserve screen space for the circuit canvas and technical content.
2. **Learnable depth:** expose essential actions clearly; place advanced controls in predictable secondary layers.
3. **Engineering fidelity:** never mirror or cosmetically alter electrical conventions.
4. **Accessible by default:** contrast, keyboard focus, readable type and reduced-motion behavior are foundations.
5. **No AI-first cues:** avoid AI branding, AI sparkle motifs, and AI-dependent onboarding.
6. **Consistent semantics:** the same token means the same thing across all labs and tools.

## 3. Color tokens

### 3.1 DawraLab night palette

| Token | Value |
|---|---|
| `--dl-color-canvas` | `#0F140F` |
| `--dl-color-surface` | `#171F16` |
| `--dl-color-surface-muted` | `#1A2E1A` |
| `--dl-color-text` | `#F5F0E6` |
| `--dl-color-text-muted` | `#B8B09A` |
| `--dl-color-border` | `#394536` |
| `--dl-color-primary` | `#1A2E1A` |
| `--dl-color-primary-hover` | `#223D22` |
| `--dl-color-accent` | `#E8DCC3` |
| `--dl-color-signal` | `#C9A227` |
| `--dl-color-success` | `#8FAF75` |
| `--dl-color-warning` | `#C9A227` |
| `--dl-color-danger` | `#C77C64` |
| `--dl-color-focus` | `#C9A227` |

### 3.2 Deep night surfaces

| Token | Value |
|---|---|
| `--dl-color-canvas` | `#0F140F` |
| `--dl-color-surface` | `#171F16` |
| `--dl-color-surface-muted` | `#1A2E1A` |
| `--dl-color-text` | `#F5F0E6` |
| `--dl-color-text-muted` | `#B8B09A` |
| `--dl-color-border` | `#394536` |
| `--dl-color-primary` | `#C9A227` |
| `--dl-color-primary-hover` | `#D7B84A` |
| `--dl-color-accent` | `#E8DCC3` |
| `--dl-color-signal` | `#C9A227` |
| `--dl-color-success` | `#8FAF75` |
| `--dl-color-warning` | `#D9B85C` |
| `--dl-color-danger` | `#C77C64` |
| `--dl-color-focus` | `#C9A227` |

### 3.3 Semantic usage

- Canvas: page background only.
- Surface: editor panels, dialogs and menus.
- Surface-muted: selected rows, quiet tool areas and secondary panels.
- Primary: primary action, active selection and links.
- Accent: circuit trace highlights and high-visibility non-text emphasis.
- Signal: caution, attention and selected engineering signals; never success.
- Success/warning/danger: status only, always paired with text/icon/pattern.
- Focus: visible keyboard focus ring, never removed.

## 4. Typography tokens

| Token | Value | Usage |
|---|---|---|
| `--dl-font-latin` | `Inter, system-ui, sans-serif` | English and Latin UI |
| `--dl-font-arabic` | `"Noto Sans Arabic", Inter, system-ui, sans-serif` | Arabic UI |
| `--dl-font-mixed` | `Inter, "Noto Sans Arabic", system-ui, sans-serif` | Mixed direction content |
| `--dl-font-code` | `"JetBrains Mono", "Cascadia Code", Consolas, monospace` | Code/editor values; use only if font licensing and availability are confirmed |
| `--dl-text-xs` | 12px | Metadata only |
| `--dl-text-sm` | 14px | Supporting UI |
| `--dl-text-md` | 16px | Default body |
| `--dl-text-lg` | 18px | Intro/lead |
| `--dl-text-xl` | 20px | Section heading |
| `--dl-text-2xl` | 24px | Major heading |
| `--dl-text-3xl` | 32px | Page title |
| `--dl-text-display` | 40px | Marketing hero |
| `--dl-leading-tight` | 1.2 | Headings |
| `--dl-leading-normal` | 1.5 | Body |
| `--dl-leading-relaxed` | 1.65 | Long-form text |

Arabic font selection and Latin font selection are specified in BRAND_GUIDELINES.md. Font binaries are not added in this phase. Code editor must use a monospaced font and LTR direction regardless of application locale.

## 5. Spacing and layout tokens

Use a 4 px base grid. Values are multiples of 4 unless a component-specific optical correction is documented.

| Token | Value |
|---|---:|
| `--dl-space-0` | 0px |
| `--dl-space-1` | 4px |
| `--dl-space-2` | 8px |
| `--dl-space-3` | 12px |
| `--dl-space-4` | 16px |
| `--dl-space-5` | 20px |
| `--dl-space-6` | 24px |
| `--dl-space-8` | 32px |
| `--dl-space-10` | 40px |
| `--dl-space-12` | 48px |
| `--dl-space-16` | 64px |
| `--dl-space-20` | 80px |

Layout guidance:
- Keep editor canvas as the dominant flexible region.
- Use compact 8–12 px gaps for dense tool controls; 16–24 px for content groups.
- Do not wrap every technical control in a rounded card. Use dividers, alignment and typography to establish grouping.
- Reserve persistent side panels for high-frequency tasks; low-frequency configuration belongs in secondary panels/dialogs.
- Responsive breakpoints are implementation decisions for the UX/UI phase; test narrow widths without hiding critical editing actions.

## 6. Borders, radii and shadows

| Token | Value | Usage |
|---|---|---|
| `--dl-border-width` | 1px | Default separators |
| `--dl-border-strong-width` | 2px | Focus/selected boundary where needed |
| `--dl-radius-xs` | 3px | Dense technical controls |
| `--dl-radius-sm` | 6px | Inputs and compact buttons |
| `--dl-radius-md` | 10px | Panels and dialogs |
| `--dl-radius-lg` | 14px | Large surfaces only |
| `--dl-radius-pill` | 999px | Tags and status pills only |
| `--dl-shadow-1` | `0 1px 2px rgb(16 27 45 / 0.08)` | Small elevation |
| `--dl-shadow-2` | `0 4px 12px rgb(16 27 45 / 0.10)` | Floating menu/dialog |
| `--dl-shadow-3` | `0 12px 28px rgb(16 27 45 / 0.14)` | Modal overlay |

Avoid heavy shadows, glassmorphism, excessive rounded cards and nested surfaces. Dark theme shadows should be subtle; prefer border and surface contrast.

## 7. Motion tokens

| Token | Value | Use |
|---|---|---|
| `--dl-motion-fast` | 100ms | Hover/focus feedback |
| `--dl-motion-standard` | 160ms | Panel and menu state |
| `--dl-motion-emphasis` | 220ms | Dialog and workspace transitions |
| `--dl-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Standard |
| `--dl-ease-enter` | `cubic-bezier(0, 0, 0.2, 1)` | Enter |
| `--dl-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Exit |

No essential information may depend on motion. For `prefers-reduced-motion: reduce`, set transition/animation duration to near-zero and disable non-essential transforms, loops and parallax. Avoid flashing or repeated pulse animations.

## 8. Icon and illustration system

- Reference grid: 24×24 px; 2 px stroke; round caps/joins.
- Common sizes: 16 px inline, 20 px compact controls, 24 px standard, 32 px feature icon.
- Circuit/electrical symbols must preserve conventional semantics and orientation.
- Use original, purpose-built line icons for component categories and lab tools. Any third-party icon package must be reviewed for license, attribution and compatibility before implementation.
- Use one icon family consistently; do not mix filled, outlined and duotone styles in the same control group.
- Provide text labels for unfamiliar technical icons. Tooltips supplement, not replace, accessible names.
- Supporting graphics use original SVG traces, grid patterns, component silhouettes and restrained isometric drawings; no unlicensed stock imagery.

## 9. RTL and bidirectional behavior

- Locale shell follows locale direction. Arabic pages use RTL layout and Arabic font.
- Use CSS logical properties throughout ordinary UI.
- Mirror only directional navigation affordances; do not mirror brand marks, electrical symbols, charts with physical axes, circuit board/canvas, component pinouts, wiring or engineering coordinate systems.
- Circuit board/circuit editor remain in their original coordinate orientation for every locale.
- Code editor and code blocks remain `dir="ltr"` with monospaced font.
- Wrap mixed-direction identifiers, file paths, component names, units and values with bidi isolation (`<bdi>` or equivalent).
- Preserve keyboard order and focus movement in the visual reading order; test with Arabic and mixed Arabic/Latin sample content.

## 10. Core component styling guidance

This is a visual foundation, not a component implementation inventory.

| Component family | Guidance |
|---|---|
| Primary button | Solid semantic primary; clear text label; visible focus; no excessive radius |
| Secondary button | Surface background, visible border, text contrast |
| Destructive action | Semantic danger color plus explicit action wording |
| Text field | Persistent label, clear focus/error state, helper text not color-only |
| Tool panel | Compact spacing, strong hierarchy, restrained dividers |
| Canvas toolbar | Dense, icon + accessible name/tooltip; selected state uses shape and color |
| Status indicator | Icon/shape + text + semantic color |
| Dialog | Clear title, predictable focus management, explicit cancel/confirm |
| Data table | Strong header distinction, aligned numeric columns, responsive overflow handling |
| Code panel | LTR, monospaced, syntax contrast, selectable text |

## 11. Accessibility baseline and validation plan

Target WCAG 2.2 AA. Preliminary palette contrast is documented in BRAND_GUIDELINES.md. Implementation acceptance must include:
- 4.5:1 normal text; 3:1 large text and essential non-text components.
- Keyboard-only operation of menus, dialogs, panels and available editor actions.
- Visible focus with adequate contrast and no focus obscured by sticky UI.
- Screen-reader names for icon buttons and meaningful status announcements.
- 200% text zoom and 320 CSS px reflow without loss of essential tasks.
- Reduced-motion mode.
- Arabic RTL and mixed-script bidi testing.
- Circuit and code editor non-mirroring tests.
- Status comprehension without color.
- Contrast verification on actual component states (default, hover, focus, disabled, selected, error).

No runtime accessibility tests were recorded for the original Phase 02 document scope. The current `rebrand-v1` implementation still requires the accessibility and visual validation listed in the project audit.

## 12. CSS token reference

The following is a proposed token contract for a future implementation. It is not wired into the current application.

```css
:root,
[data-theme="light"] {
  color-scheme: light;
  --dl-color-canvas: #0F140F;
  --dl-color-surface: #171F16;
  --dl-color-surface-muted: #1A2E1A;
  --dl-color-text: #F5F0E6;
  --dl-color-text-muted: #B8B09A;
  --dl-color-border: #394536;
  --dl-color-primary: #1A2E1A;
  --dl-color-primary-hover: #223D22;
  --dl-color-accent: #E8DCC3;
  --dl-color-signal: #C9A227;
  --dl-color-success: #8FAF75;
  --dl-color-warning: #C9A227;
  --dl-color-danger: #C77C64;
  --dl-color-focus: #C9A227;
}
[data-theme="dark"] {
  color-scheme: dark;
  --dl-color-canvas: #0F140F;
  --dl-color-surface: #171F16;
  --dl-color-surface-muted: #1A2E1A;
  --dl-color-text: #F5F0E6;
  --dl-color-text-muted: #B8B09A;
  --dl-color-border: #394536;
  --dl-color-primary: #C9A227;
  --dl-color-primary-hover: #D7B84A;
  --dl-color-accent: #E8DCC3;
  --dl-color-signal: #C9A227;
  --dl-color-success: #8FAF75;
  --dl-color-warning: #D9B85C;
  --dl-color-danger: #C77C64;
  --dl-color-focus: #C9A227;
}
:root {
  --dl-space-1: 4px;
  --dl-space-2: 8px;
  --dl-space-3: 12px;
  --dl-space-4: 16px;
  --dl-space-5: 20px;
  --dl-space-6: 24px;
  --dl-space-8: 32px;
  --dl-radius-xs: 3px;
  --dl-radius-sm: 6px;
  --dl-radius-md: 10px;
  --dl-radius-lg: 14px;
  --dl-motion-fast: 100ms;
  --dl-motion-standard: 160ms;
  --dl-motion-emphasis: 220ms;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 13. Handoff and acceptance

| ID | Requirement | Acceptance evidence |
|---|---|---|
| DS-001 | Consistent light/dark semantic tokens | Token names and HEX values documented for both themes |
| DS-002 | Arabic and Latin typography rules | Font families, scale and fallback documented |
| DS-003 | RTL and LTR technical surfaces | Circuit canvas and code editor explicitly remain unmirrored |
| DS-004 | Spacing, border, radius, shadow and motion tokens | Complete token tables and CSS reference |
| DS-005 | Accessible palette baseline | Contrast ratios and caveats documented |
| DS-006 | Original logo family | Editable SVG source assets included |
| DS-007 | Rights and legal caution | Font/icon licensing notes and trademark/domain clearance checklist |
| DS-008 | Scope integrity | No src, package, HTML, PWA, workflow, Vercel or deployment changes |

**Historical Phase 02 boundary (2026-12-14):** identity documentation and original SVG source assets only. This is not an approval of the current application design or a statement that later implementation work has not occurred. Owner approval and current-branch validation remain pending.
