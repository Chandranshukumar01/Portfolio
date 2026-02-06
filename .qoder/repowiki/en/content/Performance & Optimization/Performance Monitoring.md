# Performance Monitoring

<cite>
**Referenced Files in This Document**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [package.json](file://frontend-astro/package.json)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)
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
This document describes the performance monitoring system implemented in the frontend-astro project. It focuses on real-time performance tracking and optimization, covering:
- Frame rate monitoring (FPS) for interactive 3D scenes
- Core Web Vitals measurement and reporting (LCP, FID, CLS, INP, TTFB)
- Long task detection and reporting
- Threshold-based capability gating for animations and advanced features
- Practical visualization patterns for performance metrics
- Integration with browser performance APIs and analytics
- Profiling techniques and continuous improvement strategies

## Project Structure
The performance monitoring system spans several modules:
- Hooks for performance telemetry and capability gating
- A real-time FPS monitor for 3D scenes
- Utility helpers for SSR-safe browser checks
- UI components for displaying performance metrics
- Build configuration integrating Sentry and bundle visualization

```mermaid
graph TB
subgraph "Hooks"
PM["usePerformanceMonitoring.js"]
PG["usePerformanceGate.js"]
AP["useAnimationPreference.js"]
RS["useIsReactSnap.js"]
end
subgraph "Components"
FPS["FPSMonitor.jsx"]
PMetrics["ProjectMetrics.jsx"]
end
subgraph "Utilities"
SSR["ssrSafe.js"]
end
subgraph "Build & Config"
ASTRO["astro.config.mjs"]
PKG["package.json"]
end
PM --> |"Imports"| WV["web-vitals"]
PM --> |"Analytics"| PH["posthog"]
PM --> |"Long Tasks"| OBS["PerformanceObserver"]
PG --> AP
PG --> RS
PG --> SSR
FPS --> RF["@react-three/fiber useFrame"]
ASTRO --> SENTRY["@sentry/astro"]
ASTRO --> VIS["rollup-plugin-visualizer"]
PKG --> |"Dependencies"| WV
PKG --> |"Dependencies"| SENTRY
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)

## Core Components
- usePerformanceMonitoring: Real-time Core Web Vitals tracking, long task observation, and analytics sampling.
- FPSMonitor: Real-time FPS and average FPS display for 3D scenes with toggle controls.
- usePerformanceGate: Capability gate evaluating CPU cores, memory, network, reduced motion, and save data to decide whether to enable animations or advanced features.
- useAnimationPreference: Detects reduced motion preferences and Lighthouse/bot environments.
- ssrSafe utilities: SSR-safe wrappers for browser APIs to avoid hydration mismatches.
- ProjectMetrics: UI component to present performance-oriented metrics for marketing/recruiter-facing dashboards.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)

## Architecture Overview
The system integrates browser performance APIs with React hooks and analytics. It distinguishes between:
- Core Web Vitals telemetry (loaded dynamically to minimize bundle cost)
- Long task detection via PerformanceObserver
- Capability gating for animations and advanced features
- Real-time FPS monitoring for 3D scenes
- Optional production telemetry and sampling

```mermaid
sequenceDiagram
participant App as "App"
participant PMH as "usePerformanceMonitoring"
participant WV as "web-vitals"
participant PO as "PerformanceObserver"
participant PH as "posthog"
App->>PMH : Initialize hook
PMH->>WV : Import onCLS/onFCP/onLCP/onINP/onTTFB
WV-->>PMH : Register callbacks
loop On metric update
WV-->>PMH : metric{name, value, rating, delta}
PMH->>PH : capture("web_vital", payload) [sampled]
end
PMH->>PO : Observe(entryTypes=['longtask'])
loop On long task
PO-->>PMH : entry{duration, startTime}
PMH->>PH : capture("long_task", payload) [sampled]
end
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

## Detailed Component Analysis

### usePerformanceMonitoring Hook
Responsibilities:
- Dynamically imports Core Web Vitals observers and registers callbacks.
- Logs metrics to console with color-coded ratings.
- Sends sampled metrics to analytics (e.g., PostHog) to avoid noise.
- Detects and reports long tasks blocking the main thread (>50 ms).
- Respects development/production toggles and an opt-in flag for production telemetry.

Key behaviors:
- Conditional loading of web-vitals to keep initial bundle small.
- Sampling reduces event volume while preserving signal.
- Long task warnings help identify jank-prone interactions.
- Cleanup disconnects observers on unmount.

```mermaid
flowchart TD
Start(["Hook Init"]) --> CheckEnv["Check logToConsole and enableInProduction"]
CheckEnv --> |Skip| End(["Exit"])
CheckEnv --> |Proceed| LoadWV["Dynamically import web-vitals"]
LoadWV --> Register["Register LCP/FCP/CLS/INP/TTFB observers"]
Register --> ObserveLong["Setup PerformanceObserver('longtask')"]
ObserveLong --> Loop{"On metric/update"}
Loop --> |Core Web Vitals| Log["Console log with rating"]
Log --> Sample["Sample to analytics"]
Sample --> Loop
Loop --> |Long Task > 50ms| Warn["Console warn + sample analytics"]
Warn --> Loop
Loop --> Cleanup["Disconnect observers on unmount"]
Cleanup --> End
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

### FPSMonitor Component and useFPS Hook
Responsibilities:
- Measures instantaneous FPS and a 1-second rolling average for smoothness.
- Provides a real-time overlay with color-coded status and hide controls.
- Toggle visibility via URL query parameter or persisted localStorage.

Implementation highlights:
- Uses React Three Fiber’s useFrame to increment counters per frame.
- Calculates FPS every 1000 ms and maintains a fixed-size history for average.
- Color/status mapping helps quickly assess scene performance.

```mermaid
flowchart TD
Enter(["useFrame callback"]) --> Inc["Increment frameCount"]
Inc --> Delta["Compute delta from lastTime"]
Delta --> |>= 1000ms| Calc["currentFps = frames * 1000 / delta"]
Calc --> Update["Set fps and push to history"]
Update --> Avg["Compute average from history"]
Avg --> SetAvg["Set averageFps"]
SetAvg --> Reset["Reset counters and lastTime"]
Delta --> |< 1000ms| Wait["Wait for next frame"]
Reset --> Enter
Wait --> Enter
```

**Diagram sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

### usePerformanceGate Hook
Responsibilities:
- Evaluates device and connection capabilities to gate animations and advanced features.
- Considers reduced motion, save data mode, CPU cores, memory, and effective connection type.
- Supports forced capability overrides via URL query parameter for testing.

Decision logic:
- If reduced motion or save data is enabled, gate fails.
- Forced capability override via query parameter takes precedence.
- Otherwise, requires minimum CPU cores and acceptable network type.

```mermaid
flowchart TD
Start(["Evaluate Gate"]) --> SSRCheck{"SSR or ReactSnap?"}
SSRCheck --> |Yes| Done["Default to not meeting threshold"]
SSRCheck --> |No| Gather["Gather system metrics"]
Gather --> Reduced{"Reduced motion or SaveData?"}
Reduced --> |Yes| Fail["Return false"]
Reduced --> |No| Force{"Force capability set?"}
Force --> |low| Fail
Force --> |high| Pass["Return true"]
Force --> |none| Thresholds["Compare cores/memory/network"]
Thresholds --> |Meets| Pass
Thresholds --> |Does not meet| Fail
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

### ProjectMetrics Component
Purpose:
- Presents performance-oriented metrics in a visually appealing grid layout.
- Useful for highlighting real-world impact (users, performance score, uptime, load time) to stakeholders.

Features:
- Icons and labels for quick comprehension.
- Optional extra metrics (business impact, conversion) if provided.

**Section sources**
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)

