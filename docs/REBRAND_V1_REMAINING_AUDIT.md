# DawraLab Rebrand V1 — Remaining Work Audit

**Status:** In progress; not approved for merge or release  
**Branch:** `rebrand-v1`  
**Latest verified branch head:** pending final verification after this continuation  
**Main branch:** unchanged by this work

## Changes completed in this continuation

The following existing files were updated on `rebrand-v1`:

- `index.html` — removed the legacy local-storage migration key, corrected the bootstrap script, updated the Apple touch icon reference and social preview image.
- `src/editor/HelpDialog.tsx` — replaced the old repository link and removed the old live-site link.
- `src/ai/ask.ts` — maps only Arabic, English and French to supported locale dictionaries.
- `src/ai/plan.ts` — removed the Persian language entry and updated the AI board's product description.
- `src/ai/ollama.ts` — removed the obsolete Persian-language capability claim.
- `src/i18n/ai/types.ts` — updated the remaining old product-name comment.
- `src/editor/AiChat.tsx` — removed the Persian-specific comment while preserving automatic text direction.
- `src/toolbox/Toolbox.tsx` — clarified Arabic numeral keyboard handling.
- `src/pipeline/Board.tsx` — removed the Persian-specific comment while preserving RTL text handling.
- `src/i18n/power/en.ts` and `src/i18n/power/fr.ts` — corrected the regional mains-frequency wording.

## French localization work completed in this continuation

The following French locale files received substantial translation updates on `rebrand-v1`:

- `src/i18n/fr.ts` — translated core component descriptions, example-gallery categories and controls, and multiple example titles/descriptions.
- `src/i18n/learn/fr.ts` — translated the electricity fundamentals, Ohm’s law, resistor colour-code guide, and a first group of component-learning entries.
- `src/i18n/telecom/fr.ts` — translated many primary navigation labels, call-flow controls, modulation controls, map labels, wave/physics labels and guide headings.
- `src/i18n/toolbox/fr.ts` — translated the toolbox introduction, safety rules, category labels, search and quiz UI, starter-kit copy, and several measurement/prototyping tool descriptions.

**Important:** these are partial translation passes, not complete French localization. Additional English text remains in all four files, particularly long-form component lessons, telecom explanations, and the remaining toolbox tool entries. The locale files must not be considered complete or release-ready until a full key-by-key and human-language review is performed.

## Additional French localization pass

Further commits expanded the translation coverage:

- `src/i18n/fr.ts`: 85 additional translations for display components, logic chips, industrial/communication modules, and circuit feedback.
- `src/i18n/telecom/fr.ts`: 108 additional translations across telecom components, call-flow labels, radio coverage indicators, wave physics, modulation concepts, and mobile-generation explanations.
- `src/i18n/toolbox/fr.ts`: 96 additional translations covering hand tools, soldering, power supplies, ESD protection, measurement tools, wiring accessories, and prototyping boards.

The French locale is still not complete. A scan found additional English lesson copy in `src/i18n/learn/fr.ts`, and untranslated tool entries and UI strings remain in `src/i18n/toolbox/fr.ts`. Additional English strings remain in `src/i18n/fr.ts` and `src/i18n/telecom/fr.ts` as well. Do not mark French localization complete until the remaining string values are translated and the locale is checked against the English key structure and rendered in the application.

## Remaining release blockers

### 1. French translation parity

A source review found untranslated English copy in the French locale files. The following files require a complete translation and parity review before the three-language requirement can be considered satisfied:

- `src/i18n/fr.ts`
- `src/i18n/learn/fr.ts`
- `src/i18n/telecom/fr.ts`
- `src/i18n/toolbox/fr.ts`

The French files for AI, Pipeline, Hydraulics and Power were inspected, but a full native-language review has not been completed. Do not mark French parity as accepted yet.

### 2. PWA icon compatibility

The HTML now points to `/apple-touch-icon.svg`, while the old `public/apple-touch-icon.png` file remains in the repository. iOS home-screen icon behavior has not been tested. Confirm the supported icon format and replace or remove the stale PNG only after verifying the final asset.

### 3. Repository-wide legacy-reference verification

Targeted scans of the app shell, help dialog, AI flow, editor, Pipeline board, toolbox, primary lab components, READMEs and current branding documents found and corrected the identified old links and locale remnants. A complete automated repository-wide scan of every tracked text and binary asset has not been executed; do not claim zero legacy references across the entire repository yet.

## Verification not performed

- `npm install`: not run.
- `npm test`: not run.
- `npm run lint`: not run.
- `npm run build`: not run.
- Visual RTL/LTR and responsive review: not run.
- PWA installation and offline behavior: not run.
- GitHub Actions: no workflow run was triggered or observed for this continuation.
- Deployment: not performed.

## Branch and release controls

- All changes in this continuation were committed to `rebrand-v1`.
- No pull request was created.
- No merge to `main` was performed.
- No deployment workflow was run.
- The rebrand must remain unapproved until French translation parity, icon compatibility and the required build/test checks are verified.

## Completion decision

**Rebrand V1 remains incomplete.** The legacy references found during this continuation have been corrected, but French translation parity and runtime verification remain open. This audit is a record of verified work and outstanding evidence, not a release approval.
