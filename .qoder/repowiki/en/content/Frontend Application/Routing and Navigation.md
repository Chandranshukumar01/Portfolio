# Routing and Navigation

<cite>
**Referenced Files in This Document**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx)
- [mock.ts](file://frontend-astro/src/data/mock.ts)
- [index.astro](file://frontend-astro/src/pages/index.astro)
- [about.astro](file://frontend-astro/src/pages/about.astro)
- [technical.astro](file://frontend-astro/src/pages/technical.astro)
- [business.astro](file://frontend-astro/src/pages/business.astro)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro)
- [systems.astro](file://frontend-astro/src/pages/systems.astro)
- [contact.astro](file://frontend-astro/src/pages/contact.astro)
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document explains the routing and navigation system for the Astro-based portfolio. It covers Astro’s routing architecture, page-based routing, dynamic routes, pathway-based navigation, role-based filtering, SEO metadata, hydration and client-side transitions, and integration with performance monitoring. Practical examples illustrate route configuration, navigation patterns, and optimization strategies for header, footer, and internal links.

## Project Structure
The frontend is organized around Astro pages and shared layout/components:
- Pages: static and dynamic routes under src/pages
- Layout: shared HTML shell and client router
- Components: reusable UI pieces (navigation, filters, galleries)
- Data: mock datasets for projects, skills, and metadata
- Stores: state for Fast Scan mode
- Hooks: performance monitoring utilities

```mermaid
graph TB
subgraph "Pages"
IDX["index.astro"]
ABT["about.astro"]
TECH["technical.astro"]
BUS["business.astro"]
INTG["integrated.astro"]
SYS["systems.astro"]
CTCT["contact.astro"]
CS_DYN["case-study/[id].astro"]
end
subgraph "Layout & Shell"
LAYOUT["Layout.astro"]
HDR["Header.jsx"]
FTR["Footer.jsx"]
end
subgraph "Components"
ROLE["RoleFilter.jsx"]
PG["ProjectGallery.jsx"]
CSC["CaseStudyContent.jsx"]
end
subgraph "Data & State"
MOCK["mock.ts"]
FSM["fastScanStore.js"]
end
subgraph "Build Config"
CFG["astro.config.mjs"]
end
IDX --> LAYOUT
ABT --> LAYOUT
TECH --> LAYOUT
BUS --> LAYOUT
INTG --> LAYOUT
SYS --> LAYOUT
CTCT --> LAYOUT
CS_DYN --> LAYOUT
LAYOUT --> HDR
LAYOUT --> FTR
PG --> ROLE
CSC --> PG
PG --> FSM
ROLE --> FSM
IDX --> PG
TECH --> PG
BUS --> PG
INTG --> PG
CS_DYN --> CSC
CFG --> LAYOUT
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L1-L92)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L1-L315)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)
- [about.astro](file://frontend-astro/src/pages/about.astro#L1-L256)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L1-L140)
- [business.astro](file://frontend-astro/src/pages/business.astro#L1-L140)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L1-L78)
- [systems.astro](file://frontend-astro/src/pages/systems.astro#L1-L121)
- [contact.astro](file://frontend-astro/src/pages/contact.astro#L1-L197)
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro#L1-L21)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)

## Core Components
- Layout.astro: Provides the HTML document shell, SEO metadata, and ClientRouter for client-side transitions.
- Header.jsx: Desktop and mobile navigation with active-state detection and accessibility features.
- Footer.jsx: Internal links and quick-access navigation.
- RoleFilter.jsx and ProjectGallery.jsx: Role-based filtering and deferred rendering for performance.
- CaseStudyContent.jsx: Dynamic route content with navigation between case studies.
- mock.ts: Shared data for projects, skills, and pathway descriptions.
- Dynamic route case-study/[id].astro: Pre-rendered static paths per project.

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L1-L92)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L1-L315)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro#L1-L21)

## Architecture Overview
Astro’s routing combines static generation with client-side navigation:
- Static pages: index, about, technical, business, integrated, systems, contact.
- Dynamic route: case-study/[id] pre-rendered with getStaticPaths.
- Client-side transitions: ClientRouter enables SPA-like navigation without full reloads.
- Hydration strategy: Islands hydrate selectively; client:visible and client:idle defer non-critical components.

```mermaid
sequenceDiagram
participant U as "User"
participant BR as "Browser"
participant LR as "Layout.astro<br/>ClientRouter"
participant P as "Page Component"
participant G as "ProjectGallery.jsx"
participant RF as "RoleFilter.jsx"
U->>BR : Click internal link
BR->>LR : Navigate via ClientRouter
LR->>P : Render page content
P->>G : Mount gallery island
G->>RF : Render role filter
RF-->>G : onRoleChange callback
G->>G : startTransition + useDeferredValue
G-->>U : Updated filtered list with animations
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L39-L39)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L19-L32)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L174-L194)

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L39-L39)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L19-L32)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L174-L194)

## Detailed Component Analysis

### Static Pages and SEO Metadata
- index.astro: Renders pathway cards linking to technical, business, integrated views; includes prominent internal links to integrated and contact.
- about.astro: Internal links to contact and integrated; includes technical deep dives section.
- technical.astro and business.astro: Internal links to contact and each other; hero sections link to external profiles.
- integrated.astro: Internal links to contact; showcases hybrid projects.
- contact.astro: Rich internal and external links; availability badges and opportunity tags.
- systems.astro: Architectural intent and request lifecycle explanation; internal links to portfolio sections.

SEO metadata is set in Layout.astro head, including description and viewport.

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)
- [about.astro](file://frontend-astro/src/pages/about.astro#L1-L256)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L1-L140)
- [business.astro](file://frontend-astro/src/pages/business.astro#L1-L140)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L1-L78)
- [contact.astro](file://frontend-astro/src/pages/contact.astro#L1-L197)
- [systems.astro](file://frontend-astro/src/pages/systems.astro#L1-L121)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L21-L25)

### Dynamic Routes and Pre-rendering
- case-study/[id].astro: Uses prerender and getStaticPaths to generate static HTML for each project ID, enabling fast TTFB and SEO-friendly content.

```mermaid
flowchart TD
Start(["Route Request: /case-study/:id"]) --> Match["Match dynamic pattern"]
Match --> GSP["getStaticPaths() builds paths"]
GSP --> Gen["Generate static HTML per project"]
Gen --> Serve["Serve cached HTML"]
Serve --> End(["User sees content"])
```

**Diagram sources**
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro#L6-L13)

**Section sources**
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro#L6-L13)

### Pathway-Based Navigation
- index.astro defines three pathways (technical, business, integrated) with descriptive cards linking to dedicated pages.
- Layout.astro sets the page title dynamically per page.

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L14-L25)

### Role-Based Filtering and Navigation State
- RoleFilter.jsx: Provides buttons to switch perspectives (all, technical, business, integrated) with animated selection indicators.
- ProjectGallery.jsx: Integrates RoleFilter, applies filtering, and uses React startTransition with useDeferredValue for smooth updates.
- fastScanStore.js: Global store toggling “high-density” presentation mode; persists in localStorage and applies CSS attributes.

```mermaid
classDiagram
class RoleFilter {
+activeRole : string
+onRoleChange(role)
+showAll : boolean
}
class ProjectGallery {
+projects : Project[]
+initialRole : string
+handleRoleChange(role)
+filteredProjects
}
class fastScanStore {
+$fastScanMode : boolean
+toggleFastScan()
}
ProjectGallery --> RoleFilter : "renders"
ProjectGallery --> fastScanStore : "reads state"
RoleFilter --> ProjectGallery : "callback"
```

**Diagram sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)

**Section sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)

### Navigation State Management and Hydration
- Header.jsx: Computes active link via window.location.pathname; manages mobile menu focus and body scroll lock; integrates Fast Scan toggle and theme toggle.
- Layout.astro: Initializes ClientRouter for client-side navigation and smooths scroll/animation lifecycle with astro:page-load and astro:before-swap events.
- CaseStudyContent.jsx: Navigates between case studies using internal links derived from project IDs.

```mermaid
sequenceDiagram
participant H as "Header.jsx"
participant L as "Layout.astro"
participant P as "Page"
participant C as "CaseStudyContent.jsx"
H->>H : isActive(path) compares pathname
H-->>P : Link click navigates
P->>L : astro : page-load event
L->>L : Re-init smooth scroll + cleanup
C->>C : Compute prev/next project IDs
C-->>P : Render navigation footer
```

**Diagram sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L12-L17)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L94-L105)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L21-L24)

