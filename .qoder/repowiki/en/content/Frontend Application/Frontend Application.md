# Frontend Application

<cite>
**Referenced Files in This Document**
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro)
- [index.astro](file://frontend-astro/src/pages/index.astro)
- [about.astro](file://frontend-astro/src/pages/about.astro)
- [technical.astro](file://frontend-astro/src/pages/technical.astro)
- [business.astro](file://frontend-astro/src/pages/business.astro)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [mock.ts](file://frontend-astro/src/data/mock.ts)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Accessibility Features](#accessibility-features)
9. [Responsive Design Patterns](#responsive-design-patterns)
10. [Route-Based Code Splitting and Lazy Loading](#route-based-code-splitting-and-lazy-loading)
11. [Animation System: GSAP, Framer Motion, Three.js](#animation-system-gsap-framer-motion-threejs)
12. [State Management Patterns](#state-management-patterns)
13. [Integration with Backend APIs](#integration-with-backend-apis)
14. [Build Process and Deployment](#build-process-and-deployment)
15. [Troubleshooting Guide](#troubleshooting-guide)
16. [Conclusion](#conclusion)

## Introduction
This document explains the frontend application built with Astro and React. It covers the islands architecture, hydration strategies, dual-perspective navigation (technical/business/integrated), route-based code splitting, lazy loading, animation systems (GSAP, Framer Motion, Three.js), performance and accessibility, responsive design, state management, backend integration, build/deployment, and best practices for extension.

## Project Structure
The frontend is organized around Astro pages, React islands, shared components, stores, hooks, and utilities. Pages define route-based views; islands encapsulate interactive regions; stores manage global state; hooks centralize cross-cutting concerns; and utilities ensure SSR safety.

```mermaid
graph TB
subgraph "Pages (Routes)"
IDX["index.astro"]
ABT["about.astro"]
TECH["technical.astro"]
BUS["business.astro"]
INTG["integrated.astro"]
end
subgraph "Layout"
LYT["Layout.astro"]
end
subgraph "Components (Islands)"
HDR["Header.jsx"]
FTR["Footer.jsx"]
PG["ProjectGallery.jsx"]
end
subgraph "State & Hooks"
TS["themeStore.js"]
UAP["useAnimationPreference.js"]
SSR["ssrSafe.js"]
end
subgraph "Data"
MOCK["mock.ts"]
end
IDX --> LYT
ABT --> LYT
TECH --> LYT
BUS --> LYT
INTG --> LYT
LYT --> HDR
LYT --> FTR
LYT --> PG
PG --> MOCK
HDR --> TS
HDR --> UAP
PG --> UAP
LYT --> UAP
LYT --> SSR
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)
- [about.astro](file://frontend-astro/src/pages/about.astro#L1-L256)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L1-L140)
- [business.astro](file://frontend-astro/src/pages/business.astro#L1-L140)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L1-L78)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L1-L92)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)

## Core Components
- Layout.astro: Root HTML shell, theme guard, client router, global scripts (Lenis + GSAP ScrollTrigger), Toaster, and slot for page content.
- Header.jsx: Responsive navigation with focus trap, mobile menu, theme toggle, fast-scan toggle, and rationale panel.
- Footer.jsx: Multi-column footer with quick links and contact info.
- ProjectGallery.jsx: Interactive island for filtering and rendering projects with Framer Motion animations and deferred rendering.

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L1-L92)

## Architecture Overview
The app follows Astro’s islands architecture: static pages with selective React islands for interactivity. Navigation is handled client-side via Astro’s ClientRouter. Animations integrate GSAP and Framer Motion, with Three.js assets managed via React Three Fiber. State is centralized with Nanostores; SSR-safe utilities protect against hydration mismatches.

```mermaid
graph TB
A["Astro Pages"] --> B["Layout.astro"]
B --> C["Header.jsx (island)"]
B --> D["Footer.jsx"]
B --> E["Page Slot Content"]
E --> F["index.astro"]
E --> G["about.astro"]
E --> H["technical.astro"]
E --> I["business.astro"]
E --> J["integrated.astro"]
F --> K["ProjectGallery.jsx (island)"]
H --> K
I --> K
J --> K
B --> L["Global Scripts<br/>Lenis + GSAP ScrollTrigger"]
K --> M["Framer Motion Animations"]
L --> N["GSAP Timeline/ScrollTrigger"]
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L1-L140)
- [business.astro](file://frontend-astro/src/pages/business.astro#L1-L140)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L1-L78)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L1-L92)

## Detailed Component Analysis

### Layout.astro
- Applies theme guard to avoid FOUC by reading stored theme and applying dark class before hydration.
- Initializes Lenis smooth scroll and integrates with GSAP ScrollTrigger for scroll-linked animations.
- Uses Astro’s ClientRouter for client-side navigation.
- Renders Header, main slot, Footer, and Toaster as islands.

```mermaid
sequenceDiagram
participant Doc as "Document"
participant Layout as "Layout.astro"
participant Lenis as "Lenis"
participant GSAP as "GSAP ScrollTrigger"
Doc->>Layout : Load HTML
Layout->>Doc : Apply theme class (no FOUC)
Layout->>Lenis : Initialize on DOMContentLoaded
Lenis->>GSAP : Register ScrollTrigger
Doc->>Layout : astro : page-load
Layout->>Lenis : Re-init and refresh triggers
Doc->>Layout : astro : before-swap
Layout->>Lenis : Destroy and kill triggers
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L26-L106)

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)

### Header.jsx
- Maintains active nav state, mobile menu with focus trap and body scroll lock, and keyboard navigation (Escape, Tab).
- Integrates Fast Scan toggle and Theme Toggle via stores.
- Uses RationaleBlock to communicate Fast Scan strategy.

```mermaid
flowchart TD
Start(["Mount Header"]) --> Init["Initialize state and refs"]
Init --> MenuFocus["Apply focus trap on mobile menu"]
MenuFocus --> Nav["Render desktop and mobile nav"]
Nav --> Actions{"User Action"}
Actions --> |Click Link| CloseMenu["Close mobile menu"]
Actions --> |Toggle Theme| ThemeChange["Update theme store"]
Actions --> |Toggle Fast Scan| FastScan["Update fast scan store"]
CloseMenu --> End(["Render"])
ThemeChange --> End
FastScan --> End
```

**Diagram sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L19-L91)

**Section sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)

### ProjectGallery.jsx
- Accepts projects array and initial role filter.
- Uses React startTransition and useDeferredValue to defer expensive renders during role changes.
- Renders ProjectCard items with AnimatePresence and motion variants, respecting Fast Scan mode.
- Integrates with Fast Scan store to adjust layout density and animation duration.

```mermaid
flowchart TD
Entry(["Render ProjectGallery"]) --> ReadStore["Read Fast Scan Store"]
ReadStore --> Filter["Filter projects by active role"]
Filter --> Defer["useDeferredValue(filteredProjects)"]
Defer --> Transition{"Transition Pending?"}
Transition --> |Yes| ShowSpinner["Show loading spinner"]
Transition --> |No| RenderItems["AnimatePresence + motion items"]
RenderItems --> Empty{"Any items?"}
Empty --> |No| ShowEmpty["Show empty state"]
Empty --> |Yes| Done(["Done"])
ShowSpinner --> Done
```

**Diagram sources**
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L89)

**Section sources**
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L1-L92)

### Dual-Perspective Navigation (Technical/Business/Integrated)
- Pages technical.astro, business.astro, and integrated.astro present curated content for each perspective.
- Each page uses ProjectGallery with an initial role to scope visible projects.
- The index.astro presents three cards linking to these perspectives.

```mermaid
graph LR
IDX["index.astro"] --> T["technical.astro"]
IDX --> B["business.astro"]
IDX --> I["integrated.astro"]
T --> PG["ProjectGallery.jsx"]
B --> PG
I --> PG
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L10-L113)
- [business.astro](file://frontend-astro/src/pages/business.astro#L10-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L10-L56)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L18)

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L10-L113)
- [business.astro](file://frontend-astro/src/pages/business.astro#L10-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L10-L56)

## Dependency Analysis
Astro configuration enables React islands, Sentry client-side instrumentation, Tailwind Vite plugin, and Rollup visualizer. Dependencies include React, Radix UI primitives, Framer Motion, GSAP, Three.js ecosystem, and Nanostores.

```mermaid
graph TB
CFG["astro.config.mjs"] --> AD["@astrojs/cloudflare"]
CFG --> AR["@astrojs/react"]
CFG --> ST["@sentry/astro"]
CFG --> TW["Tailwind Vite Plugin"]
CFG --> RV["Rollup Visualizer"]
PKG["package.json"] --> R["react + react-dom"]
PKG --> RM["framer-motion"]
PKG --> GS["gsap"]
PKG --> TF["three + @react-three/*"]
PKG --> NU["nanostores + @nanostores/react"]
PKG --> RD["@radix-ui/*"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L11-L72)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L11-L72)

## Performance Considerations
- Islands architecture minimizes client-side JavaScript to interactive regions.
- useDeferredValue and startTransition defer heavy renders during role changes.
- useAnimationPreference detects reduced motion and bot environments to skip animations.
- ssrSafe utilities guard against SSR mismatches for localStorage, matchMedia, and other browser APIs.
- Lenis + GSAP ScrollTrigger initialized carefully to avoid reflow thrashing; cleaned up on page swaps.
- Tailwind Vite plugin and Rollup visualizer aid bundle inspection.

**Section sources**
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L18-L32)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L50-L106)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L27-L38)

## Accessibility Features
- Reduced motion detection and opt-out via useAnimationPreference.
- Focus trap and ARIA attributes in mobile menu (aria-expanded, aria-controls, role dialog).
- Keyboard navigation (Escape, Tab) for mobile menu.
- Semantic markup and proper contrast in theme-aware components.
- SSR-safe matchMedia and localStorage wrappers to avoid hydration warnings.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L57-L91)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L88-L92)

## Responsive Design Patterns
- Tailwind utilities for responsive grids, spacing, and typography across breakpoints.
- Sticky header with mobile hamburger menu.
- Card-based layouts with stacked/mobile-first designs.
- Theme-aware backgrounds and text colors for light/dark modes.

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L96-L132)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L94-L156)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L10-L83)

## Route-Based Code Splitting and Lazy Loading
- Astro pages are separate routes; islands are loaded only when marked client: directive.
- client:load hydrates islands on initial render; client:visible defers until in viewport.
- Dynamic imports can be used per page for heavy components (conceptual guidance).

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Astro as "Astro Router"
participant Page as "Page (.astro)"
participant Island as "React Island"
Browser->>Astro : Navigate to /technical
Astro->>Page : Render static HTML
Page->>Island : client : load hydrate
Page->>Island : client : visible hydrate when visible
Island-->>Browser : Interactive React UI
```

**Diagram sources**
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L109-L113)
- [business.astro](file://frontend-astro/src/pages/business.astro#L110-L113)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L49-L56)
- [index.astro](file://frontend-astro/src/pages/index.astro#L92-L93)

**Section sources**
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L109-L113)
- [business.astro](file://frontend-astro/src/pages/business.astro#L110-L113)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L49-L56)
- [index.astro](file://frontend-astro/src/pages/index.astro#L92-L93)

## Animation System: GSAP, Framer Motion, Three.js
- GSAP + ScrollTrigger: Initialized in Layout.astro; integrates Lenis for smooth scroll; cleaned up on page swaps.
- Framer Motion: Used in ProjectGallery for enter/exit animations and layout transitions; respects Fast Scan mode.
- Three.js: Assets managed via React Three ecosystem; used in specialized scenes (e.g., SkillsGalaxyScene).

```mermaid
graph TB
L["Layout.astro"] --> G["GSAP ScrollTrigger"]
L --> LNS["Lenis"]
PG["ProjectGallery.jsx"] --> FM["Framer Motion"]
SK["SkillsGalaxyScene.jsx"] --> THREE["Three.js"]
SK --> DREI["@react-three/drei"]
SK --> RF["@react-three/fiber"]
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L50-L106)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L62-L78)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx)

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L50-L106)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L62-L78)

## State Management Patterns
- Nanostores for theme and fast-scan modes; stores are initialized client-side and persisted to localStorage.
- useStore from @nanostores/react integrates stores into components.
- themeStore.js applies theme to documentElement and listens to system preference changes.

```mermaid
classDiagram
class ThemeStore {
+atom $theme
+toggleTheme()
+setTheme(newTheme)
}
class Header {
+useStore($fastScanMode)
+toast()
}
ThemeStore <.. Header : "subscribe via useStore"
```

**Diagram sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L10)

**Section sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L34)

## Integration with Backend APIs
- API route exists under src/pages/api/contact.ts; can be extended for forms and integrations.
- Consider adding fetch-based handlers in islands to call this endpoint.

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts)

## Build Process and Deployment
- Build uses Astro build; Cloudflare adapter configured; Sentry client instrumentation enabled.
- Vite plugins include Tailwind and Rollup visualizer for bundle analysis.
- Deploy to Cloudflare Pages via Astro Cloudflare integration.

```mermaid
flowchart TD
Dev["npm run dev"] --> Build["npm run build"]
Build --> Dist["dist/_astro + _worker.js"]
Dist --> CF["Cloudflare Pages"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [package.json](file://frontend-astro/package.json#L5-L10)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [package.json](file://frontend-astro/package.json#L5-L10)

## Troubleshooting Guide
- Hydration mismatches: Use ssrSafe utilities and ensure client: directives are applied only where necessary.
- Excessive animations: Respect reduced motion and bot detection via useAnimationPreference.
- Scroll jank: Verify Lenis/GSAP cleanup on astro:before-swap and refresh on astro:page-load.
- Theme flashes: Confirm theme guard script runs before hydration in Layout.astro.

**Section sources**
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L26-L106)

## Conclusion
This Astro + React frontend leverages islands for optimal hydration, route-based code splitting, and lazy loading. The dual-perspective navigation system aligns with the integrated CSE+MBA narrative. Animation systems (GSAP, Framer Motion, Three.js) are integrated thoughtfully with performance and accessibility safeguards. State management is minimal and robust via Nanostores, and the build/deployment pipeline targets Cloudflare Pages with strong observability.