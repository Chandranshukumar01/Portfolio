# Performance Research Studies

<cite>
**Referenced Files in This Document**
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md)
- [CURRENT_CHALLENGES.md](file://docs/CURRENT_CHALLENGES.md)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md)
- [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [README.md](file://README.md)
- [CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md)
- [PROJECT_ROADMAP.md](file://docs/archive/PROJECT_ROADMAP.md)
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
This document presents the performance research studies for the portfolio project. It explains the methodologies used to measure, analyze, and optimize performance, and documents the findings and strategies that were applied. The research focuses on:
- Performance optimization methodologies and benchmarking strategies
- Measurement techniques for Core Web Vitals and FPS
- Device capability detection and performance gating
- Hydration guard implementation and SSR safety
- Data collection processes and analysis frameworks
- Practical guidance for frontend architecture and user experience optimization

The content synthesizes findings from research documents, performance hooks, monitoring utilities, and CI guardrails to provide actionable insights for both beginners and experienced performance engineers.

## Project Structure
The performance research spans documentation, frontend hooks, monitoring utilities, and CI automation:
- Documentation drives the research questions, budgets, and verification loops
- Hooks implement device capability detection, gating, and performance monitoring
- Utilities provide SSR-safe access to browser APIs and task scheduling
- CI workflows enforce hydration and performance guardrails

```mermaid
graph TB
subgraph "Documentation"
CR["CURRENT_CHALLENGES.md"]
PR["PERFORMANCE_RESEARCH.md"]
LA["LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md"]
HF["HYDRATION_FIX_PLAN.md"]
HFW["HYDRATION_FIX_WALKTHROUGH.md"]
end
subgraph "Frontend Hooks"
UPG["usePerformanceGate.js"]
UPM["usePerformanceMonitoring.js"]
UIS["useIsReactSnap.js"]
UAP["useAnimationPreference.js"]
end
subgraph "Components"
FPM["FPSMonitor.jsx"]
end
subgraph "Utilities"
SSR["ssrSafe.js"]
TS["taskScheduler.js"]
end
subgraph "CI"
HG["hydration-guard.yml"]
end
CR --> PR
PR --> UPM
PR --> UPG
PR --> FPM
HF --> SSR
HFW --> SSR
UPG --> UAP
UPG --> UIS
UPM --> FPM
SSR --> UPG
SSR --> UPM
HG --> HF
HG --> HFW
```

**Diagram sources**
- [CURRENT_CHALLENGES.md](file://docs/CURRENT_CHALLENGES.md#L1-L222)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L1-L183)
- [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md#L1-L41)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [CURRENT_CHALLENGES.md](file://docs/CURRENT_CHALLENGES.md#L1-L222)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L1-L282)
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L1-L183)
- [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md#L1-L41)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

## Core Components
This section outlines the core performance research components and their roles:
- Device capability detection and gating: evaluates hardware concurrency, memory, network, reduced motion, and save-data preferences to decide whether to enable heavy features
- Performance monitoring: instruments Core Web Vitals (including INP) and long tasks for observability
- FPS tracking: measures and displays real-time FPS for 3D scenes
- SSR-safe utilities: centralize access to browser-only APIs to prevent hydration mismatches
- Task scheduling: spreads heavy work across time slices to improve INP and reduce long tasks
- CI guardrails: automated hydration and performance checks on pushes and pull requests

Key implementation references:
- Device capability gating: [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- Performance monitoring hook: [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L84-L147)
- FPS monitor: [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- SSR-safe utilities: [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L8-L134)
- Task scheduler: [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L25-L80)
- Hydration guardrails: [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L12-L30), [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L17-L20)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L1-L183)

## Architecture Overview
The performance research architecture integrates research-driven budgets, automated CI checks, and runtime instrumentation:
- Research budgets define targets for LCP, TBT, FCP, CLS, and INP
- CI workflows enforce hydration and performance assertions
- Runtime hooks and utilities detect capabilities, gate features, and monitor performance
- Documentation anchors the methodology and verification loop

```mermaid
graph TB
Budget["Research Budgets<br/>LCP ≤ 2.6s, TBT ≤ 200ms, FCP ≤ 1.8s, CLS ≤ 0.1, INP target"] --> CI["CI Assertions<br/>LHCI autorun"]
CI --> Hydration["Hydration Guard<br/>Playwright + SSR checks"]
CI --> Metrics["Core Web Vitals<br/>LCP, INP, CLS, FCP, TBT"]
Metrics --> Monitor["usePerformanceMonitoring.js"]
Gate["usePerformanceGate.js"] --> Features["Gated Features<br/>3D, Lottie, Animations"]
SSR["ssrSafe.js"] --> Hydration
Tasks["taskScheduler.js"] --> Monitor
Docs["CURRENT_CHALLENGES.md<br/>PERFORMANCE_RESEARCH.md"] --> Budget
Docs --> Gate
Docs --> SSR
```

**Diagram sources**
- [CURRENT_CHALLENGES.md](file://docs/CURRENT_CHALLENGES.md#L51-L61)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L218-L223)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L84-L147)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [CURRENT_CHALLENGES.md](file://docs/CURRENT_CHALLENGES.md#L51-L61)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L218-L223)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L84-L147)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

## Detailed Component Analysis

### Performance Monitoring and Core Web Vitals
The monitoring system instruments Core Web Vitals and long tasks to guide optimization:
- Loads web-vitals dynamically and registers observers for LCP, FCP, CLS, INP, and TTFB
- Logs metrics to the console with color-coded ratings and samples to analytics
- Observes long tasks (>50 ms) and reports them with sampling
- Provides options to enable/disable logging and long task reporting, including production gating

```mermaid
sequenceDiagram
participant App as "App Root"
participant Hook as "usePerformanceMonitoring.js"
participant WV as "web-vitals"
participant Obs as "PerformanceObserver"
App->>Hook : initialize hook
Hook->>WV : dynamic import("web-vitals")
WV-->>Hook : onLCP/onFCP/onCLS/onINP/onTTFB
Hook->>Obs : observe longtask entries
Obs-->>Hook : long task entries (>50ms)
Hook->>Hook : logMetric() and sample analytics
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L84-L147)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L218-L223)

### Device Capability Detection and Performance Gating
The gating mechanism evaluates device capabilities and user/system preferences to decide whether to enable heavy features:
- Reads hardware concurrency, device memory, effective connection type, and save-data
- Respects reduced motion and Lighthouse/bot environments
- Supports forced capability overrides via query parameters for testing
- Integrates with animation preference detection and ReactSnap awareness

```mermaid
flowchart TD
Start(["Initialize usePerformanceGate"]) --> SSRCheck{"SSR or ReactSnap?"}
SSRCheck --> |Yes| Defaults["Set meetsThreshold=false<br/>isLoading=false"]
SSRCheck --> |No| ReadParams["Read e2eForceCapability"]
ReadParams --> Forced{"forced low/high?"}
Forced --> |low| GateFalse["meetsThreshold=false"]
Forced --> |high| GateTrue["meetsThreshold=true"]
Forced --> |none| ReadMetrics["Get system metrics"]
ReadMetrics --> Evaluate["Evaluate thresholds:<br/>cores≥6,<br/>memory≥4GB,<br/>non-2g,<br/>!saveData,<br/>!reduced motion"]
Evaluate --> GateResult{"meets all?"}
GateResult --> |Yes| TruePath["meetsThreshold=true"]
GateResult --> |No| FalsePath["meetsThreshold=false"]
Defaults --> End(["Return state"])
GateFalse --> End
GateTrue --> End
TruePath --> End
FalsePath --> End
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L53-L58)

### FPS Tracking System for 3D Scenes
The FPS monitor measures instantaneous and average FPS and provides a visual overlay:
- Uses React Three Fiber’s useFrame to track frame timing
- Maintains a rolling history for average FPS calculation
- Provides a toggle overlay with color-coded status and persistence via localStorage

```mermaid
sequenceDiagram
participant Scene as "3D Scene"
participant Hook as "useFPS (FPSMonitor.jsx)"
participant UI as "FPSOverlay"
Scene->>Hook : useFrame(callback)
Hook->>Hook : compute delta and FPS
Hook->>Hook : update history and average
Hook-->>UI : {fps, averageFps}
UI->>UI : render overlay with status
```

**Diagram sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L128)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

### SSR Safety and Hydration Guard Implementation
Hydration mismatches are prevented by guarding browser-only APIs and ensuring deterministic initial renders:
- Centralized SSR-safe utilities wrap window, document, navigator, localStorage, and matchMedia
- Hooks and components defer client-only logic to useEffect
- CI hydration guard runs Playwright tests to detect hydration errors

```mermaid
flowchart TD
Render["Initial Render"] --> GuardCheck{"Access to browser-only API?"}
GuardCheck --> |Yes| Defer["Defer to useEffect<br/>or use SSR-safe utility"]
GuardCheck --> |No| Proceed["Proceed normally"]
Defer --> UpdateState["Update state after hydration"]
UpdateState --> NoMismatch["No hydration mismatch"]
Proceed --> NoMismatch
```

**Diagram sources**
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L17-L20)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L36)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L34-L36)

**Section sources**
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L12-L30)
- [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md#L6-L18)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

### Task Scheduling for INP Optimization
The task scheduler breaks long-running work into smaller chunks to improve INP:
- Uses scheduler.postTask when available, falls back to requestIdleCallback or setTimeout
- Provides chunked processing with yielding between chunks
- Offers debouncing and throttling utilities for event-heavy scenarios

```mermaid
flowchart TD
Start(["scheduleHeavyTask"]) --> Native{"scheduler.postTask available?"}
Native --> |Yes| Post["postTask with priority"]
Native --> |No| Idle{"requestIdleCallback available?"}
Idle --> |Yes| IdleCall["requestIdleCallback"]
Idle --> |No| Timeout["setTimeout(0)"]
Post --> Handle["Return cancel handle"]
IdleCall --> Handle
Timeout --> Handle
```

**Diagram sources**
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L25-L46)

**Section sources**
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)

## Dependency Analysis
The performance research components depend on each other and on external systems:
- Monitoring depends on web-vitals and browser PerformanceObserver
- Gating depends on navigator APIs and animation preferences
- SSR safety depends on centralized utilities
- CI depends on LHCI and Playwright

```mermaid
graph LR
UPM["usePerformanceMonitoring.js"] --> WV["web-vitals"]
UPM --> PO["PerformanceObserver"]
UPG["usePerformanceGate.js"] --> NAV["navigator.*"]
UPG --> AP["useAnimationPreference.js"]
UPG --> RS["useIsReactSnap.js"]
SSR["ssrSafe.js"] --> UPG
SSR --> UPM
TS["taskScheduler.js"] --> UPM
HG["hydration-guard.yml"] --> HF["HYDRATION_FIX_PLAN.md"]
HG --> HFW["HYDRATION_FIX_WALKTHROUGH.md"]
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L59-L82)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L36)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L13)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L1-L183)
- [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md#L1-L41)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L1-L183)
- [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md#L1-L41)

## Performance Considerations
Practical guidance derived from research and implementation:
- Budget alignment: LCP ≤ 2.6s, TBT ≤ 200ms, FCP ≤ 1.8s, CLS ≤ 0.1, INP target < 200ms
- Measurement: Use LHCI autorun for reproducible benchmarks; instrument Core Web Vitals and long tasks
- Optimization strategies:
  - Reduce first-route hydration work and expand critical CSS for above-the-fold content
  - Defer analytics initialization to idle periods
  - Split bundles and lazy-load heavy components
  - Use task scheduling to spread long work and improve INP
- Device gating: Require adequate CPU/memory/network and respect reduced motion/save-data
- Hydration safety: Avoid non-deterministic values during render; defer client-only logic to useEffect

Concrete references:
- Budgets and verification loop: [CURRENT_CHALLENGES.md](file://docs/CURRENT_CHALLENGES.md#L51-L61), [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L218-L223)
- Analytics load-after-idle: [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L75-L112)
- Bundle composition and lazy loading: [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L161-L202)
- Hydration fixes and patterns: [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L12-L30), [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md#L6-L18)

**Section sources**
- [CURRENT_CHALLENGES.md](file://docs/CURRENT_CHALLENGES.md#L51-L61)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L75-L112)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L161-L202)
- [HYDRATION_FIX_PLAN.md](file://docs/HYDRATION_FIX_PLAN.md#L12-L30)
- [HYDRATION_FIX_WALKTHROUGH.md](file://docs/HYDRATION_FIX_WALKTHROUGH.md#L6-L18)

## Troubleshooting Guide
Common performance challenges and remedies:
- LCP dominated by render delay: focus on CSS/font timing and reduce first-route hydration work
- TBT from main-thread work: defer analytics and heavy initialization to idle periods
- Bundle composition: analyze with existing tools and avoid removing libraries without trace evidence
- Hydration mismatches: ensure deterministic initial renders and use SSR-safe utilities
- CLS spikes: investigate shifting elements in runs with instability
- Console errors: resolve React error #418 by isolating root causes

Verification and measurement references:
- Lighthouse CI assertions and variance: [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L11-L16)
- Hydration guard workflow: [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- Post-hoc investigation commands: [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L178-L187)

**Section sources**
- [LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md](file://docs/LIGHTHOUSE_AUDIT_REPORT_2026_01_28.md#L1-L112)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [PERFORMANCE_RESEARCH.md](file://docs/PERFORMANCE_RESEARCH.md#L178-L187)

## Conclusion
The performance research studies demonstrate a disciplined approach combining budgets, measurement, gating, and SSR safety. The hooks and utilities provide robust runtime instrumentation and capability-aware feature delivery, while CI guardrails ensure regressions are caught early. The documented strategies—critical CSS, deferred analytics, lazy loading, and task scheduling—yield measurable improvements in Core Web Vitals and user experience.

## Appendices
- Related documentation and roadmaps:
  - [README.md](file://README.md#L75-L112)
  - [CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L48-L73)
  - [PROJECT_ROADMAP.md](file://docs/archive/PROJECT_ROADMAP.md#L1-L40)

**Section sources**
- [README.md](file://README.md#L75-L112)
- [CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L48-L73)
- [PROJECT_ROADMAP.md](file://docs/archive/PROJECT_ROADMAP.md#L1-L40)