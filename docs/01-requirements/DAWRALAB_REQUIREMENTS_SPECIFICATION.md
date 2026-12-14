# DawraLab — Phase 01 Product Requirements Specification

**Status:** Draft for owner review · **Version:** 0.2.0 · **Date:** 2026-12-14  
**Repository baseline:** `main` at `34b448777bdfac2d2d4b4fd1367f50beb151848a`  
**Branch:** `docs/phase-01`

> Requirements and analysis only. This is the authoritative owner-decision amendment 0.2. No application code, workflow, assets, Vercel configuration, or visual identity is changed.

## Owner Decision Amendment 0.2 — Authoritative Overrides

This amendment records the owner's latest decisions and takes precedence over any conflicting wording in the original Phase 01 draft. All existing feature groups remain protected from unapproved removal.

### Approved product and MVP boundaries

- DawraLab is a **free** product. No accounts, cloud sync, server-side project storage, subscriptions, paid plans, or paid services are part of MVP.
- **AI is not part of the product core or MVP.** Do not add new AI engineering features or make AI part of onboarding, navigation, or core journeys.
- Existing Ollama integration, if retained, is **optional, user-controlled, disabled by default**, and outside the core use path. Never ask users to install, start, or activate Ollama. No core function may depend on it.
- Preserve deterministic board-code generation only where it already exists. It is educational output; it does not test, flash, validate on, or execute code on physical hardware.
- **Vercel is the intended hosting platform**, replacing GitHub Pages as the deployment target.
- The legacy GitHub Actions workflow publishing to `github.com/medissaoui711/DawraLab` must be retired before release. Its automatic and manual publishing paths must no longer be relied upon. GAP-001 remains a hard release blocker until the legacy path is disabled/removed and independently verified.
- Project data remains local. **User-initiated export and import are required MVP retention/portability capabilities.** No cloud backup or sync.
- Arabic and RTL remain mandatory first-class requirements. Existing English/French support is preserved unless a later owner decision changes release language policy.

### Delivery status vocabulary

| Status | Meaning |
|---|---|
| **Existing** | Evidenced in the current repository baseline; preserve and regression-test. Phase 01 has not runtime-verified it. |
| **Required for release** | Must be implemented or verified before production approval; not claimed as currently implemented unless separately evidenced. |
| **Deferred** | Outside the MVP core/release path. Existing source may remain protected, but the feature is not required for core use. |

### Authoritative scope and feature classification

| Capability | Status | Release interpretation |
|---|---|---|
| Circuit editor, component catalog, wiring, solver/simulation, instruments and supported 3D models | Existing | Preserve; regression-test core workflows. |
| Examples, lessons, missions, toolbox and quiz/starter utilities | Existing | Preserve; learner journey must work without AI. |
| Power, Hydraulics, Telecom and Pipeline labs | Existing | Preserve all; exact MVP launch prominence remains an owner decision, not permission to delete. Pipeline remains simulation-only. |
| Arabic/RTL, English and French localization infrastructure | Existing | Arabic/RTL parity is Required for release; do not defer Arabic. |
| Browser-local persistence | Existing | Preserve; local save/reload behavior is Required for release. |
| Deterministic board-code generation | Existing | Preserve only where already implemented; educational output only. |
| Ollama board/chat/planning integration | Deferred | Optional experiment only, off by default, no prompt to start, no core dependency. |
| Advanced AI tutor/agent/design/optimization or new AI engineering features | Deferred | Not in product core or MVP. |
| User project export | Required for release | Portable, versioned, user-initiated file; local-only. |
| User project import | Required for release | Validate before load; reject malformed/unsupported input safely; do not silently overwrite current work. |
| Learner and practitioner journeys over shared project state | Required for release | Distinct needs and depth; no AI dependency. |
| Vercel hosting target | Required for release | Configure and verify in a separately authorized deployment phase; not configured here. |
| Retirement of old github.com/medissaoui711/DawraLab publishing workflow | Required for release | Disable/remove auto and manual legacy publishing paths, verify no accidental release. Not performed in this phase. |
| Accounts, cloud sync, backend project storage, paid services | Deferred | Explicitly excluded from MVP. |

### Updated functional requirements and acceptance criteria

| ID | Requirement | Status | Acceptance criteria |
|---|---|---|---|
| FR-AI-01 | No AI capability is part of the core product or MVP. | Required for release | Core journeys make no AI calls and work with AI integrations absent. |
| FR-AI-02 | Ollama remains optional, user-controlled and off by default if retained. | Required for release | Fresh user state has it disabled; no install/start/activation prompt; no core dependency. |
| FR-CODE-01 | Keep deterministic code generation only where it already exists. | Existing | Generated output is labeled educational; no claim of physical testing, flashing or execution. |
| FR-PORT-01 | Export a project to a portable, versioned file. | Required for release | Export round-trip preserves supported project state without accounts or network. |
| FR-PORT-02 | Import a project file locally with validation and safe confirmation. | Required for release | Valid file imports; malformed/unsupported/oversized file is rejected; current work is not silently lost. |
| FR-DEPLOY-01 | Use Vercel as the intended hosting platform. | Required for release | Deployment configuration and preview/production behavior are reviewed and verified in a separately authorized phase. |
| FR-DEPLOY-02 | Retire the old automatic/manual github.com/medissaoui711/DawraLab publishing workflow. | Required for release | No active push-to-main or manual path can publish the old site or create an unintended legacy release. |
| FR-LOCAL-01 | Keep project persistence local; no accounts or cloud sync. | Required for release | Save/reload works locally; no server-side project storage or sync dependency. |

### Updated non-functional and release acceptance criteria

- **NFR-AI:** The application remains fully useful when Ollama and all AI services are absent. Optional Ollama is off by default and never requested during onboarding.
- **NFR-PORT:** Export/import uses a versioned format, validates untrusted files, handles unsupported versions safely, and never silently destroys the currently open project.
- **NFR-PRIV:** Project content stays in browser-local storage and user-controlled exported files; no account or cloud-sync service is introduced.
- **NFR-HOST:** Vercel is the target hosting platform. Do not treat GitHub Pages or `github.com/medissaoui711/DawraLab` as the future production target.
- **NFR-REL:** No release until GAP-001 is closed, legacy auto/manual publication is disabled/removed and verified, and Vercel configuration is separately reviewed and approved.

