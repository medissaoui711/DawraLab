# Phase 01 Requirements Package

**Status:** Updated draft for owner review · **Version:** 0.2.0  
**Branch:** `docs/phase-01`  
**Baseline:** `34b448777bdfac2d2d4b4fd1367f50beb151848a`

The complete Phase 01 deliverables are consolidated in [DAWRALAB_REQUIREMENTS_SPECIFICATION.md](DAWRALAB_REQUIREMENTS_SPECIFICATION.md).

## Owner decisions incorporated

- DawraLab is free. No accounts, cloud sync, subscriptions, paid plans or paid services in MVP.
- AI is not part of the core product or MVP; no new AI engineering features.
- Existing Ollama, if retained, is optional, user-controlled, disabled by default, never prompted, and outside core journeys.
- Preserve deterministic board-code generation only where already present. It is educational output, not hardware testing, flashing or execution.
- Vercel is the intended hosting platform, replacing GitHub Pages.
- The legacy workflow publishing to `github.com/medissaoui711/DawraLab` must be retired before release. GAP-001 remains a hard release blocker.
- Project data stays local; user-initiated export/import is required for MVP portability.

## Delivery classification

The specification distinguishes **Existing**, **Required for release**, and **Deferred**. Existing features are protected; required items must be implemented or verified before release; deferred items are outside the MVP core.

This branch contains documentation only. No application code, identity, workflow or Vercel configuration was changed. No workflow was run, no deployment occurred, and nothing was merged to `main`.
