# DawraLab Rebrand V1 — Remaining Work Audit

**Status:** In progress; not approved for merge or release  
**Branch:** `rebrand-v1`  
**Latest repository change before this audit update:** `723d31cd8b140f24ffcd5eb20d17cd0b68eec243`  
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
- `README.fr.md`, `src/components/AboutDialog.tsx`, `src/i18n/index.ts`, `src/i18n/hydraulics/fr.ts`, `src/i18n/power/fr.ts` and `src/i18n/ai/fr.ts` were inspected; no additional obvious incomplete user-facing French copy was identified in those files.
- GitHub code-search requests for `circuitlab.app`, `sbc.om`, `CircuitLab`, `Persian` and `fa-IR` returned zero matches, but GitHub marked those search results incomplete; this is not treated as a definitive repository-wide clean scan.



## Further French localization corrections

A source review after the previous string-count comparison found English copy still present in the French learning and workshop dictionaries. These were actual user-facing omissions, not technical vocabulary:

- `src/i18n/toolbox/fr.ts` — translated the remaining dynamic counters, search/quiz feedback, starter-kit labels and instructional steps across hand tools, soldering accessories, protective equipment, ESD, continuity and current measurement, USB metering, temperature measurement, logic probes and signal analysis. The exact-string replacement pass updated 90 occurrences.
- `src/i18n/learn/fr.ts` — translated the remaining learning explanations for line/pressure/pulse sensors, switches, joysticks, battery sources, meters, displays, circuit components, logic gates, microcontrollers, industrial controllers and communications modules. Dynamic resistor colour-code output was also localized. The exact-string replacement passes updated 212 occurrences.
- `src/i18n/telecom/fr.ts` — translated the remaining call setup narration, signal-quality and amplifier diagnostics, modulation metrics, reference labels and download-time example (11 occurrences).
- `src/i18n/fr.ts` — translated the remaining logic-output status labels and ready-made-project count description (9 occurrences).

A follow-up English-phrase scan of these four French dictionaries no longer found untranslated instructional paragraphs. Remaining matches are French prose containing common scan keywords, technical identifiers/abbreviations, or source comments. This is a heuristic source scan, not a linguistic certification.

The English/French file pairs were fetched again after these changes. A delimiter-based lexical comparison reported equal quoted/template-literal counts for all eight pairs; because this is not a TypeScript AST/key comparison, it is evidence of preserved lexical shape only, not proof of key-level parity or runtime validity.


## Brand references, metadata and asset review (2026-12-15)

### Verified changes in this review

- `vite.config.ts` — renamed the build-plugin identifier from `circuit-lab-service-worker` to `dawralab-service-worker`; this is an internal build identifier and does not alter service-worker behavior.
- `src/pwa/sw.js` — the old `circuit-lab-` cache prefix remains only in the activation cleanup branch so an upgrade can remove caches created by the previous product. This is an intentional migration marker, not a current product name; do not remove it without considering existing installations.
- `public/icons/dawralab-maskable.svg` — changed the maskable icon background to an opaque full-square fill. Previously it reused a rounded-corner background identical to the ordinary icon, leaving transparent corner areas unsuitable for a robust maskable asset.
- `index.html` — aligned the initial title, description, Open Graph title/description and Twitter description with the default Arabic locale. Removed `og:url` because the GitHub repository URL is not a verified canonical URL for a deployed application.
- `public/manifest.webmanifest` — localized the manifest description to Arabic, consistent with its `lang: ar` and `dir: rtl` declarations.
- `README.md`, `README.ar.md`, `README.fr.md` — corrected the distinction between the source repository and a hosted application. The documents no longer present the GitHub repository URL as a live demo or assert that PWA installation/offline use has been verified.
- `branding/BRAND_GUIDELINES.md` and `branding/DESIGN_SYSTEM.md` — updated stale branch metadata and clarified that their Phase 02 statements are historical document-scope notes, not a description of all current `rebrand-v1` changes.
- `branding/BRAND_GUIDELINES.md` — aligned the typography description with the implementation: Geist Variable is bundled for Latin text; Arabic CSS requests Noto Sans Arabic with Tahoma/sans-serif fallback, but no Noto Sans Arabic font package or binary is declared in `package.json`.

### Current repository evidence

- The recursive branch tree contains `README.md`, `README.ar.md` and `README.fr.md`; `README.fa.md` is absent (a direct fetch returned 404).
- The `src/i18n` tree contains Arabic, English and French dictionaries only. `src/i18n/index.ts` declares exactly `ar | en | fr` and falls back to Arabic for unsupported values in older saved settings.
- `package.json` and `package-lock.json` both identify the package as `dawralab` at version `1.4.1`.
- DawraLab SVG assets exist for the favicon, logo, app icon, maskable icon and social preview. The standard and maskable PWA icon files previously had identical content; the maskable file now has a full-bleed opaque background.
- `public/CNAME` exists but is empty. No custom production domain can be derived from it.
- `.github/workflows/deploy.yml` is explicitly labelled as a legacy GitHub Pages workflow and is configured for manual `workflow_dispatch` only. It is not an approved production deployment path and was not run.
- `index.html` no longer declares the repository URL as `og:url`. The social preview image is still an SVG served from the `rebrand-v1` raw GitHub path; no PNG/JPEG social-card export is present in `public/`.

### Remaining brand, metadata and release gaps

