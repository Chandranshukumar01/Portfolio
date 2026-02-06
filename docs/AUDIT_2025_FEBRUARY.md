# Portfolio Project Master Audit Checklist (2026)

This checklist consolidates the user's `audit-report-031216.md` with AI-verified "Smoking Gun" findings and **researched best-practice solutions**.

---

## P0 - Security & Availability (Highest Priority)

### 🔒 CSP Risk: Turnstile Blocking (Verified)
- **Finding**: Security Headers are blocking Cloudflare verification scripts.
- [ ] **Fix**: Update `public/_headers` with authoritative CSP rules:
  - `script-src`: Add `https://challenges.cloudflare.com`
  - `frame-src`: Add `https://challenges.cloudflare.com`
  - **Refined Requirement**: Ensure `unsafe-inline` is kept ONLY if nonces cannot be implemented immediately, but prioritize nonces for A+ score.

### Security Headers (`public/_headers`)
- [ ] **HSTS (Strict-Transport-Security)**:
  - Value: `max-age=31536000; includeSubDomains; preload`
  - *Why*: Required for HSTS Preload list eligibility and A+ score.
- [ ] **X-Frame-Options**: `DENY` (Prevention of Clickjacking)
- [ ] **Cross-Origin-Opener-Policy**: `same-origin` (Protects window references)
- [ ] **Permissions-Policy**: Explicitly disable unused features (`camera=()`, `microphone=()`, `geolocation=()`).

### Rate Limiting (Backend)
- [ ] Configure `REDIS_URL` for production (multi-instance safety)
- [ ] Remove deprecated `X-XSS-Protection` header from `server.py` (line 99) - Modern browsers ignore this.

---

## P0 - Performance Stability (Highest Priority)

### 🖼️ "Hidden Image" Bug (Smoking Gun)
- **Finding**: Images load (Status 200) but remain invisible (`opacity-0`).
- **Root Cause**: `OptimizedImage.jsx` relies on `onLoad`. Browsers often do not fire `onLoad` for images served specifically from the **memory cache**.
- [ ] **Fix**: Implement the "Complete Check" pattern in `OptimizedImage.jsx`:
  ```javascript
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      handleLoad(); // Manually trigger if already cached
    }
  }, []);
  ```

### LCP & TBT (CI Budget Failures)
- [ ] **Eliminate React Error #418** (hydration mismatch):
  - *Strategy*: Scan console for "HTML structure mismatch" (e.g., `<div>` inside `<p>`).
  - *Fix*: Wrap dynamic timestamps/randoms in `useEffect` to ensure server/client match.
- [ ] **Close LCP gap** (Target: ≤ 2.6s):
  - *Technique*: Add `fetchpriority="high"` to the Hero image.
  - *Technique*: Ensure the Preload scanner sees the image (avoid lazy-loading the LCP element).
- [ ] **Reduce TBT** (Target: ≤ 200ms):
  - *Technique*: Use `React.startTransition` or `requestIdleCallback` for non-urgent animations.

---

## P1 - Reliability & Monitoring

### Branding Fix (Verified)
- **Finding**: Testimonials refer to "Alex".
- **Source**: `src/data/mock.js` (Lines 149, 157, 165).
- [x] **Fix**: Replace "Alex" with "Chandranshu" in `src/data/mock.js`.

### Backend Testing & Vulnerabilities
- [x] Run `npm audit fix` and resolve high/critical vulnerabilities (Fixed `undici` vulnerability)
- [x] Fix pytest discovery (path/config issue mentioned in status)
- [x] Add smoke tests for `/health` and `/api/status` endpoints

### Production Monitoring
- [x] Add Sentry (free tier) for error tracking
- [x] Add UptimeRobot (free tier) for uptime monitoring

---

## P1 - UX & Content

### Root-Cause Analysis
- [x] Investigate CLS spike (`0.798`)
  - *Verification*: `OptimizedImage.jsx` confirmed to use `aspect-ratio` style on wrapper div.
- [x] Validate motion fallbacks on reduced-motion users
  - *Verification*: `premium.css` contains `@media (prefers-reduced-motion: reduce)` block.

---

## P2 - Maintainability & Future-Proofing

- [x] Add bundle analysis gate for heavy dependencies
  - *Verification*: `plugin-visualizer` added to `astro.config.mjs`. `stats.html` generated on build.
- [x] Consider incremental TypeScript migration for critical modules
  - *Verification*: `src/data/mock.js` migrated to `mock.ts` with strict interfaces.
- [x] Adopt targeted React 19 features (`use()` for data fetching)
  - *Verification*: Created `Testimonials.jsx` using `use()` and `<Suspense>`.

---

## Verification & Success Criteria

| Metric | Current | Target |
|--------|---------|--------|
| **Turnstile** | Stuck "Verifying" | Verified ✅ |
| **Images** | `opacity-0` (Invisible) | Visible |
| **Security Headers** | B | A+ |
| **LCP** | 3.27s | ≤ 2.6s |
| **Hydration Errors** | #418 | 0 |
| **Branding** | "Alex" | "Chandranshu" |