### Updated requirements traceability rows

| Requirement | Business link | Candidate area | Journey / use case | Planned verification | Release evidence |
|---|---|---|---|---|---|
| FR-AI-01 / FR-AI-02 | BUS-005, BUS-006, BUS-014 | Core app and optional Ollama boundary | Core journeys; JNY-006 / UC-008 | TST-NO-AI-CORE | Core workflows work with AI absent; Ollama disabled by default and never prompted. |
| FR-CODE-01 | BUS-007, BUS-013 | Existing deterministic code generator | JNY-003 / UC-003 | TST-CODE-EDU | Educational-only disclosure; no hardware execution/testing claim. |
| FR-PORT-01 / FR-PORT-02 | BUS-010 | Local project store and export/import modules | JNY-008 / UC-011 | TST-PORT-ROUNDTRIP | Versioned export/import round-trip and safe invalid-file handling. |
| FR-LOCAL-01 | BUS-010, BUS-014 | Existing browser-local stores | JNY-001, JNY-003 / UC-009 | TST-LOCAL-ONLY | Local save/reload; no account/cloud dependency. |
| FR-DEPLOY-01 | BUS-011 | Future Vercel project/build configuration | Release runbook | TST-VERCEL-REL | Vercel preview/production settings reviewed and deployment verified only after authorization. |
| FR-DEPLOY-02 | BUS-011 | Legacy GitHub Actions workflow, Pages/CNAME/domain references | Release runbook | TST-LEGACY-PUBLISH-BLOCK | No automatic/manual legacy publishing path; GAP-001 closed. |

### Updated risk and release gate

- **RSK-001 / GAP-001 — P0:** Legacy workflow may auto-publish on `main` or publish manually to `github.com/medissaoui711/DawraLab`. Mitigation: do not run it; separately disable/remove both triggers and legacy publication/release behavior; verify before any production release.
- **RSK-006 — P1:** Local-only storage can be lost with browser data. Mitigation: make export/import a release requirement and communicate local-only retention clearly.
- **RSK-007 — P2:** Optional Ollama may confuse users or create local-network/privacy exposure. Mitigation: disabled by default, never prompted, outside core UX, with explicit user action only.
- **RSK-017 — P0:** Vercel target is not yet configured or verified. Mitigation: deployment configuration and verification belong to a separately authorized phase; no deployment in Phase 01.

Phase 01 release acceptance must include: local save/reload; export/import round-trip; core flows with no AI; optional Ollama off by default and not prompted; Arabic/RTL critical-flow parity; simulation/code-generation limitations disclosed; Vercel target documented; legacy github.com/medissaoui711/DawraLab workflow disabled/removed and verified before release. No workflow execution or Vercel deployment is permitted in this phase.

### Owner decisions still open

1. Confirm whether all four engineering labs are included in first-release navigation/prominence. All remain protected from removal.
2. Choose audience entry model: explicit Learner/Practitioner selection or adaptive default with persistent switching.
3. Confirm whether English and French require simultaneous parity at first release alongside mandatory Arabic/RTL.
4. Confirm whether educators are a first-class target persona or a learner-track use case.
5. Confirm launch region, privacy/legal owner and support channel before production readiness.

**Settled by the owner:** free product; no accounts/cloud sync/paid services; AI excluded from core/MVP; Ollama optional and off by default; deterministic educational code generation only where already present; local storage plus export/import; Vercel target; no workflow execution or Vercel deployment now.

**Implementation boundary:** This amendment is documentation-only on `docs/phase-01`. It does not modify app code, identity, workflow files or Vercel configuration. It does not disable the legacy workflow yet; that operational change is explicitly deferred to a separately authorized task. GAP-001 remains a hard release blocker.

## 1. Project Overview

DawraLab is a browser-based interactive engineering learning and simulation environment evolving from the existing DawraLab codebase. It combines a circuit workspace, component models, simulation and measurement tools, learning resources, and multiple engineering laboratories.

The approved product direction is to preserve and evolve the existing product under the DawraLab identity for two distinct audience tracks:
- **Learners:** students, beginners, and self-directed learners who need guided entry, progressive concepts, plain-language explanations, examples, and recoverable experimentation.
- **Practitioners:** engineering students at advanced levels, engineers, technicians, and professionals who need efficient access to technical controls, model detail, measurements, and code views.

These tracks share the same domain foundation and project state; they are not separate incompatible products.

### Problem and opportunity
The existing repository already has broad engineering/learning functionality, while its current public narrative is child-focused. The product needs a coherent scope and audience-specific experience without losing the current capabilities. The opportunity is one environment that supports learning from first concepts through deeper technical exploration.

### Outcomes
- OUT-01 Preserve current functionality unless a change is explicitly approved.
- OUT-02 Make Arabic and RTL first-class and testable.
- OUT-03 Provide guided learner workflows.
- OUT-04 Provide efficient practitioner workflows and technical depth.
- OUT-05 Distinguish simulated behavior from physical execution.
- OUT-06 Keep advanced AI out of MVP-critical workflows.
- OUT-07 Prevent accidental publication to legacy DawraLab infrastructure.

### Existing baseline inventory
Repository tree, README and developer notes identify:
1. Circuit editor: workspace, parts sidebar, component placement, wires, inspector, controls.
2. Circuit catalog, electrical types, solver and device behavior.
3. Shared 3D scene and component models.
4. Example projects/gallery and missions.
5. Lessons and contextual learning panels.
6. Meters, oscilloscope and numeric/LCD/OLED/TFT/LED display models.
7. Supported board models and deterministic code generation.
8. Ollama AI board/chat/planning integration.
9. Power Lab.
10. Hydraulics Lab.
11. Telecom Lab.
12. Pipeline Lab parser and educational simulator.
13. Toolbox, tool references, quiz and starter kit.
14. English, Arabic and French dictionaries; Arabic/French RTL support.
15. Zustand/browser-local state persistence.
16. PWA manifest, service worker, install/offline behavior.
17. Mobile editor controls, shortcuts, media and sound helpers.
18. Shared UI primitives and animated components.

