# Performance Monitoring & Metrics

<cite>
**Referenced Files in This Document**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md)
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
This document explains the performance monitoring and metrics collection system implemented in the frontend Astro project. It focuses on Web Vitals tracking, long task monitoring, device capability detection, performance gating, FPS tracking for 3D scenes, and practical workflows for analysis, optimization, and alerting. It also outlines how to extend the system and maintain optimal user experience across diverse devices and network conditions.

## Project Structure
The performance monitoring stack is primarily implemented in the frontend Astro application:
- Hooks for performance telemetry and gating
- A real-time FPS monitor for 3D scenes
- A metrics display component for project KPIs
- Documentation artifacts that guide optimization and benchmarking

```mermaid
graph TB
subgraph "Frontend Hooks"
PM["usePerformanceMonitoring.js"]
PG["usePerformanceGate.js"]
AP["useAnimationPreference.js"]
RS["useIsReactSnap.js"]
end
subgraph "Components"
FPS["FPSMonitor.jsx"]
PMET["ProjectMetrics.jsx"]
end
subgraph "Docs"
PR["PERFORMANCE_RESEARCH.md"]
LA["LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md"]
end
PM --> |"Tracks Web Vitals"| PMET
PG --> |"Evaluates device capabilities"| PMET
FPS --> |"Visual FPS overlay"| PMET
PR --> |"Guides optimizations"| PM
PR --> |"Guides optimizations"| PG
LA --> |"Provides benchmarks"| PM
LA --> |"Provides benchmarks"| PG
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)

## Core Components
- Web Vitals and long task monitoring hook: Tracks Core Web Vitals (LCP, FCP, CLS, INP, TTFB) and logs long tasks > 50 ms. Integrates with analytics via sampling to avoid noise.
- Performance gate hook: Evaluates device capability (CPU cores, memory, effective connection type, WebGL support, Save Data) and reduced motion preferences to decide whether advanced animations should run.
- Animation preference detector: Detects user reduced motion preference and bot environments to adjust behavior.
- ReactSnap safety: Detects SSR pre-rendering to avoid unnecessary computation.
- FPS monitor: Measures instantaneous and average FPS in 3D scenes and displays a color-coded overlay for quick diagnostics.
- Project metrics: Displays key performance KPIs (users, performance score, uptime, load time) for stakeholder visibility.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)

## Architecture Overview
The performance system combines client-side telemetry, device capability checks, and visual diagnostics. It integrates with analytics for sampling-based reporting and leverages documentation-driven insights for optimization.

```mermaid
sequenceDiagram
participant App as "App"
participant PM as "usePerformanceMonitoring"
participant WV as "web-vitals"
participant Obs as "PerformanceObserver"
participant PostHog as "Analytics"
App->>PM : Initialize hook
PM->>WV : Import onCLS/onFCP/onLCP/onINP/onTTFB
WV-->>PM : Callbacks registered
PM->>Obs : Observe "longtask" entries
Obs-->>PM : Long task events (>50ms)
PM->>PostHog : Sampled capture("web_vital"/"long_task")
PM-->>App : Console logs and warnings
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

## Detailed Component Analysis

### Web Vitals and Long Task Monitoring Hook
- Responsibilities:
  - Dynamically imports Web Vitals library and registers callbacks for LCP, FCP, CLS, INP, and TTFB.
  - Observes long tasks and warns on durations exceeding 50 ms.
  - Logs metrics to console with color-coded ratings and sends sampled events to analytics.
  - Respects environment flags to enable/disable in production.
- Sampling and analytics:
  - Uses random sampling to limit event volume for long tasks and Web Vitals.
  - Sends structured payloads with metric name, value, rating, and delta.
- Error handling:
  - Gracefully handles missing web-vitals module in development and avoids noisy logs in production unless enabled.

```mermaid
flowchart TD
Start(["Hook mounted"]) --> CheckEnv["Check NODE_ENV and enable flags"]
CheckEnv --> |Disabled| Exit["Do nothing"]
CheckEnv --> |Enabled| LoadWV["Dynamically import web-vitals"]
LoadWV --> Register["Register onLCP/onFCP/onCLS/onINP/onTTFB"]
Register --> ObserveLT["Setup PerformanceObserver for 'longtask'"]
ObserveLT --> Loop{"Entry duration > 50ms?"}
Loop --> |Yes| Warn["Log warning and sample-capture to analytics"]
Loop --> |No| Idle["Wait for next entry"]
Warn --> Idle
Idle --> Loop
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

### Performance Gate Evaluation
- Purpose: Decide whether advanced animations and resource-intensive features should run based on device capability and user preferences.
- Inputs:
  - Reduced motion and bot detection from animation preference hook.
  - SSR/ReactSnap detection to short-circuit evaluation.
  - Device metrics: CPU cores, memory, effective connection type, WebGL availability, Save Data mode.
  - Optional forced capability override via URL parameter for testing.
- Logic:
  - If reduced motion or Save Data is enabled, gate fails.
  - If forced capability is low/high, gate returns false/true accordingly.
  - Otherwise, gate evaluates thresholds: minimum CPU cores, memory, and acceptable network types.
- Output:
  - Boolean indicating whether to enable advanced features, plus loading state and collected metrics.

```mermaid
flowchart TD
S(["Evaluate gate"]) --> SSR{"SSR or ReactSnap?"}
SSR --> |Yes| Done["Return default (fail-safe)"]
SSR --> |No| ReadParams["Read URL param 'e2eForceCapability'"]
ReadParams --> ReadMetrics["Collect system metrics"]
ReadMetrics --> PrefSave{"Reduced motion or Save Data?"}
PrefSave --> |Yes| Fail["Return false"]
PrefSave --> |No| Forced{"Force capability set?"}
Forced --> |low| Fail
Forced --> |high| Pass["Return true"]
Forced --> |none| Thresholds["Compare cores/memory/network to thresholds"]
Thresholds --> |Meets| Pass
Thresholds --> |Does not meet| Fail
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

