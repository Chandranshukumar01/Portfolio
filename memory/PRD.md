# Portfolio Experience PRD — “Wow Within Guardrails” (12-Week Roadmap)

## 1) Product Goal
Transform the portfolio into a **“visceral understanding before cognitive processing”** experience so visitors understand **why** (value/impact) before **what** (tools/stack).

This PRD is optimized for: **optimal wow factor within performance guardrails**.

## 2) Audience / Personas
- **Technical recruiter / engineering manager**: wants concrete build details, stack choices, tradeoffs.
- **Business hiring manager**: wants outcomes, strategy, metrics, decision quality.
- **Hybrid role stakeholder**: wants proof you bridge technical execution with business impact.

## 3) Non‑Negotiable Performance Targets (Field / 75th percentile)
Core Web Vitals targets:
- **LCP ≤ 2.5s**
- **INP ≤ 200ms**
- **CLS ≤ 0.1**

Measurement:
- Use official **`web-vitals`** library (`onINP`, `onLCP`, `onCLS`).

References:
- https://developers.google.com/search/docs/appearance/core-web-vitals
- https://web.dev/articles/defining-core-web-vitals-thresholds
- https://www.npmjs.com/package/web-vitals

## 4) Current Stack (Observed)
- Frontend: React 19 + Tailwind + Radix UI components
- Routing: React Router v7
- Motion: Framer Motion (default), GSAP available
- Smooth scrolling: Lenis installed
- Backend: FastAPI + MongoDB (currently minimal template endpoints)

## 5) Route Architecture (Performance Isolation)
Routes:
- `/` — Homepage (first impression + pathway selector)
- `/technical` — Technical portfolio narrative
- `/business` — Business narrative + charts
- `/integrated` — Hybrid narrative + skills visualization + flagship story
- `/about`, `/contact` — Minimal

**Rule:** Heavy libraries must be isolated to the routes that need them.

## 6) Locked Feature Policies
### 6.1 dotLottie policy (Locked)
- dotLottie is used **only** on the homepage “choose your journey” pathway previews.
- Trigger: **in-view of the pathway cards** (IntersectionObserver).
- Project cards must use **static SVG metaphor icons only**.

References:
- https://dotlottie.io/intro/
- https://lottiefiles.com/blog/working-with-lottie-animations/new-dotlottie-web-player

### 6.2 Flagship scrollytelling scope (Locked)
Only 2 flagship projects receive full GSAP ScrollTrigger scrollytelling:
- **Project A:** “Real-time Supply Chain Dashboard” (technical lead + business impact)
- **Project B:** “Customer Segmentation Model” (business strategy + technical implementation)

All other projects use lighter Framer Motion patterns.

### 6.3 Skill Galaxy priority (Locked)
- Skill visualization prioritizes **Skills → Projects** (recruiter-friendly).
- Clicking a skill shows concrete projects + outcomes.

## 7) Strict Capability Gating (Locked)
Heavy features (3D galaxy, bloom/postprocessing, some scrollytelling enhancements) must be gated.

### 7.1 Precedence rules (Locked)
1) **Reduced motion** disables heavy features (always)
2) **Save-Data** disables heavy features (always)
3) Else `?e2eForceCapability=low|high` override (E2E only)
4) Else strict device/network gates

### 7.2 User preference gates (hard stop)
- `prefers-reduced-motion: reduce`
- `navigator.connection?.saveData === true`

### 7.3 STRICT device/network gates
- `navigator.hardwareConcurrency >= 6`
- `navigator.deviceMemory >= 4` (if available)
- `navigator.connection?.effectiveType` not `2g`/`slow-2g` (if available)

### 7.4 In-view gating
Even if eligible, do not import/init heavy modules until they are near viewport.
- IntersectionObserver `rootMargin: "400px"`

### 7.5 Bloom/postprocessing extra strict gate
Enable bloom/postprocessing only if:
- `hardwareConcurrency >= 8` OR `deviceMemory >= 8` (if available)

## 8) UX Principles
- “Why before what” on every page (TL;DR visible first)
- Progressive disclosure (expand narrative on demand)
- Visual metaphors translate technical concepts into business meaning
- Heavy “wow” used as a strategic climax (flagship story + integrated galaxy)

## 9) 12‑Week Roadmap (Milestones)
### Weeks 1–2: Governance foundation
- Router-level code splitting (prefer React Router v7 `route.lazy`)
- web-vitals instrumentation
- Reduced motion policy across Framer/GSAP/Lenis/particles/3D

### Weeks 3–4: Visual metaphor system
- Static SVG metaphor library + tooltips + business translations

### Weeks 5–6: Progressive disclosure
- TL;DR toggle + role-based filter integrated into key narratives

### Weeks 7–8: Flagship scrollytelling
- Project A + Project B GSAP narratives
- Reduced motion fallbacks

### Weeks 9–10: Skills → Projects explorer
- 2D baseline (always)
- Optional 3D galaxy (strict gated + in-view)

### Weeks 11–12: Hardening + optional audio
- Audio is opt-in only; never autoplay
- Final accessibility + performance pass

## 10) Implementation Notes (Router v7 + GSAP)
- Prefer React Router v7 `route.lazy` for route splitting.
  Reference: https://reactrouter.com/explanation/lazy-route-discovery
- For GSAP in React, prefer `@gsap/react` `useGSAP()`.
  Reference: https://gsap.com/resources/React/

---
**This PRD is locked per stakeholder decisions:** STRICT gating + dotLottie homepage-only + Skills→Projects galaxy + exactly 2 flagship scrollytelling projects.