The README advertises 111 parts, 213 example projects, 69 workshop tools and 15 missions. These are published counts, not independently verified catalog totals in Phase 01. Do not turn them into contractual acceptance values until automated counts are reconciled.

## 2. Scope Statement

### In-scope MVP proposal
- Circuit workspace, component catalog, placement/configuration, wiring, simulation, inspection, undo/redo where implemented.
- 3D component representations and supported instruments/displays.
- Example projects, lessons, missions, toolbox and existing educational utilities.
- Deterministic code generation for supported boards, with explicit statement that code is not flashed to physical hardware.
- Existing Power, Hydraulics, Telecom and Pipeline laboratories, subject to owner confirmation that each belongs in the first public MVP.
- Arabic, English and French language infrastructure retained; Arabic and RTL must have complete critical-flow parity.
- Responsive browser experience and current PWA/local persistence behavior where supported.
- Separate learner and practitioner journeys over shared project state.
- Explicit disclosure of model assumptions and simulation limitations.

### Out of scope unless separately approved
- Cloud accounts, team workspaces, sharing, remote sync, centralized database or backend.
- Paid plans, billing, subscriptions, marketplace or monetization.
- Native mobile applications.
- Real hardware flashing, physical I/O or remote device control.
- Executing imported GitHub Actions workflows or deploying pipelines.
- Advanced AI tutor, autonomous AI agent, AI-generated engineering design/optimization, or remote LLM dependency.
- Making Ollama a required or guaranteed MVP feature.
- Removing or materially reducing any current feature group.
- Visual rebranding, logo, palette, typography, design tokens, marketing art, or screen redesign; these require approved product scope first.
- External images or artwork whose rights are unclear.

### Preservation/change control
All 18 inventory groups in this document are protected by default. A proposed removal or material behavior change must identify affected requirements and users, explain rationale and migration/compatibility effects, provide alternatives and rollback considerations, and receive explicit owner approval before implementation.

### Phase 01 exclusions
No application source code, package files, workflows, assets, branding, UI design, backend architecture, database schema, or deployment settings are modified. No build, test, release or deploy is performed as part of this phase.

### Release safety
**GAP-001 is a hard release blocker.** Do not run the deployment workflow. Do not push deployment-triggering changes to `main`. All Phase 01 documentation remains on `docs/phase-01`. Before any future release work, legacy domain/CNAME, Pages configuration, workflow triggers and release-creation behavior must be isolated, corrected, verified and separately approved.

## 3. Business Requirements

| ID | Requirement | Priority | Acceptance evidence |
|---|---|---|---|
| BUS-001 | Preserve current functional value while evolving the product as DawraLab. | Must | Approved inventory mapped to FRs; no unapproved removal. |
| BUS-002 | Support learner and practitioner audience tracks distinctly. | Must | Validated journeys and separate needs/use cases. |
| BUS-003 | Arabic and RTL are baseline product requirements. | Must | Arabic critical journey suite passes RTL/content checks. |
| BUS-004 | Retain English and French unless language policy is changed by approval. | Must | Locale smoke and translation completeness checks. |
| BUS-005 | Core MVP workflows work without AI services. | Must | Core tests pass with Ollama unavailable and no AI credentials. |
| BUS-006 | Ollama is experimental until security, privacy, reliability and value are evaluated. | Must | Experimental disclosure and graceful failure; not release-critical. |
| BUS-007 | Distinguish educational simulation from physical hardware or external execution. | Must | Simulation limits visible in relevant labs and use cases. |
| BUS-008 | Provide guided learning without hiding advanced capabilities. | Should | Beginner completes a first guided task. |
| BUS-009 | Provide direct technical workflows for practitioners. | Should | Practitioner reaches measurements/code without forced tutorial. |
| BUS-010 | Preserve local persistence and supported PWA/offline behavior. | Must | Persistence/offline regression scenarios verified later. |
| BUS-011 | Prevent accidental release to legacy identity/domain. | Must | GAP-001 closed and release gate approved before publication. |
| BUS-012 | Do not use external visual assets with unclear rights. | Must | Asset provenance/license register exists. |
| BUS-013 | Explain engineering model assumptions and limitations. | Must | Limitations documented for every public model family. |
| BUS-014 | Keep advanced AI and unapproved cloud services out of MVP critical path. | Must | MVP journeys work without AI, account or cloud sync. |

### Business rules
- BR-001 Existing capabilities are preserved by default; removal requires explicit approval.
- BR-002 Arabic is a launch-quality language, not deferred localization.
- BR-003 RTL covers interaction and layout, not text alignment alone.
- BR-004 Learner and practitioner tracks may share models/data but need different guidance and depth.
- BR-005 No MVP-critical flow depends on Ollama being installed, running or reachable.
- BR-006 Experimental AI must not silently mutate a circuit; any future application requires explicit user confirmation and validation.
- BR-007 Pipeline Lab is an educational parser/simulator, not a GitHub Actions runner.
- BR-008 Simulation output is not proof of physical behavior or certification.
- BR-009 No production release until GAP-001 is resolved and separately authorized.
- BR-010 Visual assets require traceable provenance and usage rights.

## 4. Functional Requirements

### 4.1 Protected feature inventory and candidate modules