1. **Production URL / canonical identity:** no approved hosted URL or custom domain is recorded; `public/CNAME` is empty and the existing Pages workflow is legacy/manual-only. Do not invent a canonical URL or enable deployment until the owner selects and authorizes the production target.
2. **Social preview compatibility:** only `public/og-image.svg` is available. Export and verify a 1200×630 PNG or JPEG for broad social-card crawler compatibility, then update Open Graph and Twitter image references. No preview crawler test has been run.
3. **Arabic font delivery:** Noto Sans Arabic is named in CSS but is not bundled as a dependency or local font asset. Rendering can therefore fall back to Tahoma or a generic system font. Decide whether to add and license a self-hosted Arabic font, then visually verify Arabic and mixed-script layouts.
4. **Icon verification:** the maskable SVG now has an opaque square background, but no browser install preview or device-level icon test has been run. The existing `apple-touch-icon.png` path is referenced by HTML and the service worker; its rendered appearance has not been independently inspected in this review.
5. **Brand approval / legal clearance:** brand and design documents remain drafts. No signed owner approval, trademark clearance, domain ownership check or social-handle clearance is evidenced in the repository.
6. **Full legacy scan:** this pass verified the locale tree and reviewed the principal metadata, README, branding, PWA and build-config files. It is not a byte-for-byte scan of every tracked file and binary asset. The legacy cache key `circuit-lab-` is intentionally retained for upgrade cleanup; verify any other matches before removal.


## Remaining release blockers

### 1. Final French review and runtime validation

The four main locale files have received extensive translation work, but no application render, locale-switching test, native-speaker review or full key-by-key structural diff has been performed. Review the French copy in context, including dynamic template strings and UI overflow, before marking localization complete.

### 2. PWA installation and icon verification

`index.html` now references the existing `/apple-touch-icon.png` asset with `image/png` and a 180×180 declaration. The web manifest references the DawraLab SVG icon and maskable icon, both present in the repository. Actual installation, icon rendering across browsers, and offline behavior have not been tested.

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

## Follow-up verification — 2026-12-15

A follow-up check was performed against the live `rebrand-v1` tree after the previous audit entry.

### Repository and branch state

- Branch inspected before this follow-up: `ea3c105b21f5d05100f5ed3da6f2533a9cbf59f3`.
- `main` remained at `aabf81e23acb2761eae22176a1fb06fdeabb88a1`.
- The recursive Git tree returned 349 tracked blobs and was not truncated.
- The `src/i18n/index.ts` declaration still exposes only `ar | en | fr`; the language menu and fallback remain aligned with that supported set.
- `package.json` identifies the package as `dawralab`; the inspected lockfile/package state remains version `1.4.1`.
- `README.md`, `README.ar.md` and `README.fr.md` are present. No Persian README is present in the current tree.

### Metadata and asset spot checks

- `index.html` declares Arabic/RTL as the initial document state, uses the DawraLab title and application name, and limits the bootstrap language values to Arabic, English and French.
- The manifest declares `name` and `short_name` as DawraLab, with Arabic language/direction and the current DawraLab SVG icon paths.
- The Apple touch icon referenced by `index.html` and the service worker exists. Its PNG header reports 180×180 pixels. This confirms file signature and dimensions only; it does not confirm visual quality or device rendering.
- The social preview source is an SVG with a 1200×630 viewBox. The current HTML points to the raw GitHub URL for the `rebrand-v1` asset. No approved production origin is recorded, so no canonical URL or production absolute image URL was invented.
- The standard icon and logo use the DawraLab circuit/node/wave mark. The maskable SVG uses an opaque square background.
- The service worker retains `circuit-lab-` solely in its cache cleanup branch to remove caches from previous installations. This compatibility marker is intentional and must not be deleted as a cosmetic brand replacement.

### Additional verified correction

- `.github/workflows/deploy.yml` contained a duplicated word in its legacy-workflow comment and an outdated first-release description referring to a circuit simulator “for kids”. Both were corrected: the comment is now grammatical, and the release-note fallback describes DawraLab as an interactive circuit and robotics laboratory in Arabic, English and French. The workflow remains manual-dispatch-only; it was not run.

### Search limitation and unresolved items

- GitHub code-search requests for `CircuitLab`, `circuitlab.app`, `sbc.om`, `Persian`, `fa-IR` and `circuit-lab-` returned zero indexed matches, but each response marked the index as incomplete. These results are not proof of a repository-wide clean scan.
- This follow-up inspected the complete tracked path list and the principal metadata, PWA, About, logo, language-routing, README and workflow files. It did not download and inspect every text blob or decode every binary asset. Do not claim a full content-level scan of all 349 blobs.
- The raw GitHub social image URL is branch-specific; replacing it requires an approved production origin and a compatible published asset.
- Only SVG PWA icons are declared in the manifest. Browser/device installation previews have not been performed; adding raster fallbacks should be decided alongside real browser compatibility checks.
- Arabic font delivery remains unresolved: the CSS requests Noto Sans Arabic, while the inspected package manifest does not bundle that font.
- Brand/legal approval, trademark clearance, production domain selection and social-handle clearance remain owner decisions.

### Release decision

The workflow wording correction is committed separately. No production URL, canonical metadata, deployment target, font package, or binary social-card asset was invented or introduced without the required owner decision and compatible binary-upload path. No tests, lint, build, visual review, PWA install test, PR, merge or deployment were performed in this follow-up. Rebrand V1 remains **not release-ready**.
