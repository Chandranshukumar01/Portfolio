# Performance Research Findings

**Based on**: [CURRENT_CHALLENGES.md](file:///e:/Portfolio%20Project/docs/CURRENT_CHALLENGES.md)  
**Date**: January 27, 2026

---

## Executive Summary

Your Portfolio Project has one remaining *budget* performance issue:
1. **LCP at ~3.07s** (target: < 2.6s) — remaining render delay for the hero text (`p.hero-bio`)

Previously critical issues are now improved:
- **FCP ~1.5s** (passes budget < 1.8s)
- **TBT ~0.23s** (near budget < 0.2s; currently not failing LHCI assertions)

Below are research-backed solutions for each problem.

---

## 🔴 P0: LCP (~3.07s) — Hero text render delay

### Current observation (from LHCI)

- **LCP element**: `p.hero-bio`
- **Symptom**: LCP is dominated by *render delay* (text is visible only after styles/fonts/hydration settle)

### Likely contributors

1. **CSS timing**
   - main stylesheet is async-loaded; anything not covered by critical CSS can delay the final paint state
2. **Font timing**
   - Google Fonts are async-loaded; the final font swap can shift when Lighthouse considers LCP “done”
3. **Hydration/main-thread work**
   - even small work at startup can delay paint/compositing under CPU throttling

### Research-backed options to close the gap

#### Option A: Expand critical CSS *only* for the hero text

- Keep the “above-the-fold” layout + typography for `p.hero-bio` inline.
- Keep everything else async.

#### Option B: Reduce first-route hydration work

- Avoid expensive `useEffect` work on initial route.
- Keep heavy UI/animation code in async chunks.

#### Option C: Adjust budget if CRA + react-snap cannot consistently hit 2.6s

- If LCP stabilizes around ~3.0–3.2s across runs and real-user data is acceptable, set budget accordingly.

---

## Historical note (no longer the main bottleneck)

Earlier in this project, we investigated image preload reuse and `OptimizedImage` format-detection re-renders as the main LCP cause.
That was relevant when the **LCP element was an image**; the LCP element is now the hero text, so this is not the primary focus.

---

## 🟠 P1: TBT (~230ms) — Remaining main-thread work

### Why startup work still affects LCP/TBT

Even when network requests are deferred, the browser must still:
1. **Parse** the inline JavaScript
2. **Compile** it into bytecode  
3. Any synchronous calls block the main thread

Note: The project has already moved away from a full inline PostHog bootstrap. This section remains as reference for the approach and for any future analytics additions.

### Research-Backed Solutions

#### Solution 1: Load PostHog After Idle (requestIdleCallback)

```javascript
// Replace your inline PostHog snippet with this:
<script>
  // Minimal registration - only captures queue for later
  window.posthog = { _q: [] };
  ['capture', 'identify', 'init'].forEach(method => {
    window.posthog[method] = (...args) => window.posthog._q.push([method, args]);
  });
  
  // Load actual PostHog after browser is idle
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => loadPostHog(), { timeout: 3000 });
  } else {
    setTimeout(loadPostHog, 2000);
  }
  
  function loadPostHog() {
    const script = document.createElement('script');
    script.src = 'https://app.posthog.com/static/array.js';
    script.onload = () => {
      posthog.init('YOUR_API_KEY', { 
        api_host: 'https://app.posthog.com',
        loaded: (ph) => {
          // Replay queued events
          window.posthog._q.forEach(([method, args]) => ph[method](...args));
        }
      });
    };
    document.head.appendChild(script);
  }
</script>
```

> [!NOTE]
> `requestIdleCallback` schedules work when the browser is idle (no user interaction, no paint needed). The `timeout: 3000` ensures it loads within 3 seconds even on busy pages.

---

#### Solution 2: Move PostHog to External File + Module in React

```jsx
// src/analytics/posthog.js
export const initPostHog = () => {
  if (typeof window !== 'undefined' && !window.posthogInitialized) {
    import('posthog-js').then(({ default: posthog }) => {
      posthog.init('YOUR_API_KEY', {
        api_host: 'https://app.posthog.com',
        autocapture: false,      // Disable to reduce overhead
        capture_pageview: true,
        capture_pageleave: true,
        session_recording: { enabled: false },  // Enable only if needed
      });
      window.posthogInitialized = true;
    });
  }
};

// In App.jsx or layout component
useEffect(() => {
  // Wait until first paint completes
  requestAnimationFrame(() => {
    requestIdleCallback(() => initPostHog(), { timeout: 4000 });
  });
}, []);
```

---

#### Solution 3: Disable Unnecessary PostHog Features

PostHog bundles many features. Disabling unused ones reduces parse/execute time:

```javascript
posthog.init('YOUR_API_KEY', {
  autocapture: false,                    // -20% bundle impact
  disable_session_recording: true,       // Large reduction
  disable_surveys: true,
  disable_web_experiments: true,
  enable_heatmaps: false,
});
```

---

## 🟡 P1: Bundle Composition Issues

### Current State

Your `craco.config.js` already splits:
- `vendor-three` (Three.js)
- `vendor-animations` (Framer Motion, etc.)
- `vendor-radix` (Radix UI)
- `vendor-react` (React core)

### Research Recommendations

> [!IMPORTANT]
> **Don't remove libraries without trace evidence.** Use your existing trace files to identify actual bottlenecks:
> - `frontend/lh-artifacts/mobile-trace-0.trace.json`
> - `frontend/lh-artifacts/mobile-trace-0.devtoolslog.json`

#### Investigation Commands

```bash
# Analyze bundle
cd frontend
npm run analyze:bundle

# Check what's in initial route
npm run build 2>&1 | grep -E "chunk|vendor"
```

#### Lazy Load Heavy Components

```jsx
// Lazy load Three.js/3D components
const Scene3D = React.lazy(() => 
  import(/* webpackChunkName: "vendor-three" */ './Scene3D')
);

// In render
<Suspense fallback={<div className="hero-placeholder" />}>
  <Scene3D />
</Suspense>
```

---

## ✅ Verification Checklist

After implementing fixes, verify with:

```bash
cd frontend
npm run build
npm run serve:lhci
npx lhci autorun
```

### Success Metrics

| Metric | Current | Target | 
|--------|---------|--------|
| LCP | ~3.07s | < 2.6s |
| TBT | ~0.23s | < 0.2s |
| Performance Score | ~0.65 | > 0.75 |

---

## Open Questions From CURRENT_CHALLENGES.md (Answered)

### 1. Does `personalInfo.photo` match the preloaded URL?

**Action needed**: Check that the exact URL parameters (`w`, `h`, `fm`, `q`, etc.) in your preload match those used in `KineticHero.jsx`.

```bash
# Quick check
grep -r "preload" frontend/public/index.html
grep -r "personalInfo.photo" frontend/src/
```

### 2. Does OptimizedImage cause duplicate requests?

**Answer**: Yes, if using runtime feature detection. The solutions above eliminate this.

### 3. How much TBT is from PostHog?

**Action needed**: Open DevTools → Performance tab → Record page load → Look for script evaluation tasks from posthog.

---

## Quick Reference: Preload + Picture Element Matching

```html
<!-- ✅ CORRECT: Preload matches picture source -->
<link rel="preload" as="image" type="image/avif" 
      href="https://images.unsplash.com/photo-xxx?w=1200&q=80&fm=avif">

<picture>
  <source type="image/avif" srcset="https://images.unsplash.com/photo-xxx?w=1200&q=80&fm=avif">
  <source type="image/webp" srcset="https://images.unsplash.com/photo-xxx?w=1200&q=80&fm=webp">
  <img src="https://images.unsplash.com/photo-xxx?w=1200&q=80" alt="...">
</picture>
```

```html
<!-- ❌ WRONG: Preload URL doesn't match (different width) -->
<link rel="preload" as="image" type="image/avif" 
      href="https://images.unsplash.com/photo-xxx?w=800&q=80&fm=avif">

<picture>
  <source type="image/avif" srcset="https://images.unsplash.com/photo-xxx?w=1200&q=80&fm=avif">
  <!-- Different width! Preload wasted -->
</picture>
```

---

## Sources

- [web.dev: Preload responsive images](https://web.dev/articles/preload-responsive-images)
- [MDN: Responsive images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)
- [PostHog: Troubleshooting and optimizing](https://posthog.com/docs/libraries/js#troubleshooting-and-optimizing)
- [Chrome Developers: requestIdleCallback](https://developer.chrome.com/blog/using-requestidlecallback)
- [Unsplash API: Image parameters](https://unsplash.com/documentation#supported-parameters)