| Inventory ID | Existing feature group | Evidence in repository | Disposition |
|---|---|---|---|
| INV-001 | Editor/workspace, parts sidebar, inspector, wires, controls | `src/editor/`, `src/App.tsx` | Preserve |
| INV-002 | Component catalog, solver, device models | `src/circuit/` | Preserve |
| INV-003 | 3D parts and shared scene | `src/three/`, `src/displays/` | Preserve |
| INV-004 | Example projects and missions | `src/circuit/presets.ts`, `missions.ts`, editor gallery | Preserve |
| INV-005 | Lessons/contextual learning | `src/editor/LearnPanel.tsx`, `src/i18n/learn/` | Preserve |
| INV-006 | Meters, oscilloscope and displays | `src/displays/`, `src/three/models/` | Preserve |
| INV-007 | Deterministic code generation | `src/circuit/code.ts`, `src/ai/code.ts` | Preserve; distinct from advanced AI |
| INV-008 | Ollama AI board/chat/planning | `src/ai/`, AI editor components | Experimental; not MVP critical |
| INV-009 | Power Lab | `src/power/` | Preserve; MVP inclusion pending approval |
| INV-010 | Hydraulics Lab | `src/hydraulics/` | Preserve; MVP inclusion pending approval |
| INV-011 | Telecom Lab | `src/telecom/` | Preserve; MVP inclusion pending approval |
| INV-012 | Pipeline parser/simulator | `src/pipeline/` | Preserve; simulation only |
| INV-013 | Toolbox, tool references, quiz, starter kit | `src/toolbox/` | Preserve |
| INV-014 | English/Arabic/French and RTL | `src/i18n/`, direction components | Preserve; Arabic/RTL baseline |
| INV-015 | Zustand stores/local persistence | `src/store/`, lab stores | Preserve |
| INV-016 | PWA manifest/service worker | `public/manifest.webmanifest`, `src/pwa/sw.js` | Preserve |
| INV-017 | Mobile editor controls/shortcuts | `src/editor/MobileDock.tsx`, `src/hooks/` | Preserve |
| INV-018 | Sound/media helpers and shared UI components | `src/lib/`, `src/components/` | Preserve |

### 4.2 Requirements catalogue

| ID | Functional requirement | Priority | Audience | Acceptance criteria |
|---|---|---:|---|---|
| FR-001 | Provide an interactive workspace to create/edit circuits. | Must | Both | Create a circuit without AI. |
| FR-002 | Discover, select, place, move, configure and remove supported components. | Must | Both | Component lifecycle actions preserve valid state. |
| FR-003 | Connect supported terminals with wires; edit/remove connections. | Must | Both | Valid wiring renders; invalid actions give clear feedback. |
| FR-004 | Calculate supported circuit behavior using the existing solver. | Must | Both | Deterministic fixtures match documented expected results/tolerances. |
| FR-005 | Present simulation state and relevant component measurements. | Must | Both | Values match current simulation result. |
| FR-006 | Render supported components in 3D. | Should | Both | Supported models render; fallback does not block editing. |
| FR-007 | Provide supported measurement instruments and display modules. | Must | Practitioner; guided learner | Instruments show the values they claim to represent. |
| FR-008 | Preserve existing undo/redo and editor state interactions. | Must | Both | Undo/redo restores correct state. |
| FR-009 | Browse and open example projects. | Must | Learner; both | Example loads documented initial state without silently destroying unrelated work. |
| FR-010 | Persist supported project/settings state locally. | Must | Both | Reload restores supported state when storage succeeds. |
| FR-011 | Distinguish invalid/incomplete/disconnected/model-limited states where supported. | Should | Practitioner; explained to learner | Feedback does not overstate physical validity. |
| FR-012 | Provide deterministic code views/generation for supported board targets. | Should | Practitioner; guided learner | Target and limitations shown; no flashing implied. |
| FR-013 | Provide contextual explanations for supported components/concepts. | Must | Learner; optional practitioner depth | Critical explanations available in MVP languages. |
| FR-014 | Provide missions/challenges using simulated conditions. | Should | Learner | Goal and completion rule explicit and reproducible. |
| FR-015 | Browse/search/filter examples using actual catalog metadata. | Should | Both | Results reflect available metadata; no fabricated catalog counts. |
| FR-016 | Provide workshop tool references and applicable safety notes. | Should | Learner; practitioner reference | Guidance is clear and safe. |
| FR-017 | Preserve quiz and starter-kit utilities. | Could | Learner | Existing flows remain reachable and consistent. |
| FR-018 | Preserve access to Power Lab and its supported models. | Must* | Both | Scenarios accessible; modeled behavior disclosed. |
| FR-019 | Preserve access to Hydraulics Lab and its supported models. | Must* | Both | Scenarios accessible; model limits documented. |
| FR-020 | Preserve access to Telecom Lab and its supported models. | Must* | Both | Existing sections remain available as implemented. |
| FR-021 | Preserve Pipeline Lab for workflow parsing/simulation only. | Must* | Practitioner; guided learner | No Actions execution or repository side effect. |
| FR-022 | Provide consistent navigation between workspace and supported labs. | Must | Both | Navigation does not unexpectedly lose supported state. |
| FR-023 | Provide Arabic for all MVP-critical flows. | Must | Both | No critical UI/content is English-only. |
| FR-024 | Provide full RTL behavior for layout, controls, menus, mixed-direction technical text and keyboard/touch interactions. | Must | Both | RTL regression suite passes agreed viewport matrix. |
| FR-025 | Retain English and French options unless approved otherwise. | Must | Both | Locale switching and coverage do not regress. |
| FR-026 | Preserve Arabic/French search normalization where implemented. | Should | Both | Equivalent-character search tests pass. |
| FR-027 | Support declared desktop/tablet/mobile viewport classes. | Must | Both | Core flows have no blocking overflow or inaccessible controls. |
| FR-028 | Preserve supported PWA installation/offline behavior. | Should | Both | Install/offline test matrix passes; limitations disclosed. |
| FR-029 | Provide a guided learner entry with progressive tasks and plain-language explanations. | Must | Learner | Beginner completes first task without AI. |
| FR-030 | Provide practitioner entry with direct technical controls, measurements, model detail and code. | Must | Practitioner | No mandatory beginner tutorial blocks technical tasks. |
| FR-031 | Allow switching learning depth without incompatible duplicate project state. | Should | Both | Same project remains consistent across tracks. |
| FR-032 | Do not require advanced AI, remote AI API or Ollama for MVP-critical flows. | Must | Both | Critical flows pass with Ollama absent/unavailable. |
| FR-033 | If Ollama remains exposed, label experimental and disclose setup/privacy/availability/failure limits. | Must | Both | User sees status and can continue without AI. |
| FR-034 | Prevent experimental AI from silently applying changes to circuits. | Must | Both | Suggestions are inspectable and require explicit confirmation. |
| FR-035 | Label Pipeline Lab as simulation and never execute imported workflows. | Must | Both | No execution side effect. |
| FR-036 | Document material limitations of each engineering model. | Must | Both | Model limitation reference exists for every public model family. |
| FR-037 | Provide actionable error/recovery feedback for browser, storage and optional integration failures. | Must | Both | No false claim of successful save; recovery is non-destructive. |
| FR-038 | Optional AI/visualization failures must not corrupt core project state. | Must | Both | Fault tests preserve recoverable state. |

