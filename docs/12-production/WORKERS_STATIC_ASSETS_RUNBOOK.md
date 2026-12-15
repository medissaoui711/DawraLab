# DawraLab — Cloudflare Workers Static Assets Deployment Runbook

**Status:** Preparation in progress; production deployment has not been authorized or performed.  
**Target platform:** Cloudflare Workers with Workers Static Assets  
**Source repository:** `medissaoui711/DawraLab`  
**Production branch:** `main` only  
**Expected Worker name:** `dawralab`

## 1. Verified repository baseline

Checked against `main` on 2026-12-15:

- Application: Vite + React 19 + TypeScript.
- Node.js CI runtime: 24.
- Production build command: `npm run build` (runs `tsc -b && vite build`).
- Vite output directory: `dist/`.
- Existing GitHub Actions CI runs `npm ci`, `npm test`, `npm run lint`, and `npm run build` on pushes to `main`.
- The application generates a versioned service worker at `/sw.js` during the Vite build.
- No Wrangler configuration, Cloudflare configuration, or Cloudflare deployment workflow existed at the time of inspection.
- No DawraLab Worker was present in the connected Cloudflare account at the time of the latest inspection. An unrelated Worker (`water-delivery-app`) exists and must not be modified.
- Cloudflare repository connection for GitHub repository `medissaoui711/DawraLab` was successfully created on 2026-12-15 (connection UUID `f09379c2-e02e-427a-88bf-c72c35c3fbaf`). The production branch is `main`.

## 2. Deployment architecture

Use Cloudflare Workers Static Assets to publish the Vite build output:

```text
GitHub: medissaoui711/DawraLab
        |
        | push to main
        v
Cloudflare Workers Builds
        |
        | npm ci
        | npm run build
        | publish dist/
        v
Worker: dawralab
        |
        v
workers.dev URL (initial production endpoint)
```

This is an assets-only deployment. Do not add a Worker request handler, database, or runtime binding unless a separately approved application requirement needs one.

## 3. Required repository initialization

The repository currently has no Cloudflare project configuration. Cloudflare's current recommended CLI for new projects is `cf` (not Wrangler).

Run the official existing-project initializer in a clean checkout of `main` using Node.js 24:

```bash
npm ci
cf init .
```

The initializer may add the `cf` development dependency, Cloudflare Vite integration, `cloudflare.config.ts`, and a deploy script, and may update `vite.config.ts` and the lockfile.

**Review before committing:**

1. Preserve the existing custom `dawralab-service-worker` Vite plugin and its generated `/sw.js` output.
2. Confirm the generated Cloudflare configuration names the Worker `dawralab`.
3. Confirm the Vite client build output remains `dist/` and the Cloudflare asset pipeline consumes the client output.
4. Confirm SPA deep links return the application shell (single-page-application not-found handling) rather than a platform 404.
5. Confirm the PWA manifest, icons, and `/sw.js` are present in the deployed asset manifest.
6. Review all generated package and lockfile changes; do not hand-edit the lockfile.
7. Ensure generated local credentials and `.dev.vars*` files are ignored and no secrets enter Git.

Do not use `cf init .` non-interactively in the production build as a substitute for reviewing and committing its generated changes. Cloudflare documents that automatic configuration can modify files and install packages in CI.

## 4. Cloudflare Git integration settings

After the reviewed Cloudflare initialization is committed to `main`:

1. In Cloudflare Dashboard, open **Workers & Pages → Create application → Connect to Git**.
2. Authorize the Cloudflare GitHub App for `medissaoui711/DawraLab` if it is not already authorized. This OAuth/repository authorization is an account-owner action.
3. Select the repository `medissaoui711/DawraLab`.
4. Select production branch `main` only.
5. Set the Worker name to `dawralab` (must match the repository configuration).
6. Use the Cloudflare CLI build integration commands:
   - Build command: `npx cf build`
   - Deploy command: `npx cf deploy --prebuilt`
7. Keep the root directory at `/`.
8. Disable non-production branch deployments unless explicitly requested. Do not create additional Git branches.
9. Do not add environment variables unless the application demonstrably requires them. No application build-time secrets have been identified in the inspected `package.json` or Vite configuration.

Cloudflare's documented `cf` integration uses `npx cf build` and `npx cf deploy --prebuilt` when the repository contains `cloudflare.config.ts`, declares `cf` as a dependency, and has no Wrangler configuration.

## 5. Release and verification gates

A production release is permitted only after all of the following are verified:

- [ ] Cloudflare GitHub App authorization is complete for this repository.
- [ ] Cloudflare initialization changes have been reviewed and committed to `main`.
- [ ] Existing GitHub CI passes on the exact `main` commit to be released.
- [ ] Cloudflare build completes successfully from `main`.
- [ ] The deployed Worker name and asset manifest are correct.
- [ ] Root route and representative deep links return HTTP 200.
- [ ] JavaScript, CSS, images, fonts, and PWA files load without 404s.
- [ ] Browser console has no release-blocking errors.
- [ ] Service-worker installation, update, and offline behavior are checked on the deployed origin.
- [ ] No secrets, source maps containing sensitive material, or development-only files are publicly exposed.
- [ ] A rollback target (previous known-good Worker version) is recorded.

After the first deployment, record the exact commit SHA, Cloudflare Worker version/deployment ID, production URL, verification evidence, and rollback procedure here.

## 6. Additional pre-deployment correction\n\n- The Open Graph and Twitter preview image URL in `index.html` previously referenced the deleted `rebrand-v1` branch. It was corrected to the `main` branch asset URL in commit `8e60faea6964c5a1cdef71c5e24533bcbea88e6b`. CI for this latest commit must be checked before proceeding.\n\n## 7. Domain and URL

No custom production domain has been selected or authorized in the project record. Use the Cloudflare-provided `workers.dev` hostname for the initial verification. Do not create DNS records or bind a custom domain until the exact hostname is approved.

## 8. Rollback

If a release fails verification:

1. Stop further production builds from `main`.
2. Identify the last known-good Worker version/deployment in Cloudflare.
3. Roll traffic back using Cloudflare's supported deployment/version controls.
4. Verify root route, deep links, static assets, and service-worker behavior again.
5. Record the failed commit, deployed version, symptoms, rollback target, and recovery evidence.
6. Fix forward on `main`; do not rewrite Git history or bypass repository controls.

## 9. Current blockers and ownership

| Item | Status | Required action |
|---|---|---|
| Cloudflare account connection | Available to the execution environment | No action |
| DawraLab Worker | Not created | Create through Git-connected Worker setup after repo initialization |
| Cloudflare GitHub repository connection | Created successfully | Connection exists; proceed to Worker setup |
| Cloudflare CLI initialization | Not run against a working checkout | Run `cf init .`, review generated changes, commit to `main` |
| Custom domain | Not selected | Remains open; initial release can use `workers.dev` |
| Production deployment | Not performed | Requires passing all release gates and explicit release approval |

## 10. References

- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
- [Cloudflare Workers Static Assets — Get Started](https://developers.cloudflare.com/workers/static-assets/get-started/)
- [Cloudflare CLI — Existing projects and deploy](https://developers.cloudflare.com/cf/projects/)
- [Cloudflare CLI — Start from an existing project](https://developers.cloudflare.com/cf/get-started/first-worker/)
- [Cloudflare Workers Builds / Git integration](https://developers.cloudflare.com/workers/ci-cd/builds/)