## Dependency Analysis
- Analytics integration: The performance monitoring hook conditionally sends metrics to analytics when available, reducing noise via sampling.
- Browser APIs: Uses PerformanceObserver for long tasks and web-vitals for Core Web Vitals.
- SSR safety: Hooks and utilities avoid direct browser access during SSR to prevent hydration mismatches.
- Build tooling: Sentry client-side instrumentation and bundle visualization aid performance profiling.

```mermaid
graph LR
PMH["usePerformanceMonitoring.js"] --> WV["web-vitals"]
PMH --> PH["posthog"]
PMH --> PO["PerformanceObserver"]
PG["usePerformanceGate.js"] --> AP["useAnimationPreference.js"]
PG --> RS["useIsReactSnap.js"]
PG --> SSR["ssrSafe.js"]
ASTRO["astro.config.mjs"] --> SENTRY["@sentry/astro"]
PKG["package.json"] --> WV
PKG --> SENTRY
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)

## Performance Considerations
- Sampling analytics: Reduces overhead and noise by probabilistically sending metrics.
- Dynamic imports: Core Web Vitals are imported only when needed, minimizing initial load.
- Observer lifecycle: Disconnects observers on unmount to prevent leaks.
- FPS averaging: Maintains a bounded history to balance responsiveness and stability.
- Capability gating: Prevents enabling heavy animations on constrained devices.
- Bundle visualization: Build-time plugin generates stats for identifying large dependencies.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Metrics not appearing in production:
  - Ensure the production telemetry flag is enabled in the hook configuration.
  - Verify analytics library availability and sampling thresholds.
- Long task warnings not firing:
  - Confirm PerformanceObserver is supported and not blocked.
  - Check that long tasks exceed the 50 ms threshold consistently.
- FPS monitor not visible:
  - Append the appropriate query parameter or toggle via the component’s hide action.
  - Confirm the overlay is not hidden by CSS or z-index stacking.
- Capability gate unexpectedly failing:
  - Review reduced motion and save data conditions.
  - Validate device metrics (cores, memory) and effective connection type.
  - Use the forced capability query parameter for testing.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)

## Conclusion
The performance monitoring system combines real-time FPS tracking, Core Web Vitals telemetry, long task detection, and capability-based gating to deliver a robust, production-ready solution. It emphasizes observability, sampling, and SSR safety while providing practical UI components for performance communication. Together with build-time profiling and analytics integration, it supports continuous performance improvement and informed optimization decisions.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Patterns
- Real-time FPS overlay:
  - Toggle visibility via URL parameter or local storage.
  - Use color-coded status to quickly identify performance degradation.
- Benchmark comparison:
  - Compare average FPS across scenes or device categories.
  - Track changes after optimization iterations.
- Optimization impact measurement:
  - Correlate Core Web Vitals improvements with user-visible changes.
  - Use capability gating to validate that animations remain smooth under constraints.
- Third-party integration:
  - Extend analytics capture to include custom dimensions (device class, connection type).
  - Export metrics to external monitoring dashboards via existing analytics hooks.

[No sources needed since this section provides general guidance]