*Must for preservation; MVP release inclusion of each lab awaits owner confirmation.

### Deferred functional requests
Advanced AI tutor/agent/design generation/optimization, cloud LLMs, accounts, collaboration, cloud sync, billing, hardware flashing/control and real workflow execution are excluded from MVP. No protected feature can be removed by implication.

## 5. Non-Functional Requirements

Numeric targets are proposed thresholds for later measurement, not current performance claims.

| ID | Attribute | Requirement / proposed target | Verification | Priority |
|---|---|---|---|---:|
| NFR-001 | Performance | Core workspace interactive within proposed 4 s on agreed reference device/network; confirm after baseline. | Browser performance profile, median/p75. | Should |
| NFR-002 | Performance | Common editor feedback within proposed 100 ms for representative workload; solver target depends on circuit complexity. | Interaction and solver timing. | Should |
| NFR-003 | Performance | 3D degrades gracefully on limited graphics; respect reduced-motion preference. | Device and reduced-motion matrix. | Must |
| NFR-004 | Reliability | Core editor/simulation usable with Ollama unavailable. | AI-off critical path tests. | Must |
| NFR-005 | Reliability | Optional subsystem failure cannot corrupt core circuit state. | Fault injection/reload tests. | Must |
| NFR-006 | Data integrity | Invalid/unavailable browser storage does not crash app or falsely report persistence. | Quota, malformed data and disabled storage tests. | Must |
| NFR-007 | Availability | Core MVP does not depend on remote AI/account service. | Network/dependency inspection. | Must |
| NFR-008 | Security | Treat workflow YAML, text, circuit metadata and generated content as untrusted input. | Malicious input tests and review. | Must |
| NFR-009 | Security | Never execute imported workflows, generated code or arbitrary user scripts. | Static review and negative execution tests. | Must |
| NFR-010 | Privacy | Inventory browser-persisted data and all optional integration data flows. | Data-flow and network audit. | Must |
| NFR-011 | Privacy | Ollama disclosure explains requests go to configured local service and local network settings affect exposure. | Integration/privacy review. | Must |
| NFR-012 | Localization | Arabic content parity for MVP-critical flows; no critical English-only screens. | Arabic content review. | Must |
| NFR-013 | RTL | RTL includes navigation, dialogs, inputs, formulas, code, numbers, directional icons and focus order. | Automated/manual RTL suite. | Must |
| NFR-014 | Localization | English/French must not regress without approved language policy. | Locale smoke/dictionary checks. | Must |
| NFR-015 | Accessibility | Target WCAG 2.2 AA for core journeys. | Accessibility audit/assistive tech. | Should |
| NFR-016 | Accessibility | Core tasks support keyboard and touch; mobile controls have usable targets. | Keyboard-only/touch testing. | Must |
| NFR-017 | Usability | Learner path explains terminology; practitioner path avoids forced beginner onboarding. | Representative user testing. | Must |
| NFR-018 | Compatibility | Define browser/device support matrix; test current stable Chrome, Edge, Firefox, Safari where supported. | Cross-browser/graphics tests. | Should |
| NFR-019 | Compatibility | Document PWA/offline limitations by browser/platform. | Install/offline matrix. | Should |
| NFR-020 | Maintainability | Requirements, model limitations and catalogs trace to modules/tests. | Traceability review. | Must |
| NFR-021 | Maintainability | New runtime dependency needs purpose, license, maintenance and security review. | Dependency review. | Must |
| NFR-022 | Observability | Privacy-respecting diagnostics; no circuit content/personal data by default. | Logging/data inventory. | Should |
| NFR-023 | Scalability | Define practical circuit size, 3D object and catalog limits by measurement. | Stress/resource tests. | Should |
| NFR-024 | Release safety | Phase 01 documentation isolated; no deploy/release workflow execution. | Branch and workflow review. | Must |
| NFR-025 | Asset compliance | No unclear-rights external image/font/media in identity or product documentation. | Asset provenance register. | Must |
| NFR-026 | Recovery | Define export/backup before cloud persistence or storage format changes. | Recovery/migration design review. | Should |

### Arabic/RTL acceptance checklist
- Arabic selectable and preference persists.
- Document and layout direction consistently RTL.
- Panels, menus, dialogs, dropdowns, tabs and directional controls behave correctly.
- Mixed Arabic/Latin strings, units, numbers, equations and code remain legible and correctly ordered.
- Only semantically directional icons mirror.
- Keyboard focus order and touch/drag/wire interactions remain logical.
- No clipping, overlap or blocking horizontal overflow at approved viewport sizes.
- Critical strings and help content receive language review.

## 6. User Roles

These are product personas/experience modes, not authenticated account roles. Repository evidence does not establish an account system; do not implement login or server authorization from this specification.

| ID | Role | Needs | Default experience | Capabilities |
|---|---|---|---|---|
| ROLE-001 | Learner / student | Guided tasks, clear explanations, safe experimentation | Learner track | Local circuits, examples, lessons, missions, supported labs/tools |
| ROLE-002 | Beginner / self-learner | Start without specialist vocabulary | Guided learner entry | Same capabilities with progressive guidance |
| ROLE-003 | Engineering student / advanced learner | Bridge concepts to technical models | Switchable depth | Guided lessons plus measurements/model/code detail |
| ROLE-004 | Engineer / technician / professional | Efficient technical access and precise feedback | Practitioner track | Workspace, instruments, model detail, labs, deterministic code |
| ROLE-005 | Educator / mentor (proposed persona) | Demonstrate concepts and guide learners | Learner track | Existing examples and missions; no class management implied |
| ROLE-006 | Product/content maintainer | Maintain catalogs, translations and releases | Repository operations | GitHub-controlled content maintenance and release approvals |

