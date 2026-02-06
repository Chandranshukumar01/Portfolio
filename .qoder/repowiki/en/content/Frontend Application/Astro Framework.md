# Astro Framework

<cite>
**Referenced Files in This Document**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [package.json](file://frontend-astro/package.json)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx)
- [index.astro](file://frontend-astro/src/pages/index.astro)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx)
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
10. [Appendices](#appendices)

## Introduction
This document explains the Astro 5.17.1 implementation and configuration for the frontend-astro project. It focuses on the islands architecture pattern, zero-hydration by default strategy, and selective interactivity. It documents the Cloudflare adapter integration, SSR configuration, and build optimization settings. It also covers Vite integration with Tailwind CSS, Sentry monitoring setup, and bundle visualization. Practical examples demonstrate component islands, layout composition, and performance optimization techniques. Routing, static generation, and edge computing benefits are addressed alongside common configuration patterns, troubleshooting approaches, and deployment considerations for Cloudflare Pages.

## Project Structure
The frontend-astro directory organizes Astro pages, React components, shared layouts, utilities, stores, and monitoring hooks. Key areas:
- Configuration: Astro, Vite, Tailwind, Sentry
- Pages: Astro files under src/pages implementing routes
- Components: React and Astro components under src/components
- Layouts: Shared layouts under src/layouts
- Stores and Utilities: State management and SSR-safe helpers
- Monitoring: Hooks and components for performance and error handling

```mermaid
graph TB
subgraph "Configuration"
A["astro.config.mjs"]
B["tailwind.config.mjs"]
C["sentry.client.config.js"]
D["sentry.server.config.js"]
end
subgraph "Pages"
P1["src/pages/index.astro"]
P2["src/pages/about.astro"]
P3["src/pages/business.astro"]
P4["src/pages/integrated.astro"]
P5["src/pages/case-study/[id].astro"]
end
subgraph "Components"
R1["src/components/Header.jsx"]
R2["src/components/Footer.jsx"]
R3["src/components/OptimizedImage.jsx"]
R4["src/components/skills-galaxy/..."]
end
subgraph "Layouts"
L1["src/layouts/Layout.astro"]
L2["src/components/Layout.jsx"]
end
subgraph "Utilities"
U1["src/utils/ssrSafe.js"]
U2["src/hooks/usePerformanceMonitoring.js"]
U3["src/store/themeStore.js"]
U4["src/components/FPSMonitor.jsx"]
end
A --> P1
A --> P2
A --> P3
A --> P4
A --> P5
L1 --> P1
L2 --> R1
L2 --> R2
R3 --> P1
R4 --> P1
U1 --> R1
U2 --> P1
U3 --> R1
U4 --> R4
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)

## Core Components
- Astro configuration defines server output, Cloudflare adapter, React integration, Sentry setup (client-only), and Vite plugins (Tailwind and Rollup bundle visualizer).
- Tailwind CSS is configured to scan Astro and other template files.
- Sentry client and server configurations initialize performance monitoring and error reporting.
- Layouts combine Astro and React components to deliver islands with selective hydration.
- Performance utilities and stores provide SSR-safe behavior and runtime metrics.

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)

## Architecture Overview
Astro renders pages on the server by default (server output). The Cloudflare adapter enables edge deployment. React components are integrated for interactive islands. Vite compiles assets with Tailwind and Rollup bundle visualization. Sentry instruments client-side performance and errors. Layouts wrap pages and compose islands with selective hydration directives.

```mermaid
graph TB
Config["astro.config.mjs<br/>output: server<br/>adapter: cloudflare<br/>integrations: react, sentry(client)<br/>vite: tailwindcss, visualizer"]
Adapter["Cloudflare Adapter"]
SSR["Server-Side Rendering"]
Pages["Astro Pages<br/>index.astro, *.astro"]
Layouts["Layouts<br/>Layout.astro, Layout.jsx"]
Islands["React Islands<br/>Header.jsx, Footer.jsx, OptimizedImage.jsx"]
Vite["Vite Build<br/>Tailwind CSS, Rollup Visualizer"]
Sentry["Sentry<br/>Client + Server configs"]
Config --> Adapter
Adapter --> SSR
SSR --> Pages
Pages --> Layouts
Layouts --> Islands
Config --> Vite
Config --> Sentry
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Detailed Component Analysis

### Islands Architecture and Selective Interactivity
Astro’s islands architecture renders most HTML statically and hydrates only interactive regions. The project demonstrates:
- Static page composition with Astro layouts and slots.
- Interactive islands using React components with client directives (e.g., client:load, client:visible).
- SSR-safe utilities to avoid hydration mismatches.
- Error boundaries for graceful failure handling.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Astro as "Astro SSR"
participant Layout as "Layout.astro"
participant Page as "index.astro"
participant Header as "Header.jsx (client : load)"
participant Footer as "Footer.jsx"
participant Img as "OptimizedImage.jsx (client : visible)"
Browser->>Astro : Request page
Astro->>Layout : Render layout shell
Layout->>Page : Render page body
Page->>Header : Render header island (client : load)
Page->>Img : Render image island (client : visible)
Page->>Footer : Render footer island
Astro-->>Browser : Hydrate only islands marked client : * directives
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L40-L48)
- [index.astro](file://frontend-astro/src/pages/index.astro#L86-L93)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L40-L48)
- [index.astro](file://frontend-astro/src/pages/index.astro#L86-L93)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)

### Layout Composition and Zero-Hydration Strategy
The project composes layouts with:
- Astro layout (Layout.astro) providing global structure, SEO metadata, and client router.
- React layout (Layout.jsx) offering navigation, accessibility, and SSR-safe interactions.
- Islands marked with client directives to minimize hydration cost.

```mermaid
flowchart TD
Start(["Page Load"]) --> SSR["Server renders static HTML"]
SSR --> LayoutAstro["Layout.astro sets up HTML shell<br/>and client router"]
LayoutAstro --> LayoutReact["Layout.jsx handles navigation<br/>and SSR-safe effects"]
LayoutAstro --> Islands["Render islands with client:* directives"]
Islands --> Hydrate["Only interactive islands hydrated"]
Hydrate --> End(["User interacts with islands"])
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)

### Cloudflare Adapter Integration and SSR Configuration
- Server output is enabled to render pages on the server.
- Cloudflare adapter integrates with Astro to deploy to Cloudflare Pages.
- React integration allows React islands.
- Sentry is configured client-side to avoid Node.js dependencies incompatible with Workers.

```mermaid
graph LR
Config["astro.config.mjs"] --> Output["output: server"]
Config --> Adapter["@astrojs/cloudflare adapter"]
Config --> Integrations["integrations: react, sentry(client)"]
Config --> VitePlugins["vite.plugins: tailwindcss, visualizer"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

### Vite Integration with Tailwind CSS and Bundle Visualization
- Tailwind CSS plugin is registered in Vite to process design tokens.
- Rollup visualizer generates stats.html for bundle analysis.
- SSR configuration whitelists libraries that require externalization for server builds.

```mermaid
graph TB
Vite["Vite Config"] --> Tailwind["@tailwindcss/vite"]
Vite --> Visualizer["rollup-plugin-visualizer<br/>emitFile: true<br/>filename: stats.html"]
Vite --> NoExternal["vite.ssr.noExternal<br/>framer-motion, gsap, lucide-react"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L27-L38)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L27-L38)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)

### Sentry Monitoring Setup
- Client-side Sentry initializes performance monitoring and replay integrations.
- Server-side Sentry is disabled for Cloudflare Workers compatibility.
- React Error Boundary captures component errors and forwards them to Sentry in production.

```mermaid
sequenceDiagram
participant Client as "Browser"
participant ClientSentry as "sentry.client.config.js"
participant ServerSentry as "sentry.server.config.js"
participant Boundary as "ReactErrorBoundary.jsx"
Client->>ClientSentry : Init with DSN, integrations
ClientSentry-->>Client : Tracing and replay active
Note over ClientSentry,Client : Server-side disabled for Workers
Client->>Boundary : Render React islands
Boundary-->>Client : Fallback UI on error
Boundary->>ClientSentry : Capture exception in prod
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)

### Component Islands Examples
- Header island with navigation, theme toggle, and accessibility features.
- Footer island with brand links and contact info.
- OptimizedImage island with lazy loading, placeholders, and responsive srcset.
- SkillsGalaxyScene island with 3D visualization and FPS monitoring.

```mermaid
classDiagram
class Header_island {
+navigation
+theme_toggle
+accessibility
+client : load
}
class Footer_island {
+brand_links
+contact_info
+client : load
}
class OptimizedImage_island {
+lazy_loading
+blur_placeholder
+responsive_srcset
+client : visible
}
class SkillsGalaxyScene_island {
+3d_visualization
+orbit_controls
+fps_monitoring
+client : load
}
```

**Diagram sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)

**Section sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)

### Routing System and Static Generation
- Astro pages under src/pages define routes (e.g., index.astro, about.astro, business.astro, integrated.astro, case-study/[id].astro).
- Static generation occurs by default; islands remain interactive.
- Layout.astro wraps pages and injects client router for SPA-like navigation.

```mermaid
flowchart TD
Pages["src/pages/*.astro"] --> Routes["Astro Routes"]
Routes --> StaticGen["Static HTML generated"]
StaticGen --> Hydration["Interactive islands hydrated"]
Hydration --> Edge["Deployed to Cloudflare edge"]
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)

### Edge Computing Benefits
- Server output and Cloudflare adapter place rendering close to users.
- Static HTML reduces origin bandwidth and latency.
- Selective hydration keeps bundles small and interactive islands responsive.

[No sources needed since this section provides general guidance]

## Dependency Analysis
Astro 5.17.1 is paired with @astrojs/cloudflare 12.6.12, @astrojs/react 4.4.2, and @sentry/astro 10.38.0. Vite plugins include @tailwindcss/vite 4.1.18 and rollup-plugin-visualizer 6.0.5. Dependencies are declared in package.json.

```mermaid
graph TB
Astro["astro@5.17.1"] --> Cloudflare["@astrojs/cloudflare@12.6.12"]
Astro --> React["@astrojs/react@4.4.2"]
Astro --> SentryAstro["@sentry/astro@10.38.0"]
Astro --> Tailwind["@tailwindcss/vite@4.1.18"]
Astro --> Visualizer["rollup-plugin-visualizer@6.0.5"]
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L11-L71)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L71)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

