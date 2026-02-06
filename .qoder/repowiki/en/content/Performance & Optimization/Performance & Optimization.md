# Performance & Optimization

<cite>
**Referenced Files in This Document**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [package.json](file://frontend-astro/package.json)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [stats.html](file://frontend-astro/dist/stats.html)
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
This document presents a performance-first architecture for the portfolio, focusing on gating system for device capability detection, WebGL support, CPU cores, memory, and network quality assessment. It explains FPS tracking, bundle optimization, code splitting, lazy loading, intersection observer usage, GPU acceleration techniques, performance monitoring with Web Vitals and Sentry, and optimization benchmarks. Practical examples demonstrate measurement, bottleneck identification, and optimization implementation, alongside hydration guard and pre-rendering strategies, and edge computing benefits.

## Project Structure
The performance system spans hooks, components, Astro configuration, and Sentry integration:
- Hooks: Device capability gating, animation preferences, SSR-safe detection, and performance monitoring
- Component: Real-time FPS monitoring overlay
- Astro configuration: Edge deployment, Sentry integration, and bundle visualization
- Sentry: Client and server-side performance monitoring and error tracking

```mermaid
graph TB
subgraph "Hooks"
PG["usePerformanceGate.js"]
AP["useAnimationPreference.js"]
RS["useIsReactSnap.js"]
PM["usePerformanceMonitoring.js"]
end
subgraph "Components"
FM["FPSMonitor.jsx"]
end
subgraph "Astro Config"
AC["astro.config.mjs"]
PKG["package.json"]
end
subgraph "Sentry"
SC["sentry.client.config.js"]
SS["sentry.server.config.js"]
end
subgraph "Build Output"
ST["dist/stats.html"]
end
PG --> AP
PG --> RS
PM --> AC
FM --> AC
AC --> SC
AC --> SS
PKG --> AC
ST --> AC
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [stats.html](file://frontend-astro/dist/stats.html#L1-L800)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [stats.html](file://frontend-astro/dist/stats.html#L1-L800)

## Core Components
- Device Capability Gating: Evaluates hardware concurrency, device memory, effective connection type, Save Data mode, WebGL availability, and animation preferences to gate resource-intensive features.
- Animation Preference Detection: Respects reduced motion and bot environments to avoid heavy animations.
- SSR-Safe Detection: Identifies ReactSnap pre-rendering to avoid unnecessary client-side evaluation.
- Performance Monitoring: Tracks Core Web Vitals (2026 standards), logs long tasks, and optionally sends metrics to analytics.
- FPS Monitoring: Measures instantaneous and average FPS in 3D scenes and displays a developer overlay.
- Sentry Integration: Captures performance traces and replays for client-side monitoring and server-side telemetry.
- Bundle Visualization: Rollup plugin generates a bundle visualization for optimization insights.

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L7-L39)
- [stats.html](file://frontend-astro/dist/stats.html#L1-L800)

## Architecture Overview
The performance architecture integrates runtime device checks, animation preferences, and monitoring hooks with Astro’s SSR-to-edge pipeline and Sentry observability.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Gate as "usePerformanceGate"
participant Anim as "useAnimationPreference"
participant Snap as "useIsReactSnap"
participant Mon as "usePerformanceMonitoring"
participant Sentry as "Sentry Client"
participant Astro as "Astro Config"
Browser->>Gate : Initialize
Gate->>Anim : Read shouldAnimate
Gate->>Snap : Detect SSR pre-render
Gate->>Gate : Compute thresholds (cores, memory, network, WebGL)
Gate-->>Browser : meetsThreshold, systemMetrics
Browser->>Mon : Initialize monitoring
Mon->>Mon : Load web-vitals and observe long tasks
Mon-->>Sentry : Report metrics and long tasks
Astro->>Sentry : Initialize client-side tracing/replays
Astro-->>Browser : Deploy to edge with Sentry instrumentation
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L14)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

## Detailed Component Analysis

### Device Capability Gating
The gating system evaluates:
- Hardware concurrency threshold
- Device memory threshold
- Network quality via effective connection type and Save Data mode
- WebGL availability
- Animation preferences and SSR pre-rendering

```mermaid
flowchart TD
Start(["Initialize"]) --> CheckSSR["Check SSR/Pre-render"]
CheckSSR --> |SSR| GatePass["Default pass-through"]
CheckSSR --> |Client| Collect["Collect system metrics"]
Collect --> Evaluate["Evaluate thresholds"]
Evaluate --> LowCap{"Force low capability?"}
LowCap --> |Yes| Block["Block animations"]
LowCap --> |No| HighCap{"Force high capability?"}
HighCap --> |Yes| Allow["Allow animations"]
HighCap --> |No| Compute["Compute CPU/Memory/Network"]
Compute --> Pass{"Meets all thresholds?"}
Pass --> |Yes| Allow
Pass --> |No| Block
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)

### Animation Preference Detection
Respects user reduced motion and bot environments to avoid heavy animations during SSR and client rendering.