**Section sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L12-L17)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L94-L105)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L21-L24)

### Hydration and Progressive Enhancement
- ClientRouter in Layout.astro enables client-side navigation without full page reloads.
- Many components use client:visible and client:idle to defer hydration of non-critical islands.
- Systems page documents the layered lifecycle: edge caching, on-demand SSR, and island hydration.

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L39-L39)
- [systems.astro](file://frontend-astro/src/pages/systems.astro#L46-L58)

### Accessibility and Offline Behavior
- Header.jsx: Focus trap, aria-expanded, aria-controls, and Escape handling for mobile menu; theme and Fast Scan toggles improve usability.
- Footer.jsx: Proper semantic markup and aria-labels for social links.
- Astro’s prerendering and static assets support offline viewing of pre-built pages.

**Section sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L57-L91)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L24-L48)

### SEO Optimization Strategies
- Layout.astro sets page-specific titles and a concise description.
- case-study/[id].astro uses prerender to generate static HTML for each project, improving indexing and performance.
- Internal linking across pages ensures clear topical clusters and navigable sitemaps.

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L21-L25)
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro#L6-L13)

## Dependency Analysis
- Pages depend on Layout.astro for shared HTML and ClientRouter.
- ProjectGallery.jsx depends on RoleFilter.jsx and fastScanStore.js for filtering and presentation mode.
- CaseStudyContent.jsx depends on mock.ts for project data and uses internal navigation.
- astro.config.mjs configures adapter, integrations, and Vite plugins.

