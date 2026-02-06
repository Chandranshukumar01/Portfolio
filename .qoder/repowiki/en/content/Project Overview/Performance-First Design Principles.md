# Performance-First Design Principles

<cite>
**Referenced Files in This Document**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [lighthouse-verification.json](file://lighthouse-verification.json)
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
This document presents the performance-first design principles implemented in the frontend-astro application. It explains six key principles—60fps animations, code splitting, performance gating, lazy loading, GPU acceleration, and Web Vitals optimization—and documents the performance guardrails system, including device capability detection, hydration guard testing, and pre-rendering strategies. Practical examples demonstrate how performance gates are configured, how lazy loading is implemented, and how bundle optimization works. Guidance is also provided on balancing visual quality and performance constraints, achieving Core Web Vitals targets, and resolving common bottlenecks using measurement techniques present in the codebase.

## Project Structure
The performance system spans hooks, utilities, components, and build configuration:
- Hooks: device capability evaluation, animation preferences, hydration detection, and performance monitoring
- Utilities: SSR-safe wrappers for browser-only APIs
- Components: gated animations, optimized images, suspense fallbacks, and FPS monitoring
- Build configuration: Cloudflare adapter, Sentry client instrumentation, Tailwind CSS, and Rollup bundle visualization

```mermaid
graph TB
subgraph "Hooks"
UPG["usePerformanceGate.js"]
UAP["useAnimationPreference.js"]
URN["useIsReactSnap.js"]
UPM["usePerformanceMonitoring.js"]
end
subgraph "Utilities"
SSF["ssrSafe.js"]
end
subgraph "Components"
GL["GatedLottie.jsx"]
LC["LottieCanvas.jsx"]
OI["OptimizedImage.jsx"]
SF["SuspenseFallback.jsx"]
FM["FPSMonitor.jsx"]
end
subgraph "Build & CI"
AC["astro.config.mjs"]
HG["hydration-guard.yml"]
LH["lighthouse-ci.yml"]
LV["lighthouse-verification.json"]
end
UPG --> GL
UAP --> UPG
URN --> UPG
SSF --> UPG
GL --> LC
OI --> |"lazy loading"| OI
FM --> |"60fps monitoring"| FM
UPM --> |"Web Vitals"| UPM
AC --> |"bundle visualization"| AC
HG --> |"hydration checks"| HG
LH --> |"Lighthouse automation"| LH
LV --> |"Lighthouse results"| LV
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L36-L52)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L39)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx#L15-L61)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [lighthouse-verification.json](file://lighthouse-verification.json)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

## Core Components
This section outlines the six performance principles and how they are implemented in the codebase.

- 60fps animations
  - Real-time FPS measurement and visualization are provided by a dedicated hook and component. The FPS monitor calculates instantaneous and average FPS over a short history and displays status with color-coded feedback. This enables developers to validate smoothness targets during development and QA.
  - Implementation references:
    - [useFPS hook](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
    - [FPSMonitor component](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)

- Code splitting
  - Dynamic imports are used to defer heavy libraries until needed. For example, the Lottie animation library is loaded asynchronously to avoid blocking the main thread during initial render.
  - Implementation references:
    - [LottieCanvas dynamic import](file://frontend-astro/src/components/LottieCanvas.jsx#L3-L15)

- Performance gating
  - A centralized gate evaluates device capabilities and user preferences to decide whether to enable resource-intensive features. It considers CPU cores, memory, network type, reduced motion, Save Data mode, WebGL availability, and optional forced capability overrides for testing.
  - Implementation references:
    - [usePerformanceGate hook](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
    - [Device capability thresholds](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L24)
    - [Evaluation logic](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)
    - [System metrics collection](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)
    - [SSR-safe hydration detection](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
    - [Animation preference integration](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)

- Lazy loading
  - Images are lazy-loaded with native attributes, responsive srcsets, and blur placeholders to prevent layout shifts and improve perceived performance. Priority images use eager loading and higher fetch priority.
  - Implementation references:
    - [OptimizedImage component](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)

- GPU acceleration
  - The Lottie renderer is configured to use a canvas-based renderer, which leverages GPU acceleration for smooth playback. This balances visual fidelity with performance by deferring initialization until the performance gate allows it.
  - Implementation references:
    - [LottieCanvas renderer option](file://frontend-astro/src/components/LottieCanvas.jsx#L5)

- Web Vitals optimization
  - Core Web Vitals are instrumented and logged in development and optionally in production. Metrics tracked include LCP, FCP, CLS, INP (2026 standard), and TTFB. Long task monitoring helps identify main-thread stalls that impact INP.
  - Implementation references:
    - [usePerformanceMonitoring hook](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L131)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L39)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L83)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)

## Architecture Overview
The performance architecture integrates capability detection, rendering decisions, and observability. The performance gate acts as a central decision point, influencing which components render and how resources are allocated. Observability hooks continuously measure and report on user-centric metrics.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Gate as "usePerformanceGate"
participant Pref as "useAnimationPreference"
participant Snap as "useIsReactSnap"
participant Comp as "GatedLottie"
participant Lottie as "LottieCanvas"
Browser->>Pref : Detect reduced motion and bot
Pref-->>Gate : { shouldAnimate }
Browser->>Snap : Detect ReactSnap pre-render
Snap-->>Gate : { isReactSnap }
Browser->>Gate : Evaluate system metrics
Gate-->>Comp : meetsThreshold
alt meetsThreshold
Comp->>Lottie : Render with canvas renderer
Lottie-->>Browser : GPU-accelerated animation
else does not meet threshold
Comp-->>Browser : Fallback placeholder
end
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L39)

## Detailed Component Analysis

### Performance Gate: Device Capability Detection and Rendering Decisions
The performance gate determines whether to enable animations and GPU-accelerated effects based on:
- Reduced motion and bot environments
- CPU cores, memory, and network conditions
- Save Data mode and WebGL availability
- Optional forced capability overrides for testing

Key behaviors:
- SSR-safe initialization and hydration-aware evaluation
- Threshold-based evaluation with tunable limits
- Forced capability overrides via URL parameter for end-to-end testing

```mermaid
flowchart TD
Start(["Initialize Gate"]) --> CheckSSR["Check SSR/ReactSnap"]
CheckSSR --> |SSR| DoneDefault["Return default (no animation)"]
CheckSSR --> |Client| Collect["Collect system metrics"]
Collect --> Eval["Evaluate thresholds"]
Eval --> Decision{"Meets threshold?"}
Decision --> |Yes| Allow["Enable animations"]
Decision --> |No| Block["Disable animations"]
Allow --> End(["Gate state"])
Block --> End
DoneDefault --> End
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L83)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)

