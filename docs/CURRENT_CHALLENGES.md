# Current Challenges (Evidence-Based)

**Last Updated**: January 29, 2026

## Executive Summary

This document exists to stop the “heavy library block/unblock” loop. We only change code when we can point to:

- **A verified metric regression**
- **A trace / audit item**
- **A specific owning file**

### Baseline Lighthouse Results (Mobile preset) — BEFORE FIXES

Source: `frontend/.lighthouseci/lhr-1769514493231.json` (fetchTime `2026-01-27T11:48:01.575Z`, benchmarkIndex `1790.5`, emulated device `moto g power (2022)`)

- **Performance**: `0.65` (failing budget)
- **FCP**: `1.49s` (passes budget)
- **LCP**: `3.08s` (failing budget: `<= 2.6s`)
- **TBT**: `~0.23s` (near budget)

### Current Lighthouse Results (Mobile preset) — AFTER FIXES

Source: Latest LHCI runs (January 28, 2026)

- **Performance**: `0.81–0.83` (budget: `>= 0.75`)
- **FCP**: `2.18–2.19s` (budget: `<= 1.8s`)
- **LCP**: `3.27–3.33s` (budget: `<= 2.6s`)
- **TBT**: `242–302ms` (budget: `<= 200ms`)
- **CLS**: `0.00` (budget: `<= 0.1`)

CI truth for pass/fail:

Source: LHCI GitHub Actions artifacts/logs (latest)

- **Failing assertions (latest)**:
  - `first-contentful-paint` (median `2179ms`)
  - `largest-contentful-paint` (median `3267ms`)
  - `total-blocking-time` (median `242ms`)

Other notable audits (not currently asserted in LHCI):

- **errors-in-console**: minified React error #418 present in all three runs (see `frontend/.lighthouseci/lhr-1769589990771.json`).
- **cumulative-layout-shift**: severe spike in one run (`0.798`; see `frontend/.lighthouseci/lhr-1769589990771.json`).

CI regression guards (added Jan 29, 2026):

- **Hydration Guard workflow**: Playwright console-capture test runs on every push/PR and fails on hydration mismatch signatures.
- **LHCI artifacts**: `.lighthouseci/` is no longer committed; reports are stored as GitHub Actions artifacts.

### CI Performance Budgets (LHCI)

Source: `frontend/.lighthouserc.js`

- **categories:performance**: warn if `< 0.75`
- **largest-contentful-paint**: warn if `> 2600ms`
- **total-blocking-time**: warn if `> 200ms`
- **first-contentful-paint**: warn if `> 1800ms`
- **cumulative-layout-shift**: warn if `> 0.1`

We were previously failing **LCP**. Recent staged-loading changes improved initial work isolation, but **LCP + TBT are still above budget** in the latest LHCI run, and CLS/console errors show additional instability.

Latest LHCI report (3 runs, median):

- Report: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1769608173219-88955.report.html
- LCP (median): `3.27s` (warns on budget `<= 2.6s`)
- TBT (median): `242ms` (warns on budget `<= 200ms`)
- FCP (median): `2.18s` (warns on budget `<= 1.8s`)
- CLS: `0.00` (stable in latest run set; earlier Jan 28 run set had a `0.798` spike)

---

## ✅ RESOLVED (Historical Fixes — January 27, 2026)

These fixes landed on January 27, 2026. The latest LHCI runs now show regressions in LCP/TBT and persistent console errors, so treat this section as historical improvements rather than current green metrics.

### P0: LCP and Hydration Mismatch — FIXED

**Root causes addressed:**
- **Hydration mismatches** in `KineticHero.jsx`, `ThemeContext.jsx`, and `Layout.jsx` caused React to discard pre-rendered HTML and repaint LCP text.
- **Non-deterministic render-time values** (`new Date()`, `matchMedia`, `localStorage`) were computed during initial render, leading to server/client markup divergence.

**Changes made:**
- `KineticHero.jsx`: Made `reducedMotion` deterministic; updated in `useEffect` with `matchMedia` listener.
- `ThemeContext.jsx`: Initialize theme deterministically; read `localStorage`/`matchMedia` in `useEffect` and guard DOM writes with `initialized` flag.
- `Layout.jsx`: Initialize `currentYear` to `0`; set in `useEffect` to avoid render-time `new Date()`.

**Resulting metrics (Jan 27 snapshot):**
- **LCP**: `2.21s` (passed budget at the time)
- **TBT**: `110ms` (passed budget at the time)
- **Performance**: `0.84`
- **Console**: Clean (no hydration errors)