Learner track: explain terms, guide first task, use examples/missions, show safety/model limits, never require AI.  
Practitioner track: direct workspace access, precise units and model assumptions, technical errors, instruments/code, no forced beginner tutorial.  
Permission boundary: no cloud identity, organization, admin console, or cross-user permissions in MVP. Browser-local data is not secure per-user isolation on a shared device.

## 7. User Journeys

### JNY-001 Beginner builds first circuit
Choose language → enter learner track → open guided task/example → inspect components → place and wire → simulate → read explanation → local save.  
Success: learner understands simulated result. Recovery: explain incomplete/unsupported circuit; do not claim save if storage failed.  
Trace: FR-001–010, FR-013–016, FR-023–029, FR-036–038.

### JNY-002 Arabic learner completes a mission
Select Arabic → RTL applies → open mission → read objective/safety note → build/load circuit → correct errors → satisfy simulated condition → receive feedback.  
Success: entire flow is usable in Arabic/RTL. Missing critical translation is a defect, not silent English fallback.  
Trace: FR-014, FR-023–027, FR-029; NFR-012–017.

### JNY-003 Practitioner inspects technical circuit
Enter practitioner mode → place/wire components → inspect properties and measurements → simulate → review instrument output → inspect deterministic board code → save locally.  
Success: direct access without forced beginner tutorial; model limits clear.  
Trace: FR-001–012, FR-030–031, FR-036–038.

### JNY-004 Advanced learner moves from lesson to technical detail
Open lesson/example → read concept → open technical detail → inspect values/model/code → modify same project.  
Success: shared project state remains consistent across depth.  
Trace: FR-009, FR-013, FR-031, FR-036.

### JNY-005 Practitioner uses an engineering lab
Open lab switcher → choose approved lab → choose scenario → change inputs → inspect model output → read limitations → return.  
Success: model is transparent and never implies physical/external execution.  
Trace: FR-018–022, FR-035–037.

### JNY-006 Continue without Ollama
Open core app with Ollama absent → use examples/editor/simulation/lessons/labs → optional AI shows experimental/unavailable state → dismiss → continue and save.  
Success: core path is independent of AI; no state loss.  
Trace: FR-032–034, FR-037–038.

### JNY-007 Use Pipeline Lab safely
Open lab → load sample/paste workflow text → parse jobs/steps → set simulated outcomes → play timeline → inspect illustrative logs.  
Success: educational simulation only; no repository mutation, workflow execution or deployment.  
Trace: FR-021, FR-035–037.

These are requirements-level journeys, not approved screen designs. Representative participants/devices remain to be selected.

## 8. Use Cases

### UC-001 Create circuit
Actor: learner/practitioner. Preconditions: workspace loaded. Flow: open blank workspace → browse catalog → place/configure parts → wire → simulate → inspect. Alternatives: remove/edit/undo/help. Exceptions: invalid wire, unsupported part, solver issue, storage failure. Postcondition: current state available; persisted only if storage succeeds. Acceptance: FR-001–008, FR-010, FR-036–038.

### UC-002 Open example
Actor: learner. Flow: browse/search/filter → inspect metadata → open → inspect circuit → simulate → read lesson. Exceptions: no results or invalid example data. Must not silently overwrite unrelated work. Acceptance: FR-009, FR-013, FR-015, FR-037.

### UC-003 Inspect measurement/code
Actor: practitioner. Flow: select instrument/board → inspect values → view generated code → review target/assumptions. Exceptions: unsupported target or unavailable measurement. Acceptance: FR-005, FR-007, FR-012, FR-036.

### UC-004 Complete mission
Actor: learner. Flow: read goal → start/load circuit → perform actions → observe progress → satisfy simulated condition → receive feedback. Exceptions: condition cannot be evaluated. Acceptance: FR-014, FR-029, FR-037.

### UC-005 Use Arabic/RTL
Actor: Arabic user. Flow: select Arabic → render Arabic strings/RTL → navigate menus/dialogs → edit circuit → read mixed technical content. Exceptions: missing translation, mixed-direction corruption, incorrect focus/control direction. Acceptance: FR-023–026; NFR-012–014.

### UC-006 Use engineering lab
Actor: practitioner/advanced learner. Flow: choose approved lab → select scenario → modify inputs → inspect outputs → read limitations. Exceptions: invalid input or unsupported scenario. Acceptance: FR-018–022, FR-036–037.

### UC-007 Simulate workflow in Pipeline Lab
Actor: practitioner/learner. Flow: parse workflow text → visualize jobs/dependencies → configure simulated result → play timeline → inspect illustrative logs. Exception: malformed YAML/unsupported expression/large input. No execution side effect. Acceptance: FR-021, FR-035; NFR-008–009.

### UC-008 Continue when Ollama unavailable
Actor: any user. Flow: experimental status → availability check → non-blocking explanation → dismiss/continue. Exceptions: timeout, invalid model response, local-origin restriction. Core editor remains usable and no circuit is silently mutated. Acceptance: FR-032–034, FR-037–038.

### UC-009 Preserve/recover local work
Actor: any user. Flow: edit → local persistence → reload → restore supported state. Exceptions: quota exceeded, storage disabled, malformed state, private browsing. User receives honest warning when persistence fails. Acceptance: FR-010, FR-037–038.

### UC-010 Switch from learner content to technical detail
Actor: advanced learner. Flow: read explanation → open technical detail → inspect model/measurements/code → modify same project. Acceptance: FR-013, FR-031, FR-036.

## 9. Assumptions Register

