# Current Status (Authoritative)

**Last Updated:** January 28, 2026  
**Scope:** Status derived from live code + key docs; this file supersedes inconsistent status snippets across other docs.

## Executive Summary
- **Frontend**: Feature-complete React 19 portfolio with premium visual effects, performance gating, and advanced interactions.
- **Backend**: Minimal FastAPI + MongoDB API (status-check endpoints only).
- **Performance**: Guardrails implemented in code. Latest LHCI run (see section below) warns on LCP + TBT; one run shows a severe CLS spike and console errors are present.
- **Testing**: 6 suites / 36 tests passing; coverage ~11–14% (Statements 13.89%, Branches 13.21%, Functions 11.35%, Lines 14.32%).
- **Audit report**: [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](./LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md) (latest LHCI audit summary).

## Implementation Snapshot
### Frontend
- **Routing**: React Router v7 data router with lazy-loaded pages.
- **Hero + Visuals**: KineticHero, TiltCard, Aurora, Marquee, tooltips, scrollytelling, Skills Galaxy (3D).
- **Performance controls**: React-snap hydration deferral, async fonts/CSS, code splitting, Three.js vendor split, compression, staged loading for hero and below-the-fold sections.
- **Monitoring**: Core Web Vitals + long-task monitoring (dev by default).

### Backend
- **FastAPI** app with `/api` router:
  - `GET /api/` (hello)
  - `POST /api/status`
  - `GET /api/status`
- MongoDB connection via `motor`.

### Data / Content
- Portfolio content lives in `frontend/src/data/mock.js` (projects, skills, testimonials, education, experience).

### Build & Performance Tooling
- `craco.config.js`: splitChunks, gzip compression, console stripping, async CSS injection.
- `react-snap` configured to pre-render `/` only.

### Testing
- Jest via CRACO; smoke coverage on utilities/hooks plus selected components.

## Verified Integration Points (Code Truth)
### Scrollytelling
- **IntegratedProjects** lazy-loads and renders `ScrollytellingSection` when `showScrollytelling` is true.
- **ScrollytellingSection** uses GSAP ScrollTrigger and respects `prefers-reduced-motion`.

### Performance Gating
- `usePerformanceGate` enforces PRD-aligned thresholds: reduced motion OR save-data disables heavy visuals; requires cores ≥ 6, memory ≥ 4GB, and non-2g network.
- Supports force overrides: `?e2eForceCapability=low|high`.
- **SkillsGalaxyPage** gates the 3D experience and shows a fallback if the gate fails.
- **SkillsGalaxy** uses the gate to disable heavy particle systems on low-capability devices.
- **GateTest** overlay exists and is loaded after first user interaction.

### Lottie Integration
- **Home pathway hover**: Now uses `GatedLottie` with metaphor fallback icons (aligned with PRD gating).
- `GatedLottie` provides performance-gated Lottie with static icon fallback.
- `LottieCanvas` remains available for ungated use cases.

### Performance Monitoring
- `usePerformanceMonitoring` is invoked at the app root to log vitals (dev by default).

### Hydration Guardrails
- `index.js` defers hydration by one animation frame to reduce LCP contention.

## Current Performance Metrics (Mobile Preset)

**Source**: Latest LHCI run (production build, 3 runs)  
**Date**: 2026-01-28T08:46Z (fetchTime range across runs)  
**Device**: moto g power (2022) (simulated)  
**Report**: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1769590012519-28986.report.html

| Metric | Value | Score | Budget |
|--------|-------|-------|--------|
| **Performance** | — | **0.64–0.79** | ≥ 0.75 (1/3 runs below) |
| **FCP** | 1.49–2.20 s | — | ≤ 1.80 s (2/3 runs above) |
| **LCP** | **3.26–3.39 s** | — | ≤ 2.60 s ⚠️ |
| **TBT** | **211–345 ms** | — | ≤ 200 ms ⚠️ |
| **CLS** | 0.00–0.798 | — | ≤ 0.10 (1/3 runs spikes) |
| **Accessibility** | — | **0.92** | ≥ 0.90 ✅ |
| **Best Practices** | — | **0.96** | ≥ 0.90 ✅ |
| **SEO** | — | **0.92** | ≥ 0.90 ✅ |

**Notes**
- Latest LHCI assertions warn on `largest-contentful-paint` and `total-blocking-time` (see `frontend/.lighthouseci/assertion-results.json`).
- CLS passes the configured assertion due to aggregation, but one run shows a severe CLS spike (`0.798`).
- Console errors are present in all three runs (minified React error `#418` in `errors-in-console`).
- LCP element remains `p.hero-bio` and is still dominated by render delay (main-thread/paint contention).
- Staged loading is now in place on the homepage:
  - `Home.jsx`: `StaticHero` first, lazy `KineticHero` after idle/interaction.
  - `HomeDeferredSections.jsx`: below-the-fold sections moved into a deferred module.
  - `App.js`: `grain-overlay` deferred until after the enhancement gate.

## Immediate Remediation Plan (Prioritized)
1. **Eliminate console error(s)**: Reproduce minified React error `#418` in a dev/non-minified environment to identify the root cause (likely markup/hydration mismatch) and remove it.
2. **Investigate CLS spike**: Identify the shifting element(s) responsible for the `0.798` CLS run and ensure layout stability (reserved space for async content, image dimensions, font loading, etc.).
3. **Reduce render delay for LCP**: Critical hero CSS already inlined; continue reducing main-thread contention to close the remaining LCP gap vs `<= 2.6s`.
4. **Reduce TBT long tasks**: Current best-case TBT is still above budget (`211ms` vs `<= 200ms`) with worse runs in the 300ms+ range.
5. **Validate**: Re-run LHCI and confirm all assertions and console audits are clean and stable across runs.

## Sources Reviewed
- `frontend/src/App.js`, `frontend/src/index.js`, `frontend/src/pages/IntegratedProjects.jsx`, `frontend/src/components/ScrollytellingSection.jsx`
- `frontend/src/hooks/usePerformanceGate.js`, `frontend/src/pages/SkillsGalaxyPage.jsx`, `frontend/src/components/SkillsGalaxy.jsx`
- `frontend/src/pages/Home.jsx`, `frontend/src/components/GatedLottie.js`, `frontend/src/components/LottieCanvas.jsx`
- `frontend/craco.config.js`, `frontend/package.json`
- `frontend/.lighthouseci/lhr-1769589974090.json`, `frontend/.lighthouseci/lhr-1769589990771.json`, `frontend/.lighthouseci/lhr-1769590007264.json`
- `frontend/.lighthouseci/assertion-results.json`, `frontend/.lighthouseci/links.json`
- `frontend/coverage/clover.xml`
- `docs/CURRENT_CHALLENGES.md`, `docs/PROJECT_OVERVIEW.md`, `docs/QUICK_REFERENCE.md`