### Lazy Loading: Optimized Image Delivery
The optimized image component implements:
- Native lazy loading and async decoding
- Blur placeholders to reduce CLS
- Responsive srcset generation for Unsplash URLs
- Priority handling for hero images
- Hydration-safe error fallbacks

```mermaid
flowchart TD
Load(["Image requested"]) --> Priority{"Priority?"}
Priority --> |Yes| Eager["Eager loading + high fetch priority"]
Priority --> |No| Lazy["Lazy loading"]
Lazy --> Placeholder["Render blur placeholder"]
Eager --> Placeholder
Placeholder --> Fetch["Fetch image"]
Fetch --> Loaded{"Loaded?"}
Loaded --> |Yes| Fade["Fade in"]
Loaded --> |No| Fallback["Error fallback UI"]
Fade --> Done(["Visible image"])
Fallback --> Done
```

**Diagram sources**
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)

**Section sources**
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)

### Suspense Fallbacks: Predictable Loading States
Suspense fallbacks provide consistent loading experiences across page and section boundaries, with accessible ARIA attributes and customizable variants.

```mermaid
sequenceDiagram
participant Route as "Route Boundary"
participant Fallback as "SuspenseFallback"
Route->>Fallback : Render loading variant
Fallback-->>Route : Accessible spinner + message
```

**Diagram sources**
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx#L15-L61)

**Section sources**
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx#L15-L61)

### Web Vitals Monitoring: Measurement and Sampling
The performance monitoring hook instruments Core Web Vitals and long task detection:
- LCP, FCP, CLS, INP (2026), and TTFB are tracked
- Metrics are logged with color-coded ratings and sampled to analytics
- Long tasks (>50ms) are detected and reported to identify INP bottlenecks

