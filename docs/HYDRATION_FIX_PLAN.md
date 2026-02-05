# Fix SSR Hydration Issues

Fix 114 hydration issues causing page crashes on `/technical`, `/business`, `/integrated`, `/about`, and `/contact` routes.

## User Review Required

> [!IMPORTANT]
> This involves modifying **27 source files**. The pattern is consistent (wrap browser APIs in guards), but touches many components. Your review on the approach is appreciated before I begin.

---

## Root Cause

React's SSR/hydration fails when code accesses browser-only APIs (`window`, `document`, `navigator`, `localStorage`) during server-side rendering or initial render before `useEffect` runs.

**Current failing pattern:**
```javascript
// ❌ Runs immediately during render - crashes on server
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
```

**Fixed pattern:**
```javascript
// ✅ Safe - uses state + useEffect
const [isTouchDevice, setIsTouchDevice] = useState(false);
useEffect(() => {
  setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
}, []);
```

---

## Proposed Changes

### Shared Utilities

#### [NEW] [ssrSafe.js](file:///e:/Portfolio%20Project/frontend/src/utils/ssrSafe.js)

Create reusable SSR-safe utility functions to avoid repetitive guards:

```javascript
export const isBrowser = typeof window !== 'undefined';

export const prefersReducedMotion = () => 
  isBrowser && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const isTouchDevice = () =>
  isBrowser && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

export const safeLocalStorage = {
  getItem: (key) => isBrowser ? localStorage.getItem(key) : null,
  setItem: (key, val) => isBrowser && localStorage.setItem(key, val),
};
```

---

### Core Files

#### [MODIFY] [App.js](file:///e:/Portfolio%20Project/frontend/src/App.js)

**Issue:** Lines 54-55 check `window`/`navigator` outside `useEffect`

```diff
- const isTouchDevice = typeof window !== 'undefined' &&
-   ('ontouchstart' in window || navigator.maxTouchPoints > 0);
+ const [isTouchDevice, setIsTouchDevice] = useState(false);
+ 
+ useEffect(() => {
+   setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
+ }, []);
```

---

### Hooks

#### [MODIFY] [useLenis.js](file:///e:/Portfolio%20Project/frontend/src/hooks/useLenis.js)

**Issue:** Line 19 accesses `navigator.userAgent` outside the guard

```diff
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
-   const isReactSnap = navigator.userAgent.includes('ReactSnap');
+   const isReactSnap = typeof navigator !== 'undefined' && 
+     navigator.userAgent?.includes('ReactSnap');
```

---

### High-Impact Components

#### [MODIFY] [CustomCursor.jsx](file:///e:/Portfolio%20Project/frontend/src/components/CustomCursor.jsx)

Move all browser checks into `useEffect`:

```diff
- const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
+ const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
+ 
+ useEffect(() => {
+   setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
+ }, []);
```

#### [MODIFY] [Layout.jsx](file:///e:/Portfolio%20Project/frontend/src/components/Layout.jsx)

Already inside `useEffect` - verify `document` access is guarded.

#### [MODIFY] [HorizontalScroll.jsx](file:///e:/Portfolio%20Project/frontend/src/components/HorizontalScroll.jsx)

Line 20 uses `matchMedia` in state initializer:

```diff
- const [reducedMotion] = useState(() =>
-   ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
+ const [reducedMotion, setReducedMotion] = useState(false);
+ 
+ useEffect(() => {
+   setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
+ }, []);
```

#### [MODIFY] [SkillsGalaxy.jsx](file:///e:/Portfolio%20Project/frontend/src/components/SkillsGalaxy.jsx)

Guard `navigator.gpu`, `navigator.hardwareConcurrency`, `navigator.deviceMemory` accesses.

---

### Pages

#### [MODIFY] [Home.jsx](file:///e:/Portfolio%20Project/frontend/src/pages/Home.jsx)

Guard all `window.performance`, `window.setTimeout`, `window.requestIdleCallback` calls.

#### [MODIFY] [NotFound.jsx](file:///e:/Portfolio%20Project/frontend/src/pages/NotFound.jsx)

**Issue:** Line 29 - `window.history.back()` in onClick is actually safe (runs on click, not render), but should use `useNavigate()` for consistency.

---

### Remaining Components (Same Pattern)

| File | Lines | Fix Pattern |
|------|-------|-------------|
| `AnimatedTooltip.jsx` | 20 | Move `matchMedia` to useEffect |
| `Marquee.jsx` | 21 | Move `matchMedia` to useEffect |
| `PageTransition.jsx` | 14, 67, 122 | Move `matchMedia` to useEffect |
| `ScrollytellingSection.jsx` | 13 | Move `matchMedia` to useEffect |
| `TiltCard.jsx` | 8 | Move `matchMedia` to useEffect |
| `TLDRToggle.jsx` | 8 | Move `matchMedia` to useEffect |
| `GateTest.js` | 18, 19 | Guard `navigator` access |
| `FPSMonitor.jsx` | 64, 68, 118 | Guard `localStorage` access |

---

## Verification Plan

### Automated Tests

**Existing Playwright hydration tests** at [hydration.spec.js](file:///e:/Portfolio%20Project/frontend/tests/playwright/hydration.spec.js):

```bash
cd "e:\Portfolio Project\frontend"
npx playwright test tests/playwright/hydration.spec.js
```

This test:
- Visits 6 routes: `/`, `/technical`, `/business`, `/integrated`, `/about`, `/contact`
- Captures console errors matching hydration patterns
- Compares before/after hydration HTML snapshots
- **Passes if no hydration errors detected**

### Manual Verification

1. Start dev server: `npm run start`
2. Open each failing route in browser
3. Open DevTools Console - verify no hydration warnings
4. Verify page renders without "Something went wrong" error message
