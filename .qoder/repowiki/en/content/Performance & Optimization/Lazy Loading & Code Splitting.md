# Lazy Loading & Code Splitting

<cite>
**Referenced Files in This Document**
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [dist/_worker.js](file://frontend-astro/dist/_worker.js)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json)
- [dist/_headers](file://frontend-astro/dist/_headers)
- [src/pages/skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro)
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/components/LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [src/components/OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)
- [src/components/ParticleField.jsx](file://frontend-astro/src/components/ParticleField.jsx)
- [src/components/ScrollParticles.jsx](file://frontend-astro/src/components/ScrollParticles.jsx)
- [src/components/SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx)
- [src/components/ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [src/hooks/useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [src/hooks/useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [src/utils/taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)
- [src/utils/ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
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
This document explains how the project implements lazy loading and code splitting to optimize initial page load and resource delivery. It covers dynamic imports, route-based code splitting, component-level lazy loading, task scheduling and priority-based loading, progressive enhancement, viewport-aware loading, and prefetching. Practical examples demonstrate lazy loading for 3D scenes, animations, and heavy components. It also documents Suspense fallbacks, loading state management, and error boundary handling, along with performance benefits and optimization techniques tailored to different content types and user scenarios.

## Project Structure
The frontend is built with Astro and React. Dynamic imports are used for heavy components, while route-level splitting leverages Astro’s client: directives and page composition. Build artifacts include a Cloudflare Worker script and routing metadata that influence caching and delivery.

```mermaid
graph TB
subgraph "Build Artifacts"
Worker["_worker.js"]
Routes["_routes.json"]
Headers["_headers"]
end
subgraph "Pages"
SkillsPage["skills-galaxy.astro"]
end
subgraph "Components"
SkillsGalaxy["SkillsGalaxy.jsx"]
LottieCanvas["LottieCanvas.jsx"]
GatedLottie["GatedLottie.jsx"]
OptimizedImage["OptimizedImage.jsx"]
ParticleField["ParticleField.jsx"]
ScrollParticles["ScrollParticles.jsx"]
SuspenseFB["SuspenseFallback.jsx"]
ErrorB["ErrorBoundary.jsx"]
end
subgraph "Hooks"
PerfGate["usePerformanceGate.js"]
AnimPref["useAnimationPreference.js"]
IsSnap["useIsReactSnap.js"]
end
subgraph "Utilities"
TaskSch["taskScheduler.js"]
SSRSafe["ssrSafe.js"]
end
SkillsPage --> SkillsGalaxy
SkillsGalaxy --> PerfGate
SkillsGalaxy --> IsSnap
SkillsGalaxy --> ParticleField
SkillsGalaxy --> OptimizedImage
GatedLottie --> LottieCanvas
LottieCanvas --> |"dynamic import"| LottieLib["lottie-web"]
OptimizedImage --> |"native lazy loading"| BrowserImg["Browser Image"]
SuspenseFB --> |"used with Suspense"| LazyComp["Lazy Components"]
ErrorB --> |"page-level error display"| SkillsPage
TaskSch --> |"task scheduling"| HeavyOps["Heavy Operations"]
Worker --> |"runtime"| Browser["Browser"]
Routes --> Browser
Headers --> Browser
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [dist/_worker.js](file://frontend-astro/dist/_worker.js)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json)
- [dist/_headers](file://frontend-astro/dist/_headers)
- [src/pages/skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro)
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/components/LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [src/components/OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)
- [src/components/ParticleField.jsx](file://frontend-astro/src/components/ParticleField.jsx)
- [src/components/ScrollParticles.jsx](file://frontend-astro/src/components/ScrollParticles.jsx)
- [src/components/SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx)
- [src/components/ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [src/hooks/useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [src/hooks/useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [src/utils/taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)
- [src/utils/ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [dist/_worker.js](file://frontend-astro/dist/_worker.js)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json)
- [dist/_headers](file://frontend-astro/dist/_headers)
- [src/pages/skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro)

## Core Components
- Route-based code splitting: Pages declare client: directives to defer React hydration until the client runs, enabling route-level lazy loading.
- Dynamic imports: Heavy libraries (e.g., lottie-web) are imported asynchronously to keep the initial bundle small.
- Performance-gated rendering: Components conditionally render heavy features based on device capability and user preferences.
- Task scheduling: Long-running work is split across microtasks to preserve interactivity.
- Progressive enhancement: Fallbacks are provided when capabilities are insufficient (e.g., simplified views, static placeholders).
- Suspense fallbacks: Consistent loading states are presented while lazy resources are fetched.
- Error boundaries: Page-level and component-level error displays ensure graceful degradation.

**Section sources**
- [src/pages/skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro)
- [src/components/LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [src/utils/taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)
- [src/components/SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx)
- [src/components/ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)

## Architecture Overview
The system separates concerns across pages, components, hooks, and utilities to achieve lazy loading and progressive enhancement:

- Pages define which parts are client-rendered and defer hydration until the client is ready.
- Components encapsulate lazy-loading logic for heavy assets and use performance gates to decide whether to render advanced features.
- Hooks centralize capability detection and animation preferences.
- Utilities provide task scheduling and SSR-safe checks.

```mermaid
sequenceDiagram
participant U as "User"
participant P as "skills-galaxy.astro"
participant SG as "SkillsGalaxy.jsx"
participant PG as "usePerformanceGate.js"
participant PF as "ParticleField.jsx"
participant GL as "GatedLottie.jsx"
participant LC as "LottieCanvas.jsx"
U->>P : Navigate to "/skills-galaxy"
P->>SG : Render with client : only="react"
SG->>PG : Evaluate capability and preferences
PG-->>SG : meetsThreshold, systemMetrics
SG->>PF : Conditional render (if meetsThreshold)
SG->>GL : Conditional render (if meetsThreshold)
GL->>LC : Dynamic import("lottie-web")
LC-->>GL : Lottie instance loaded
SG-->>U : Hydrated UI (progressive enhancements applied)
```

**Diagram sources**
- [src/pages/skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro)
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [src/components/ParticleField.jsx](file://frontend-astro/src/components/ParticleField.jsx)
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [src/components/LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)

## Detailed Component Analysis

### Route-Based Code Splitting
- The skills galaxy page uses a client directive to hydrate only the React portion on the client, deferring initial HTML rendering to the server and keeping the initial JS payload minimal.
- Build-time routing metadata and the Cloudflare Worker script support efficient delivery and caching.

Implementation patterns:
- Use client directives on page-level components that require client-side hydration.
- Keep server-rendered HTML lean and defer heavy client bundles.

**Section sources**
- [src/pages/skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json)
- [dist/_worker.js](file://frontend-astro/dist/_worker.js)

### Dynamic Import Implementation
- Lottie animations are loaded lazily via a dynamic import inside the LottieCanvas component. This ensures the lottie-web library is only fetched when needed.
- The component initializes the animation in a cleanup-safe manner and destroys it on unmount.

```mermaid
sequenceDiagram
participant C as "Caller"
participant GL as "GatedLottie.jsx"
participant LC as "LottieCanvas.jsx"
participant DI as "Dynamic Import"
participant LW as "lottie-web"
C->>GL : Render with src
GL->>LC : Render
LC->>DI : import("lottie-web")
DI-->>LC : lottie module
LC->>LW : loadAnimation(...)
LW-->>LC : Animation instance
LC-->>C : Visible animation
```

**Diagram sources**
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [src/components/LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)

**Section sources**
- [src/components/LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)

### Component-Level Lazy Loading Patterns
- OptimizedImage provides native lazy loading, responsive srcset generation, blur placeholders, and CLS prevention. It also includes a fallback UI when images fail to load.
- SkillsGalaxy demonstrates conditional rendering of heavy 3D visuals based on performance thresholds and device capabilities.

```mermaid
flowchart TD
Start(["Render Component"]) --> CheckCap["Check Performance Gate"]
CheckCap --> |Meets Threshold| LoadHeavy["Load Heavy Assets<br/>and Advanced Features"]
CheckCap --> |Does Not Meet| LoadSimple["Load Simplified UI<br/>with Fallbacks"]
LoadHeavy --> Render3D["Render 3D/Animations"]
LoadSimple --> RenderList["Render List/Basic UI"]
Render3D --> End(["Visible UI"])
RenderList --> End
```

**Diagram sources**
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [src/components/OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)

**Section sources**
- [src/components/OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)

### Task Scheduling System and Priority-Based Loading
- The task scheduler utility provides priority-based scheduling using the browser scheduler when available, with fallbacks to requestIdleCallback and setTimeout.
- It supports yielding between chunks and debouncing/throttling frequent handlers to maintain responsiveness.

```mermaid
flowchart TD
A["scheduleHeavyTask(task, priority)"] --> B{"scheduler.postTask available?"}
B --> |Yes| C["Post task with priority=user-blocking/user-visible"]
B --> |No| D{"priority=idle?"}
D --> |Yes| E["requestIdleCallback fallback"]
D --> |No| F["setTimeout fallback"]
C --> G["Return handle with cancel()"]
E --> G
F --> G
```

**Diagram sources**
- [src/utils/taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)

**Section sources**
- [src/utils/taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)

### Progressive Enhancement Strategies
- usePerformanceGate evaluates CPU cores, memory, network conditions, reduced motion, and Save-Data settings to decide whether to enable heavy features.
- GatedLottie and SkillsGalaxy progressively enhance the UI when capabilities permit, otherwise rendering simplified alternatives.

```mermaid
flowchart TD
Start(["usePerformanceGate"]) --> SSR{"SSR or ReactSnap?"}
SSR --> |Yes| ReturnDefault["Return defaults"]
SSR --> |No| Metrics["Collect system metrics"]
Metrics --> Eval["Evaluate thresholds"]
Eval --> |Pass| Allow["Allow heavy features"]
Eval --> |Fail| Block["Block heavy features"]
Allow --> End(["Provide enhanced UI"])
Block --> End2(["Provide simplified UI"])
```

**Diagram sources**
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)

**Section sources**
- [src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)

### Intersection Observer Integration and Viewport-Aware Loading
- While explicit IntersectionObserver hooks are not present in the provided files, viewport-aware loading can be implemented by:
  - Using the native loading="lazy" attribute on images and iframes.
  - Deferring non-critical components until they enter the viewport using a lightweight intersection observer.
  - Leveraging the existing performance gate to avoid rendering heavy components outside the viewport on low-end devices.

[No sources needed since this section provides general guidance]

### Prefetching Mechanisms
- Prefetching can be achieved by:
  - Preconnecting to domains hosting heavy assets.
  - Prefetching critical fonts and images.
  - Using the performance gate to determine when to prefetch optional assets (e.g., additional Lottie JSONs or 3D models).

[No sources needed since this section provides general guidance]

### Practical Examples

#### Lazy Loading for 3D Scenes
- SkillsGalaxy conditionally renders advanced 3D visuals (e.g., nebula shader and particle fields) only when the device can handle them. On lower-end devices, it falls back to a list view.
- ParticleField and ScrollParticles demonstrate performance-optimized rendering with instancing and cheap updates.

```mermaid
classDiagram
class SkillsGalaxy {
+state : selectedSkill, rendererType, fpsData, isListView
+effects : performanceGate, ReactSnap checks
+render() : conditional 3D/list
}
class ParticleField {
+props : count, color, size, animated, speed
+memoized positions/colors
+useFrame animation
}
class ScrollParticles {
+props : count, scrollProgress, color, size, enabled
+scroll-based transforms
}
SkillsGalaxy --> ParticleField : "conditionally renders"
SkillsGalaxy --> ScrollParticles : "potential integration"
```

**Diagram sources**
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/components/ParticleField.jsx](file://frontend-astro/src/components/ParticleField.jsx)
- [src/components/ScrollParticles.jsx](file://frontend-astro/src/components/ScrollParticles.jsx)

**Section sources**
- [src/components/SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [src/components/ParticleField.jsx](file://frontend-astro/src/components/ParticleField.jsx)
- [src/components/ScrollParticles.jsx](file://frontend-astro/src/components/ScrollParticles.jsx)

#### Lazy Loading for Animations
- GatedLottie wraps LottieCanvas and only loads animations when the performance gate allows it, otherwise displaying a metaphor icon placeholder.
- LottieCanvas performs a dynamic import of the lottie-web library and manages lifecycle safely.

**Section sources**
- [src/components/GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [src/components/LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)

#### Lazy Loading for Heavy Components
- OptimizedImage uses native lazy loading, responsive srcset, blur placeholders, and CLS prevention. It also provides a fallback UI on failure.

**Section sources**
- [src/components/OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)

### Suspense Fallback Implementation and Loading State Management
- SuspenseFallback provides consistent loading states with variants for page, section, and inline contexts. It includes accessibility attributes and optional messages.
- Combine Suspense boundaries around dynamically imported components to show appropriate loading states while resources are fetched.

**Section sources**
- [src/components/SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx)

### Error Boundary Handling
- ErrorBoundary offers a page-level error display with reset and navigation actions. Use ReactErrorBoundary for catching React component errors within client-rendered sections.

**Section sources**
- [src/components/ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)

## Dependency Analysis
The project relies on Astro for SSR and client directives, React for UI, and several libraries for animations and 3D rendering. Dependencies are declared in package.json and influence build outputs and runtime behavior.

```mermaid
graph LR
Astro["Astro Runtime"] --> React["React"]
React --> R3F["@react-three/fiber"]
React --> Radix["@radix-ui/react-*"]
React --> GSAP["gsap"]
React --> Tailwind["tailwindcss"]
R3F --> Three["three"]
Astro --> Cloudflare["@astrojs/cloudflare"]
Astro --> ReactAdapter["@astrojs/react"]
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)

**Section sources**
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)

## Performance Considerations
- Keep initial JavaScript bundles small by deferring heavy client code to dynamic imports and route-level hydration.
- Use performance gates to avoid rendering expensive features on low-end devices.
- Employ task scheduling to break up long-running work and maintain interactivity.
- Leverage native lazy loading and responsive images to reduce bandwidth and improve CLS.
- Use progressive enhancement to deliver a functional baseline quickly, then enrich based on capability.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Hydration mismatches: useIsReactSnap detects pre-rendering environments and adjusts behavior accordingly.
- Animation preferences: useAnimationPreference respects reduced motion and bot environments to avoid unnecessary work.
- Error surfaces: use ErrorBoundary for page-level error displays; combine with ReactErrorBoundary for component-level error handling.

**Section sources**
- [src/hooks/useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [src/hooks/useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [src/components/ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)

## Conclusion
By combining route-level code splitting, dynamic imports, performance-gated rendering, task scheduling, and progressive enhancement, the project achieves fast initial loads and smooth user experiences across diverse devices and network conditions. Suspense fallbacks and error boundaries ensure robust UX during loading and failures. These patterns can be extended to other heavy content types with predictable performance benefits.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Build outputs include a Cloudflare Worker script and routing metadata that influence caching and delivery.
- The project’s dependency graph and configuration inform how code splitting and asset delivery are orchestrated.

**Section sources**
- [dist/_worker.js](file://frontend-astro/dist/_worker.js)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json)
- [dist/_headers](file://frontend-astro/dist/_headers)
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)