**Note:** Latest LHCI runs show LCP/TBT regressions and a React console error (#418).

### P1: Chunking Simplified — MAINTENANCE IMPROVED

**Root cause:** Manual `craco.config.js` cacheGroups were brittle and required constant maintenance.

**Changes made:**
- Reverted to CRA defaults, keeping only a dedicated async `vendor-three` cacheGroup.
- Removed overlapping/fragile groups for `radix`, `lottie`, `animations`, `vendors`, etc.

**Result:**
- **Main chunk**: ~156 kB gzipped (acceptable; monitor only)
- **Vendor-three**: Isolated and async-only
- **Maintenance**: Low; no regex rot

### P2: Dependency Cleanup — COMPLETED

- Removed unused `next-themes` from `package.json` and synced `yarn.lock`.
- Aligned `sonner.jsx` to use local `ThemeContext` instead of `next-themes`.

### P3: Documentation — PERFORMANCE GUARDRAILS ADDED

- Added “Performance Guardrails (Hydration & Pre-render)” section to `README.md`.
- Documented safe patterns for `react-snap` + React hydration to prevent regressions.

### Bundle Baseline Established

- Visual bundle map generated: `frontend/build/bundle-report-from-stats.html`.
- Baseline recorded for future PR comparisons.

---

## What We Know (From Code)

### LCP element is the hero text

Owner:

- `frontend/src/components/KineticHero.jsx` (hero image uses `OptimizedImage` with `priority={true}`)
- `frontend/src/pages/Home.jsx` (staged hero loading: `StaticHero` first, lazy `KineticHero` after idle/interaction)

Latest LCP element selector:

- `p.hero-bio` (known from baseline `lhr-1769514493231.json`; confirm in latest runs)

### Critical issue: render delay (LCP is text)

The LCP element is now text, not the image, which strongly suggests remaining delay is dominated by:

- CSS / font availability for above-the-fold text (we already made these async, but they still influence when the final-styled text paints)
- Main-thread work during hydration delaying paint/compositing

Primary owners:

- `frontend/public/index.html` (critical CSS + async font loading)
- `frontend/src/components/KineticHero.jsx` (hero layout/content)
- `frontend/src/index.js` (hydration behavior)
- `frontend/src/App.js` (post-interaction gating for `grain-overlay`)
- `frontend/src/pages/HomeDeferredSections.jsx` (below-the-fold content moved out of initial route bundle)

## Major Bottlenecks (Ranked)

### P0: LCP still above budget (`3.26–3.39s`)

### P1: TBT over budget (`211–345ms`)

### P1: CLS spike observed in one run (`0.798`)

### P1: Bundle composition is heavy (not necessarily wrong, but must be controlled)

Confirmed present:

- `frontend/craco.config.js` now uses CRA defaults with only `vendor-three` split.

Potential risk:

- “Home” route imports many UI dependencies (Radix, motion, etc.). Even if code-split, initial route can still be heavy.

Owners:

- `frontend/craco.config.js`
- `frontend/src/pages/Home.jsx`

## Action Plan (Stop Guessing, Start Closing Budgets)

### Phase 1 (P0): Eliminate console error #418

### Phase 2 (P0): Close the remaining LCP gap (`<= 2.6s`)

### Phase 3 (P0): Bring TBT under `200ms`

### Phase 4 (P1): Investigate CLS spike root cause

### Phase 5 (P1): Confirm what’s actually expensive before removing libraries

- **[Measure]** Keep `build:bundle-analyzer` as the source of truth for bundle shifts.
- **[Measure]** Re-run LHCI after each fix to confirm budgets stabilize across all runs.

## Benchmark & Verification Loop (Single Source of Truth)

### Local reproduction

- **[Build]** `frontend`: `npm run build`
- **[Serve]** `npm run serve:lhci`
- **[Benchmark]** `npx lhci autorun` (uses `frontend/.lighthouserc.js`, 3 runs)

### What we compare on every change

- **[Primary]** LCP, TBT, Performance score
- **[Secondary]** TTI, Max Potential FID, long tasks

### Stop-Doing List

- **[Stop]** Blocking/unblocking libraries without a trace-backed reason.
- **[Stop]** Using dev-server Lighthouse runs as “proof” (only production build + LHCI counts).
- **[Stop]** Editing CRA HTML to hardcode hashed assets (breaks caching and can hurt LCP).

## Open Questions (Need a 10-minute check, not weeks of churn)

- ~~[Why LCP is text]~~ ✅ Resolved: hydration mismatch caused repaint; now stable.
- [Console error #418] Root cause still unknown (likely hydration/markup mismatch).
- [CLS spike] Which element is shifting in the `0.798` CLS run?

## Next Steps (Optional, Low Priority)

- Monitor `main` chunk size (~156 kB gzipped) as the codebase grows.
- If TBT regresses, consider targeted cacheGroups for `@radix-ui` or `lottie-web`.
- Periodically regenerate bundle map to catch unexpected growth.