```mermaid
flowchart TD
Init(["Init"]) --> Reduced{"prefersReducedMotion?"}
Reduced --> |Yes| NoAnim["shouldAnimate = false"]
Reduced --> |No| Bot{"Lighthouse/Headless?"}
Bot --> |Yes| NoAnim
Bot --> |No| Animate["shouldAnimate = true"]
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)

### SSR-Safe Detection
Detects ReactSnap pre-rendering to avoid redundant client-side evaluations.

**Section sources**
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)

### Performance Monitoring (Web Vitals + Long Tasks)
Tracks Core Web Vitals (2026) and long tasks, with optional analytics sampling and production toggles.

```mermaid
sequenceDiagram
participant Hook as "usePerformanceMonitoring"
participant WV as "web-vitals"
participant Obs as "PerformanceObserver"
participant PostHog as "Analytics"
participant Sentry as "Sentry"
Hook->>WV : Import and register LCP/FCP/CLS/INP/TTFB
WV-->>Hook : Metric callbacks
Hook->>PostHog : Sampled capture
Hook->>Obs : Observe longtask entries (>50ms)
Obs-->>Hook : Long task events
Hook->>PostHog : Sampled capture
Hook->>Sentry : Tracing/replays (via Astro config)
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L14)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L17-L24)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L15-L47)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)

### FPS Monitoring Overlay
Measures FPS and average FPS per second, with a developer overlay and query/localStorage controls.

```mermaid
flowchart TD
Start(["useFPS"]) --> FrameLoop["useFrame loop"]
FrameLoop --> Delta["Measure delta time"]
Delta --> Update["Update fps and rolling average"]
Update --> Render["FPSMonitor overlay"]
Render --> Toggle["Query param/localStorage toggle"]
```

**Diagram sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)

### Sentry Integration
Client-side and server-side Sentry initialization with performance tracing and replays.

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L17-L24)

### Bundle Optimization and Visualization
Astro configuration enables bundle visualization and SSR exclusions for libraries requiring Node APIs.

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L27-L39)
- [stats.html](file://frontend-astro/dist/stats.html#L1-L800)

## Dependency Analysis
Key dependencies and integrations:
- Astro Cloudflare adapter for edge deployment
- Sentry Astro integration for client-side performance monitoring
- Rollup visualizer for bundle analysis
- web-vitals for Core Web Vitals tracking
- React Three Fiber for GPU-accelerated 3D rendering

```mermaid
graph LR
AC["astro.config.mjs"] --> CF["@astrojs/cloudflare"]
AC --> SEN["@sentry/astro"]
AC --> VIS["rollup-plugin-visualizer"]
PM["usePerformanceMonitoring.js"] --> WV["web-vitals"]
FM["FPSMonitor.jsx"] --> R3F["@react-three/fiber"]
AC --> PKG["package.json"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L3-L39)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L2)
- [package.json](file://frontend-astro/package.json#L11-L71)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)

## Performance Considerations
- Device capability gating: Use thresholds for CPU cores, memory, and network quality to selectively enable animations and GPU features.
- Animation preferences: Respect reduced motion and bot environments to avoid heavy animations.
- SSR pre-rendering: Avoid client-side evaluation during SSR and ReactSnap pre-rendering.
- Web Vitals monitoring: Track LCP, FCP, CLS, INP, and TTFB; sample long tasks to identify main-thread bottlenecks.
- FPS monitoring: Use the FPS overlay to validate GPU-accelerated rendering performance.
- Edge deployment: Leverage Cloudflare Workers for low-latency delivery and improved caching.
- Bundle analysis: Inspect the generated bundle visualization to identify oversized modules and optimize code splitting.
- Sentry performance: Capture traces and replays to correlate performance drops with user sessions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Poor Web Vitals:
  - Investigate long tasks (>50ms) reported by the monitoring hook.
  - Reduce heavy synchronous work on the main thread.
  - Defer non-critical work using microtasks or requestIdleCallback patterns.
- Low FPS:
  - Verify WebGL availability and fallback gracefully if unsupported.
  - Reduce draw calls and shader complexity in 3D scenes.
  - Use the FPS overlay to confirm improvements after optimization.
- Gating issues:
  - Confirm thresholds for cores, memory, and network quality.
  - Use forced capability flags for testing low/high scenarios.
- Sentry anomalies:
  - Review client-side traces and replays for correlation with performance drops.
  - Adjust sampling rates to balance observability and overhead.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L14)

## Conclusion
The portfolio’s performance-first architecture combines runtime device capability detection, animation preference respect, SSR-aware logic, Web Vitals monitoring, FPS tracking, and Sentry observability. Together with edge deployment and bundle visualization, this stack enables robust performance across diverse devices and network conditions while maintaining a high-quality user experience.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples
- Measuring Web Vitals:
  - Initialize the monitoring hook and observe LCP/FCP/CLS/INP/TTFB.
  - Use sampled analytics capture to avoid noise.
- Identifying bottlenecks:
  - Filter long tasks (>50ms) from the observer and investigate causes.
  - Use the FPS overlay to validate GPU rendering performance.
- Optimization implementation:
  - Adjust gating thresholds to disable heavy features on constrained devices.
  - Split bundles and defer non-critical resources.
  - Use Sentry traces to pinpoint regressions post-deploy.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L27-L39)