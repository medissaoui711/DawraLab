# DawraLab Rebrand V1 — Remaining Work Audit

**Status:** In progress; not approved for merge or release  
**Branch:** `rebrand-v1`  
**Branch head before this audit update:** `5d618cc1cd3aa1f2382cd05f92396a92baffa56e`  
**Main branch:** unchanged by this work

## French localization progress

This continuation substantially expanded the French locale across the four principal files:

- `src/i18n/fr.ts` — component labels and descriptions, board and inspector UI, example-gallery copy, presets and scenarios, lab guidance, radio-module states and feedback.
- `src/i18n/learn/fr.ts` — electricity fundamentals, Ohm’s law, resistor colour code, component explanations, sensors, displays, logic, industrial controllers, communications and embedded hardware.
- `src/i18n/telecom/fr.ts` — call-flow descriptions, radio concepts, wave physics, modulation, mobile generations, telecom vocabulary, standards and fixed-line telephone guide.
- `src/i18n/toolbox/fr.ts` — tool names, use instructions, workshop procedures, soldering, measurement, power supplies, ESD protection, storage, electronics assembly and safety content.

### Structural comparison performed

The English and French locale files were fetched from the same branch and compared by string-literal counts:

| Locale pair | English strings | French strings |
|---|---:|---:|
| `src/i18n/en.ts` / `src/i18n/fr.ts` | 1,307 | 1,307 |
| `src/i18n/learn/en.ts` / `src/i18n/learn/fr.ts` | 263 | 263 |
| `src/i18n/telecom/en.ts` / `src/i18n/telecom/fr.ts` | 458 | 458 |
| `src/i18n/toolbox/en.ts` / `src/i18n/toolbox/fr.ts` | 456 | 456 |
| `src/i18n/hydraulics/en.ts` / `src/i18n/hydraulics/fr.ts` | 208 | 208 |
| `src/i18n/pipeline/en.ts` / `src/i18n/pipeline/fr.ts` | 160 | 160 |
| `src/i18n/power/en.ts` / `src/i18n/power/fr.ts` | 141 | 141 |
| `src/i18n/ai/en.ts` / `src/i18n/ai/fr.ts` | 62 | 62 |

All eight English/French locale pairs have matching string-literal counts. Remaining identical values are shared technical vocabulary, product names, units, GitHub event/YAML identifiers or shell commands. The French pipeline UI labels for workflow and runner were translated in this continuation. Matching counts do **not** prove key-by-key equivalence, valid runtime behavior, or native-language quality; in-app review is still required.

## Other rebrand changes already committed

- `index.html` — removed the legacy local-storage migration key, corrected the bootstrap script and metadata; this continuation also repaired the malformed script terminator and selected the PNG Apple touch icon.
- `src/editor/HelpDialog.tsx` — replaced the old repository link and removed the old live-site link.
- `src/ai/ask.ts` — maps only Arabic, English and French to supported locale dictionaries.
- `src/ai/plan.ts` — removed the Persian language entry and updated the AI board's product description.
- `src/ai/ollama.ts` — removed the obsolete Persian-language capability claim.
- `src/i18n/ai/types.ts` — updated the remaining old product-name comment.
- `src/editor/AiChat.tsx` — removed the Persian-specific comment while preserving automatic text direction.
- `src/toolbox/Toolbox.tsx` — clarified Arabic numeral keyboard handling.
- `src/pipeline/Board.tsx` — removed the Persian-specific comment while preserving RTL text handling.
- `src/i18n/power/en.ts` and `src/i18n/power/fr.ts` — corrected the regional mains-frequency wording.
- `README.ar.md` — corrected the repository issue URL, stale logo description, misleading live-demo badge and invalid table markup.


## Additional incomplete-file corrections in this continuation

- `index.html` — repaired a malformed inline-script closing sequence (`</script>ipt>`) that could invalidate the document, and changed the Apple touch icon to the existing 180×180 PNG asset with an explicit MIME type and size. A source-level check confirms balanced script tags and absence of the malformed suffix.
- `README.ar.md` — corrected the logo alternative text to describe the circuit-node-wave mark, removed a misleading “Live demo” badge that linked only to the repository, corrected the GitHub Issues URL, aligned the opening product description with the broader circuits-and-robotics positioning, and fixed a nested table-cell markup error. Source-level checks confirm matching opening/closing `td` and `tr` counts.
- `src/i18n/pipeline/fr.ts` — translated the remaining user-facing “Workflow” and “Runner” labels and explanatory copy into French.
- `README.fr.md`, `src/components/AboutDialog.tsx`, `src/i18n/index.ts`, `src/i18n/hydraulics/fr.ts`, `src/i18n/power/fr.ts` and `src/i18n/ai/fr.ts` were inspected. No further obvious incomplete French copy was identified in this pass.
- GitHub code-search requests for `circuitlab.app`, `sbc.om`, `CircuitLab`, `Persian` and `fa-IR` returned zero matches, but GitHub marked those search results incomplete; this is not treated as a definitive repository-wide clean scan.

## Remaining release blockers

### 1. Final French review and runtime validation

The four main locale files have received extensive translation work, but no application render, locale-switching test, native-speaker review or full key-by-key structural diff has been performed. Review the French copy in context, including dynamic template strings and UI overflow, before marking localization complete.

### 2. PWA icon compatibility

The HTML points to `/apple-touch-icon.svg`, while `public/apple-touch-icon.png` remains in the repository. iOS home-screen icon behavior has not been tested. Confirm the supported icon format and verify the final asset before changing or removing the existing PNG.

### 3. Repository-wide legacy-reference verification

Targeted scans corrected the identified old links and locale remnants. A complete automated repository-wide scan of every tracked text and binary asset has not been executed; do not claim zero legacy references across the entire repository.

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
- The rebrand remains unapproved until the remaining reviews and required build/test checks are completed.

## Completion decision

**Rebrand V1 remains incomplete and is not release-ready.** The translation coverage has been substantially expanded and locale string counts match their English counterparts, but those counts are not a substitute for key-level validation, runtime testing, visual review and final asset verification. This audit records verified work and outstanding evidence; it is not a release approval.