```mermaid
sequenceDiagram
participant App as "App"
participant Hook as "usePerformanceMonitoring"
participant WV as "web-vitals"
App->>Hook : Initialize monitoring
Hook->>WV : Register observers
WV-->>Hook : Metric events
Hook-->>App : Log metrics + analytics sampling
Hook->>Hook : Observe longtasks
Hook-->>App : Warn on long tasks
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L15-L47)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)

### Bundle Optimization: Build-Time Insights
The build configuration enables:
- Cloudflare adapter for server-side rendering and edge delivery
- Sentry client-side instrumentation
- Tailwind CSS integration
- Rollup bundle visualization for identifying oversized chunks

```mermaid
graph LR
Astro["Astro Config"] --> Adapter["Cloudflare Adapter"]
Astro --> Sentry["Sentry Client"]
Astro --> Tailwind["Tailwind CSS"]
Astro --> Visualizer["Rollup Visualizer<br/>stats.html"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

## Dependency Analysis
The performance system exhibits low coupling and high cohesion among its modules. Hooks depend on shared utilities for SSR safety, while components consume hooks to make rendering decisions. Observability is decoupled and conditionally enabled.

```mermaid
graph TB
UPG["usePerformanceGate.js"] --> UAP["useAnimationPreference.js"]
UPG --> URN["useIsReactSnap.js"]
UPG --> SSF["ssrSafe.js"]
GL["GatedLottie.jsx"] --> UPG
GL --> LC["LottieCanvas.jsx"]
OI["OptimizedImage.jsx"]
FM["FPSMonitor.jsx"]
UPM["usePerformanceMonitoring.js"]
AC["astro.config.mjs"]
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L36-L52)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L39)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

## Performance Considerations
- 60fps animations
  - Use the FPS monitor to validate smoothness during development and adjust complexity or disable animations on lower-end devices via the performance gate.
  - References:
    - [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)
    - [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)

- Code splitting
  - Defer heavy libraries (e.g., Lottie) with dynamic imports to keep initial payloads small.
  - References:
    - [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L3-L15)

- Performance gating
  - Tune thresholds and consider Save Data and network conditions to ensure animations are only enabled when feasible.
  - References:
    - [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L24)
    - [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L46-L50)

- Lazy loading
  - Prefer lazy loading for offscreen images and use blur placeholders to minimize CLS. Use priority for hero images.
  - References:
    - [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L166)

- GPU acceleration
  - Choose canvas-based renderers for GPU-accelerated animations and only enable them behind the performance gate.
  - References:
    - [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5)

- Web Vitals optimization
  - Monitor LCP, FCP, CLS, INP, and TTFB. Investigate long tasks to reduce INP and improve user-perceived performance.
  - References:
    - [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
    - [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)

- Pre-rendering and hydration guardrails
  - Detect SSR/ReactSnap environments and avoid heavy client work during pre-render. Use hydration guards to prevent mismatches.
  - References:
    - [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
    - [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L36-L52)

- Bundle optimization
  - Use the Rollup visualizer to inspect bundle composition and eliminate unnecessary dependencies.
  - References:
    - [astro.config.mjs](file://frontend-astro/astro.config.mjs#L33-L36)

## Troubleshooting Guide
Common performance bottlenecks and their solutions:

- Excessive main-thread work
  - Symptoms: High INP, long task warnings
  - Solution: Reduce synchronous work, split tasks with requestIdleCallback, defer non-critical work
  - References:
    - [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)

- Large initial bundles
  - Symptoms: High TTFB, slow LCP
  - Solution: Enable code splitting, remove unused dependencies, analyze bundle composition
  - References:
    - [astro.config.mjs](file://frontend-astro/astro.config.mjs#L33-L36)

- Layout shifts and CLS regressions
  - Symptoms: CLS increases after image load
  - Solution: Set explicit dimensions, use blur placeholders, avoid late-inserted content
  - References:
    - [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L108-L161)

- Animation stutter on low-end devices
  - Symptoms: FPS drops below 45–60 depending on device
  - Solution: Disable animations via the performance gate or reduce effect complexity
  - References:
    - [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)
    - [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L77-L89)

- Hydration mismatches during SSR
  - Symptoms: Console warnings about SSR/client markup differences
  - Solution: Use SSR-safe utilities and hydration guards
  - References:
    - [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L36-L52)
    - [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)

- CI-driven performance regression detection
  - Use automated Lighthouse checks and hydration guard workflows to catch issues early
  - References:
    - [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
    - [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
    - [lighthouse-verification.json](file://lighthouse-verification.json)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L33-L36)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L108-L161)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L77-L89)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L36-L52)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-verification.json](file://lighthouse-verification.json)

## Conclusion
The performance-first design system integrates capability-aware rendering, lazy loading, GPU acceleration, and comprehensive Web Vitals monitoring. By centralizing device evaluation in the performance gate and instrumenting user-centric metrics, the application maintains responsiveness across diverse devices. Automated CI checks and build-time visualization further reinforce reliability. These practices deliver a balance between visual quality and performance while meeting modern Core Web Vitals targets.

## Appendices

### Core Web Vitals Targets and Strategies
- LCP: < 2.5s — defer non-critical assets, optimize image delivery, and leverage caching
- FCP: < 1.8s — reduce bundle size, enable code splitting, and preload critical resources
- CLS: < 0.1 — reserve space for images, avoid late-inserted content, and use responsive images
- INP (2026): < 200ms — minimize long tasks, avoid heavy work on user interactions
- TTFB: < 800ms — optimize server response and edge delivery

Measurement techniques present in the codebase:
- Web Vitals instrumentation and sampling
- Long task observation for INP diagnostics
- FPS monitoring for animation smoothness
- Bundle visualization for dependency insights

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L33-L36)