```mermaid
graph LR
CFG["astro.config.mjs"] --> LYT["Layout.astro"]
LYT --> IDX["index.astro"]
LYT --> ABT["about.astro"]
LYT --> TECH["technical.astro"]
LYT --> BUS["business.astro"]
LYT --> INTG["integrated.astro"]
LYT --> SYS["systems.astro"]
LYT --> CTCT["contact.astro"]
LYT --> CS["case-study/[id].astro"]
IDX --> PG["ProjectGallery.jsx"]
TECH --> PG
BUS --> PG
INTG --> PG
PG --> RF["RoleFilter.jsx"]
PG --> FSM["fastScanStore.js"]
CS --> CSC["CaseStudyContent.jsx"]
CSC --> MOCK["mock.ts"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L25)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L1-L92)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L1-L315)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro#L1-L21)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L25)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)

## Performance Considerations
- Pre-rendered dynamic routes reduce server load and improve TTFB.
- Deferred rendering and transitions keep UI responsive during role changes.
- Performance monitoring hook logs Core Web Vitals and long tasks for optimization.
- Fast Scan mode reduces animations and visual noise for high-throughput review scenarios.

Recommendations:
- Keep critical navigation visible with minimal hydration.
- Defer non-critical islands using client:visible or client:idle.
- Monitor INP and long tasks to maintain smooth interactions.
- Use prerender for content-heavy pages to maximize caching.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [systems.astro](file://frontend-astro/src/pages/systems.astro#L46-L58)

## Troubleshooting Guide
Common issues and resolutions:
- Hydration mismatches: Ensure islands using window APIs are guarded with client:load or client:visible; verify smooth scroll cleanup on page swaps.
- Mobile menu focus traps: Confirm focusable elements are properly managed and Escape closes the menu.
- Role filter not updating: Verify onRoleChange callback is invoked and startTransition wraps state updates.
- Dynamic route 404s: Ensure getStaticPaths returns all project IDs and params match route segments.

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L94-L105)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L57-L91)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L28-L32)
- [case-study/[id].astro](file://frontend-astro/src/pages/case-study/[id].astro#L8-L13)

## Conclusion
The routing and navigation system leverages Astro’s static generation and client-side transitions to deliver a fast, accessible, and SEO-friendly portfolio. Pathway-based navigation, role-based filtering, and dynamic case studies provide flexible discovery. Hydration strategies, performance monitoring, and progressive enhancement ensure a robust user experience across devices and network conditions.