## Performance Considerations
- Image optimization: Lazy loading, blur placeholders, responsive srcset, and CLS prevention in OptimizedImage.
- SSR-safe utilities: Match media, localStorage, and environment checks to avoid hydration mismatches.
- Performance monitoring: Web Vitals tracking and long task detection; FPS monitoring for 3D scenes.
- Store-driven theme: Efficient client-side theme persistence and DOM updates.
- Build optimization: Tailwind purging via content globs; bundle visualization for insights.

**Section sources**
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L33-L36)

## Troubleshooting Guide
- Sentry client-only setup: Ensure server-side instrumentation is disabled for Cloudflare Workers compatibility.
- Hydration mismatches: Use SSR-safe utilities and avoid direct browser API access outside effects.
- Error boundaries: ReactErrorBoundary.jsx provides fallback UI and Sentry reporting in production.
- Local development: Verify Tailwind scanning globs and Vite plugins are active.
- Bundle size: Review stats.html from visualizer to identify large dependencies.

**Section sources**
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L33-L36)

## Conclusion
The Astro 5.17.1 implementation leverages islands architecture, zero-hydration by default, and selective interactivity to deliver fast, resilient pages. The Cloudflare adapter and SSR configuration enable edge computing benefits. Vite with Tailwind and bundle visualization streamline build optimization. Sentry enhances observability, while SSR-safe utilities and error boundaries improve reliability. These patterns provide a robust foundation for scalable, high-performance web experiences.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples Index
- Component islands: Header.jsx, Footer.jsx, OptimizedImage.jsx, SkillsGalaxyScene.jsx
- Layout composition: Layout.astro, Layout.jsx
- Performance optimization: usePerformanceMonitoring.js, FPSMonitor.jsx, themeStore.js
- Routing: src/pages/*.astro
- Monitoring: sentry.client.config.js, sentry.server.config.js
- Build optimization: astro.config.mjs, tailwind.config.mjs

**Section sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx#L1-L88)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)