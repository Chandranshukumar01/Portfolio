# Portfolio Architecture & Systems

## 1. High-Level Design
The system is designed as a **performance-first edge application** using an Islands Architecture approach.
- **Host**: Cloudflare Pages (Edge)
- **Framework**: Astro 5.x (Server-First by default)
- **Interactivity**: React 19 Islands (hydrated only when visible)
- **Styling**: Tailwind CSS v4 + Motion One/GSAP

## 2. Core Decisions & Trade-offs
### Zero Hydration Default
**Decision**: Ships 0kb JS for static content (Resume, About text).
**Trade-off**: Requires explicit `client:load` directives for interactivity; state sharing requires Nanostores (not React Context).

### Tailwind v4 (Bleeding Edge)
**Decision**: Adopted early for CSS variable performance and smaller bundle.
**Constraint**: Requires custom `global.css` variants for Dark Mode and specific build-time configuration.

## 3. Key Components
- **KineticHero**: Deferred WebGL/Canvas hybrid.
- **EducationDial**: Physics-based input via GSAP Draggable.
- **OptimizedImage**: Native `srcset` generation with blur-up placeholders.

## 4. Systems & Infrastructure
See [DEEP_TECHNICAL_AUDIT.md](../DEEP_TECHNICAL_AUDIT.md) for detailed telemetry and performance budgeting.

## 5. Security
- **CSP**: Strict `frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN`.
- **Dependencies**: Pinned via hashed `requirements-lock.txt` (Backend).