| ID | Assumption / missing information | Class | Evidence / impact | Validation or decision |
|---|---|---|---|---|
| ASM-001 | Browser-first MVP | Temporary | Current React/Vite/PWA app; changes platform scope if false. | Confirm target platforms. |
| ASM-002 | Local persistence acceptable for MVP | Owner decision | Zustand/localStorage documented; cloud needs would change architecture. | Confirm local-only or define cloud needs. |
| ASM-003 | Retain English, Arabic, French | Temporary | Existing dictionaries and README. | Confirm simultaneous language policy. |
| ASM-004 | Arabic/RTL critical parity | Fixed user constraint | Explicit instruction. | Treat as baseline. |
| ASM-005 | Two audience tracks share domain/project state | Approved direction | Audience split confirmed. | Validate journey details in UX phase. |
| ASM-006 | All current feature groups protected | Fixed user constraint | Explicit preservation instruction. | Change control only. |
| ASM-007 | Four engineering labs are first-MVP candidates, exact inclusion unknown | Owner decision | Existing code contains labs. | Approve each lab's MVP status. |
| ASM-008 | Advanced AI excluded; Ollama experimental | Fixed user constraint | Explicit instruction. | Treat as MVP boundary. |
| ASM-009 | Deterministic board code generation is distinct from advanced AI | Temporary | Existing code generation module. | Confirm distinction. |
| ASM-010 | Pipeline Lab is parser/simulator only | Evidence-backed | Developer notes state nothing is executed. | Preserve simulation-only labeling. |
| ASM-011 | No backend/account/database in current baseline | Evidence-backed, not exhaustive | Phase 00 repository review. | Reconfirm if scope expands. |
| ASM-012 | No pricing/monetization approved | Missing input | No decision in reviewed sources. | Owner decision for roadmap only. |
| ASM-013 | Product owner approves scope and release | Governance assumption | Execution protocol. | Confirm approval authority. |
| ASM-014 | Existing imagery provenance not established | Precautionary | Asset files exist without license evidence. | Do not reuse for identity until verified. |
| ASM-015 | Browser/device support matrix undefined | Missing input | Not specified in current docs. | Approve in UX/QA phases. |
| ASM-016 | Model fidelity limits not complete for all models | Missing input | Selected examples documented only. | Build model limitation catalog. |
| ASM-017 | User projects local to browser profile; no cloud backup guaranteed | Evidence-backed | Local persistence. | Confirm messaging/export needs. |
| ASM-018 | Launch region, legal jurisdiction, privacy owner and support contact undefined | Missing input | No approved source. | Resolve before production readiness. |

## 10. Risks Register

Qualitative scales: Low / Medium / High. P0 indicates release/phase blocker.

| ID | Risk | Probability | Impact | Priority | Mitigation / required decision |
|---|---|---:|---:|---:|---|
| RSK-001 / GAP-001 | Legacy domain/workflow may publish old identity or create unintended release. | High | Critical | P0 | Do not run workflow or push deployment-triggering changes to main; isolate CNAME, Pages, triggers and release creation; verify and separately approve. |
| RSK-002 | Legacy child-focused branding conflicts with multi-audience DawraLab. | High | High | P1 | Approve product scope before visual rebrand. |
| RSK-003 | Multiple engineering domains cause MVP scope creep. | High | High | P1 | Approve inclusion of each lab; protect features from silent removal. |
| RSK-004 | Learner/practitioner needs conflict in one generic interface. | Medium | High | P1 | Separate journeys and information depth over shared state; validate with users. |
| RSK-005 | Arabic/RTL defects affect navigation, inputs, formulas and layout. | Medium | High | P1 | Arabic-first acceptance matrix and RTL regression tests. |
| RSK-006 | Local-only persistence causes data loss or cross-device expectation mismatch. | High | High | P1 | Disclose local-only; test storage failure; decide export/backup. |
| RSK-007 | Ollama setup/local network/model quality create support, security and privacy risk. | High | Medium | P1 | Experimental/optional; evaluate origin, data flow, output validation and failure. |
| RSK-008 | Users mistake educational simulation for physical accuracy. | Medium | High | P1 | Publish model assumptions/limitations and disclaimers. |
| RSK-009 | Pipeline Lab mistaken for actual GitHub Actions runner. | Medium | High | P1 | Simulation-only label and negative execution tests. |
| RSK-010 | README counts may not match catalogs. | Medium | Medium | P2 | Automated count reconciliation before public claims. |
| RSK-011 | Unclear image/artwork rights cause copyright exposure. | Medium | High | P1 | No new external images; provenance/license register before reuse. |
| RSK-012 | No accounts/cloud backup may limit classroom/pro workflows. | Medium | Medium | P2 | Keep out of MVP pending validated demand. |
| RSK-013 | WebGL/Three.js/simulation performance varies by device. | Medium | High | P1 | Define reference devices and workload limits; profile later. |
| RSK-014 | Missing E2E/security/dependency scan evidence allows regressions. | Medium | High | P1 | Define QA and security gates in later phases; do not claim tests ran. |
| RSK-015 | Launch region/privacy obligations/support ownership unknown. | Medium | High | P1 | Resolve before production readiness. |
| RSK-016 | Main branch commit may trigger deploy/release. | Medium | Critical | P0 | Keep Phase 01 isolated on docs/phase-01; never run workflow. |

Immediate blockers: RSK-001/GAP-001 and RSK-016. Scope decisions: four lab inclusion, local-only persistence, entry model, and language release policy.

## 11. Requirements Traceability Matrix

