# Lighthouse CI Audit Report — January 28, 2026

**Scope**: Frontend production build LHCI run (3 runs), mobile preset (simulated)  
**URL**: http://localhost:3000/  
**LHCI Version**: 12.6.1  
**Report**: https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1769590012519-28986.report.html  
**Artifacts**: `frontend/.lighthouseci/lhr-1769589974090.json`, `lhr-1769589990771.json`, `lhr-1769590007264.json`

---

## Executive Summary
- **Performance score variance**: `0.64–0.79` (1/3 runs below budget `>= 0.75`).
- **Assertion warnings**: LCP `3263ms` (budget `<= 2600ms`) and TBT `211ms` (budget `<= 200ms`).
- **CLS instability**: one run spikes to `0.798` (other runs are `0.0`).
- **Console errors**: minified React error **#418** in all three runs (`errors-in-console`).
- **Testing**: 6 suites / 36 tests passing; coverage ~11–14%.

---

## Run Configuration
- **Runs**: 3 (LHCI default)
- **Preset**: `perf`, mobile, throttling simulate
- **Assertions** (`frontend/.lighthouserc.js`):
  - Performance `>= 0.75`
  - LCP `<= 2600ms`
  - TBT `<= 200ms`
  - FCP `<= 1800ms`
  - CLS `<= 0.1`

**Note**: ESLint/react-snap warnings are explicitly out of scope for this audit per request.

---

## Overall Category Scores (Range / Median)

| Category | Score Range | Median | Budget | Status |
|----------|-------------|--------|--------|--------|
| **Performance** | 0.64–0.79 | 0.79 | ≥ 0.75 | ⚠️ Variance (1/3 below) |
| **Accessibility** | 0.92 | 0.92 | ≥ 0.90 | ✅ Pass |
| **Best Practices** | 0.96 | 0.96 | ≥ 0.90 | ✅ Pass |
| **SEO** | 0.92 | 0.92 | ≥ 0.90 | ✅ Pass |

---

## Core Web Vitals (Min / Median / Max)

| Metric | Min | Median | Max | Budget | Status |
|--------|-----|--------|-----|--------|--------|
| **FCP** | 1.49s | 2.20s | 2.20s | ≤ 1.80s | ⚠️ 2/3 runs above budget |
| **LCP** | 3.26s | 3.37s | 3.39s | ≤ 2.60s | ❌ Fail |
| **TBT** | 211ms | 335ms | 345ms | ≤ 200ms | ❌ Fail |
| **CLS** | 0.00 | 0.00 | 0.798 | ≤ 0.10 | ⚠️ 1/3 runs spike |
| **Speed Index** | 3.16s | 4.62s | 4.64s | — | — |
| **TTI** | 3.26s | 3.37s | 3.39s | — | — |

---

## Per-Run Metrics (LHCI JSON)

| Run | Performance | FCP | LCP | TBT | CLS | Speed Index | TTI | Notes |
|-----|-------------|-----|-----|-----|-----|-------------|-----|-------|
| `lhr-1769589974090.json` | 0.79 | 2.20s | 3.37s | 335ms | 0.00 | 4.64s | 3.37s | Console error #418 |
| `lhr-1769589990771.json` | 0.64 | 1.49s | 3.26s | 211ms | 0.798 | 3.16s | 3.26s | CLS spike + console error #418 |
| `lhr-1769590007264.json` | 0.79 | 2.20s | 3.39s | 345ms | 0.00 | 4.62s | 3.39s | Console error #418 |

---

## CI Assertion Results

From `frontend/.lighthouseci/assertion-results.json`:
- **LCP**: actual `3263ms` (warn; expected `<= 2600ms`)
- **TBT**: actual `211ms` (warn; expected `<= 200ms`)

*Note:* FCP exceeds its budget in 2/3 runs, but it did not appear in the latest assertion output.

---

## Console Errors (Best Practices)
- **Minified React error #418** is logged in all three runs via `errors-in-console`.
- Source: `http://localhost:3000/static/js/main.a318ee3f.js` (minified).

---

## Test Status (Frontend)
- **Test Suites**: 6 (all passing)
- **Tests**: 36 (all passing)
- **Coverage**:
  - Statements: **13.89%**
  - Branches: **13.21%**
  - Functions: **11.35%**
  - Lines: **14.33%**

---

## Prioritized Recommendations (No code changes yet)
1. **Resolve React console error #418**: reproduce with non-minified build to isolate the root cause.
2. **Investigate CLS spike**: identify shifting element(s) in the `0.798` run and stabilize layout.
3. **Reduce LCP render delay**: continue to minimize main-thread contention and above-the-fold styling delays.
4. **Bring TBT under 200ms**: track long tasks and split heavy initialization work.
5. **Re-run LHCI** after each fix to confirm budgets stabilize across all runs.

---

## References
- `frontend/.lighthouseci/lhr-1769589974090.json`
- `frontend/.lighthouseci/lhr-1769589990771.json`
- `frontend/.lighthouseci/lhr-1769590007264.json`
- `frontend/.lighthouseci/assertion-results.json`
- `frontend/.lighthouseci/links.json`
- `frontend/coverage/clover.xml`
- `frontend/coverage/coverage-final.json`