### Animation Preference Detection
- Detects user’s reduced motion preference and bot environments.
- Provides a convenience flag to decide whether animations should run.
- SSR-safe defaults ensure predictable behavior during server-side rendering.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)

### ReactSnap Safety
- Detects when the app is running inside a pre-rendering environment to avoid unnecessary computations.

**Section sources**
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)

### FPS Monitor for 3D Scenes
- Measures instantaneous and average FPS over a sliding window and displays a color-coded overlay.
- Toggleable via URL parameter or persisted local storage.
- Useful for real-time performance analysis in interactive 3D scenes.

```mermaid
sequenceDiagram
participant Scene as "3D Scene"
participant Hook as "useFPS"
participant UI as "FPSMonitor"
Scene->>Hook : useFrame callback
Hook->>Hook : Compute delta and frame count
Hook->>UI : Update fps and averageFps
UI->>UI : Render overlay with color/status
UI->>UI : Toggle visibility via URL/localStorage
```

**Diagram sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

### Project Metrics Display
- Presents key performance KPIs for stakeholders, including users, performance score, uptime, and load time.
- Supports optional business impact and conversion metrics.

**Section sources**
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)

## Dependency Analysis
- Hook-to-hook dependencies:
  - usePerformanceGate depends on useAnimationPreference and useIsReactSnap for SSR-awareness and reduced motion detection.
- Hook-to-library dependencies:
  - usePerformanceMonitoring dynamically imports web-vitals and uses PerformanceObserver APIs.
- Component dependencies:
  - FPSMonitor relies on @react-three/fiber for frame callbacks.
- Documentation dependencies:
  - Optimization strategies and thresholds are guided by PERFORMANCE_RESEARCH.md and validated against LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md.

```mermaid
graph LR
AP["useAnimationPreference.js"] --> PG["usePerformanceGate.js"]
RS["useIsReactSnap.js"] --> PG
PM["usePerformanceMonitoring.js"] --> |imports| WV["web-vitals"]
PM --> |uses| PO["PerformanceObserver"]
FPS["FPSMonitor.jsx"] --> RF["@react-three/fiber"]
PR["PERFORMANCE_RESEARCH.md"] --> PM
PR --> PG
LA["LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md"] --> PM
LA --> PG
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)

## Performance Considerations
- Web Vitals targets and thresholds:
  - LCP target: < 2.6s; current observations indicate render delay from hero text.
  - FCP target: < 1.8s; recent runs show variability.
  - CLS target: < 0.1; one run spiked to 0.798.
  - TBT target: < 0.2s; current runs exceed budget.
  - INP is tracked as part of Core Web Vitals for 2026.
- Long task mitigation:
  - Defer heavy work after first paint and idle periods.
  - Split initialization into smaller chunks and avoid synchronous main-thread work.
- Analytics sampling:
  - Use sampling to reduce event volume while preserving signal quality.
- Device capability gating:
  - Apply thresholds for CPU cores, memory, and network type to avoid degraded experiences.
- Real-time FPS monitoring:
  - Use FPSMonitor to identify frame drops and optimize scene complexity or batching.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Web Vitals not reported:
  - Verify environment flags allow production telemetry and that web-vitals import succeeds.
  - Confirm analytics SDK is initialized and sampling is configured.
- Long tasks overwhelming logs:
  - Adjust sampling rates or filter by duration thresholds.
- Performance gate always fails:
  - Check reduced motion and Save Data settings; inspect URL parameter overrides.
  - Review device metrics collection and thresholds.
- FPS overlay not visible:
  - Toggle via URL parameter or local storage; ensure component is rendered in the scene.
- Lighthouse budget failures:
  - Investigate CLS spikes and layout shifts; reduce render delay for hero content; defer non-critical work.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)

## Conclusion
The performance monitoring system integrates Web Vitals tracking, long task detection, device capability evaluation, and real-time FPS diagnostics. By combining documented optimization strategies with sampling-based analytics and gating logic, the system supports proactive performance management and maintains a strong user experience across varied devices and network conditions.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Workflows
- Web Vitals analysis:
  - Use the hook to capture LCP, FCP, CLS, INP, and TTFB; review console logs and analytics events.
  - Focus on reducing render delays for hero content and deferring non-critical work.
- Long task identification:
  - Filter captured long tasks by duration and source; refactor synchronous operations into micro-tasks.
- Performance gate decisions:
  - Evaluate CPU cores, memory, and network type; disable advanced animations when thresholds are not met.
- FPS tuning:
  - Monitor FPS overlay during interactive sessions; simplify geometry, reduce shader complexity, or lower resolution textures.
- Benchmarking:
  - Compare metrics against Lighthouse budgets; iterate and re-run audits to validate improvements.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)