| Requirement | Business/scope link | Candidate implementation area | Journey/use case | Planned verification | Acceptance evidence |
|---|---|---|---|---|---|
| BUS-001 | Scope preservation | INV-001–018 / all listed modules | All | TST-PRES-001 | Inventory approved; no unapproved removal |
| BUS-002 | Scope audience tracks | Entry/navigation (TBD) | JNY-001,003,004 | TST-AUD-001 | Two validated tracks |
| BUS-003 | Scope language | `src/i18n/`, direction components | JNY-002 / UC-005 | TST-RTL-001 | Arabic critical flows pass |
| BUS-004 | Scope language | locale dictionaries | JNY-002 | TST-I18N-001 | English/French regression pass |
| BUS-005/014 | MVP boundary | core editor/labs/AI boundary | JNY-006 / UC-008 | TST-AI-OPT-001 | Core works with Ollama unavailable |
| BUS-006 | MVP boundary | `src/ai/ollama.ts`, AI UI | JNY-006 / UC-008 | TST-AI-EXP-001 | Experimental label/disclosure/failure |
| BUS-007/013 | Scope simulation | solver and lab models | JNY-005,007 / UC-006,007 | TST-SIM-001 | Simulation limits visible; no real execution |
| BUS-008 | Learner scope | lessons/missions/examples | JNY-001,002 / UC-002,004 | TST-LEARN-001 | Beginner completes guided task |
| BUS-009 | Practitioner scope | editor/inspector/instruments/code | JNY-003 / UC-003 | TST-PRO-001 | Technical workflow direct |
| BUS-010 | Platform scope | stores/PWA/service worker | JNY-001,003 / UC-009 | TST-LOCAL-001 | Persistence/offline behavior verified |
| BUS-011 | Release boundary | deploy workflow/CNAME/Pages | N/A | TST-REL-001 | GAP-001 closed before release |
| BUS-012 | Asset boundary | docs/images and public assets | N/A | TST-ASSET-001 | Rights/provenance verified |
| FR-001–012 | BUS-001/009 | editor, circuit, three, displays | JNY-001,003 / UC-001,003 | TST-CORE-001 | Editing/simulation/instruments/code verified |
| FR-013–017 | BUS-008 | LearnPanel, missions, toolbox | JNY-001,002 / UC-002,004 | TST-LEARN-002 | Learning utilities validated |
| FR-018 | BUS-001/007 | `src/power/` | JNY-005 / UC-006 | TST-LAB-POWER | Power Lab verified |
| FR-019 | BUS-001/007 | `src/hydraulics/` | JNY-005 / UC-006 | TST-LAB-HYD | Hydraulics verified |
| FR-020 | BUS-001/007 | `src/telecom/` | JNY-005 / UC-006 | TST-LAB-TEL | Telecom verified |
| FR-021/035 | BUS-007 | `src/pipeline/` | JNY-007 / UC-007 | TST-PIPE | Parse/simulate only; no execution |
| FR-022 | BUS-001/002 | LabSwitcher/app routing | JNY-005 | TST-NAV | State-safe lab navigation |
| FR-023–026 | BUS-003/004 | i18n/direction/search | JNY-002 / UC-005 | TST-I18N-RTL | Arabic RTL + locale coverage |
| FR-027–028 | BUS-010 | mobile controls/PWA | JNY-001,003 | TST-RESP-PWA | Responsive/PWA matrix |
| FR-029 | BUS-002/008 | learner entry/lessons | JNY-001,002 | TST-LEARN-003 | Beginner task without AI |
| FR-030 | BUS-002/009 | practitioner entry/editor | JNY-003 | TST-PRO-002 | Direct technical task |
| FR-031 | BUS-002 | shared project state | JNY-004 / UC-010 | TST-TRACK | Track switch preserves state |
| FR-032–034 | BUS-005/006/014 | AI boundary/core app | JNY-006 / UC-008 | TST-AI-BOUNDARY | Optional, experimental, no silent mutation |
| FR-036 | BUS-007/013 | all model modules | JNY-003,005 / UC-003,006 | TST-MODEL-LIMIT | Limitations documented |
| FR-037–038 | BUS-001/005 | editor/storage/optional services | JNY-001,006 / UC-008,009 | TST-RECOVERY | Honest errors and recoverable core state |
| NFR-001–003 | BUS-001/009 | editor/solver/3D | JNY-003 | TST-PERF | Measured on approved reference device |
| NFR-004–007 | BUS-005/010 | app/AI/storage | JNY-006 / UC-008,009 | TST-RESILIENCE | Core survives optional failures |
| NFR-008–011 | BUS-006/007 | parser/Ollama/input | JNY-006,007 | TST-SEC-INPUT | Safe input; no execution; data flow known |
| NFR-012–014 | BUS-003/004 | localization/RTL | JNY-002 / UC-005 | TST-RTL | Arabic parity and locale regression |
| NFR-015–019 | BUS-002/003 | UI/editor/PWA | JNY-001–005 | TST-A11Y-COMPAT | Accessibility and browser matrix |
| NFR-020–023 | BUS-001/013 | all modules/catalogs | JNY-003,005 | TST-MAINT-LIMIT | Traceability, dependency, diagnostics, limits |
| NFR-024–026 | BUS-011/012 | workflows/assets/persistence | N/A | TST-REL-ASSET-REC | Release isolation, rights, recovery plan |

### Traceability pending later phases
Architecture component IDs (Phase 04), data entities (Phase 05), API/integration IDs (Phase 06), build task IDs (Phase 09), detailed fixtures/test cases (Phase 10), and release runbook evidence (Phases 11–12) are intentionally pending. This Phase 01 draft does not authorize implementation.

## 12. Decisions requiring owner approval

1. Confirm whether Power, Hydraulics, Telecom and Pipeline Labs are all included in first MVP (preservation is mandatory regardless).
2. Confirm local-only persistence is acceptable for MVP, or define a requirement for export/cloud sync.
3. Choose audience entry model: choose Learner/Practitioner at entry, or adaptive default with persistent switching.
4. Confirm language policy: Arabic/English/French simultaneous MVP parity, or a staged policy that still treats Arabic/RTL as mandatory.
5. Confirm whether the Ollama experimental panel remains visible in MVP or is hidden while retained in code; it must not be critical either way.
6. Confirm the distinction between deterministic board code generation (preserved) and excluded advanced AI-generated engineering features.
7. Confirm whether educators are a first-class target persona or simply a learner-track use case.
8. Confirm launch region, privacy/legal owner and support channel before production phases.

## 13. Phase 01 acceptance gate

- [ ] Product overview and scope approved.
- [ ] Preservation inventory reviewed; no feature deletion implied.
- [ ] Business, functional and non-functional requirements approved.
- [ ] Learner/practitioner roles and journeys approved.
- [ ] Arabic/RTL requirement accepted as Must.
- [ ] AI/Ollama MVP boundary accepted.
- [ ] Assumptions and risks reviewed.
- [ ] All Must requirements trace to acceptance evidence.
- [ ] GAP-001 and release restrictions acknowledged.
- [ ] Owner decisions in §12 resolved or explicitly carried as open decisions.

**Phase boundary:** No code changes, no visual rebrand, no deployment, no workflow execution, and no merge to `main` as part of this Phase 01 package.
