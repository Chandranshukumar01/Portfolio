# Performance Patterns

<cite>
**Referenced Files in This Document**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx)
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
This document explains the performance patterns and optimization strategies implemented in the frontend-astro application. It focuses on:
- Performance monitoring: Core Web Vitals tracking, long task observation, and FPS measurement for 3D scenes
- Device capability detection: CPU cores, memory, network conditions, and WebGL support
- Automatic feature gating: A performance gate that decides whether heavy features (like animated Lottie content) can safely render
- Integration with component rendering and fallback strategies for lower-end devices
- The relationship between performance patterns and the zero-hydration architecture

## Project Structure
The performance system is organized around small, composable React hooks and lightweight components:
- Hooks for performance monitoring, animation preferences, and SSR safety
- Feature gating logic encapsulated in a single hook
- UI overlays for FPS monitoring and gate status
- Optimized components for images and Lottie animations

```mermaid
graph TB
subgraph "Hooks"
UPG["usePerformanceGate.js"]
UPM["usePerformanceMonitoring.js"]
UAP["useAnimationPreference.js"]
URN["useIsReactSnap.js"]
end
subgraph "Components"
FL["FPSMonitor.jsx"]
GL["GatedLottie.jsx"]
LC["LottieCanvas.jsx"]
OI["OptimizedImage.jsx"]
GT["GateTest.jsx"]
end
UPM --> |"Web Vitals & Long Tasks"| UPM
UPG --> |"SSR-safe, metrics, thresholds"| UPG
UAP --> |"reduced motion, bot detection"| UAP
URN --> |"SSR detection"| URN
GL --> UPG
GL --> LC
FL --> |"3D scene FPS"| FL
GT --> UPG
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L36)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L162)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L4-L23)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L1-L42)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L1-L166)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L1-L26)

## Core Components
- usePerformanceGate: Computes a performance gate decision based on device capabilities, network conditions, animation preferences, and SSR context. Returns isLoading, meetsThreshold, and systemMetrics.
- usePerformanceMonitoring: Observes Core Web Vitals (LCP, FCP, CLS, INP, TTFB) and long tasks, logs metrics, and optionally sends analytics.
- FPSMonitor: Measures and displays instantaneous and average FPS in 3D scenes using React Three Fiber’s useFrame.
- GatedLottie: Renders animated Lottie content only when the performance gate passes; otherwise renders a static fallback.
- OptimizedImage: Provides lazy-loading, blur placeholders, responsive srcset, and CLS prevention for images.
- GateTest: Debug overlay showing the current gate decision and raw system metrics.

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L162)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L4-L23)

## Architecture Overview
The performance architecture follows a layered pattern:
- Detection and SSR safety: Hooks detect reduced motion, SSR/ReactSnap environments, and compute a gate decision
- Capability evaluation: Metrics are gathered (CPU cores, memory, network, WebGL) and compared against thresholds
- Rendering policy: Components gate heavy features behind the performance gate; lighter alternatives serve as fallbacks
- Observability: Core Web Vitals and long tasks are monitored; FPS overlays assist in 3D scene tuning

```mermaid
sequenceDiagram
participant Hook as "usePerformanceGate"
participant Pref as "useAnimationPreference"
participant Snap as "useIsReactSnap"
participant Metrics as "System Metrics"
participant Gate as "Gate Decision"
Hook->>Snap : Check SSR/ReactSnap
Hook->>Pref : Get shouldAnimate
Hook->>Hook : Compute initial state (loading vs done)
Hook->>Metrics : Collect cores/memory/network/WebGL
Metrics-->>Hook : System metrics
Hook->>Gate : Evaluate thresholds
Gate-->>Hook : meetsThreshold
Hook-->>Hook : Update state (isLoading=false, metrics, decision)
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)

## Detailed Component Analysis

### Performance Gate Implementation
The performance gate evaluates:
- Animation preferences: Reduced motion and bot environments disable heavy visuals
- Forced capability mode: URL param allows overriding gate decision for testing
- Hardware: Minimum CPU cores threshold
- Memory: Minimum RAM threshold (soft pass if unknown)
- Network: Disables on slow/slow-2g networks
- WebGL: Ensures GPU acceleration support

```mermaid
flowchart TD
Start(["Compute Gate"]) --> CheckSSR["SSR/ReactSnap?"]
CheckSSR --> |Yes| SSRDone["Return default (disabled)"]
CheckSSR --> |No| Gather["Gather metrics:<br/>cores, memory, network, WebGL"]
Gather --> Pref["shouldAnimate?"]
Pref --> |False| Disable["Disable heavy features"]
Pref --> |True| Forced["Force capability override?"]
Forced --> |low| Disable
Forced --> |high| Enable["Enable heavy features"]
Forced --> |none| Thresholds["Evaluate thresholds"]
Thresholds --> |Fail| Disable
Thresholds --> |Pass| Enable
SSRDone --> End(["Done"])
Disable --> End
Enable --> End
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)

Key behaviors:
- Initial state is loading when not SSR/ReactSnap; becomes disabled by default until metrics are evaluated
- Thresholds include CPU cores, memory, and network effective type
- WebGL is probed via canvas context creation
- Optional URL param forces capability low/high for testing

Integration with components:
- GatedLottie reads meetsThreshold and conditionally renders a Lottie animation or a static fallback
- GateTest displays the current decision and raw metrics for debugging

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L4-L23)

### Performance Monitoring Hooks
The monitoring hook tracks Core Web Vitals and long tasks:
- Core Web Vitals: LCP, FCP, CLS, INP, TTFB
- Long tasks: Heuristic threshold (>50ms) with sampling to avoid noise
- Analytics: Optional PostHog capture with sampling
- Console logging: Color-coded ratings and warnings for poor metrics

```mermaid
sequenceDiagram
participant Hook as "usePerformanceMonitoring"
participant WV as "web-vitals"
participant Obs as "PerformanceObserver"
participant PH as "PostHog"
Hook->>WV : Import on mount
WV-->>Hook : onLCP/onFCP/onCLS/onINP/onTTFB callbacks
Hook->>Hook : logMetric(name, value, rating, delta)
Hook->>Obs : Observe longtask entries
Obs-->>Hook : Long task entries (>50ms)
Hook->>PH : Optional capture with sampling
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L131-L138)

Operational notes:
- Sampling reduces analytics volume; console logging is controlled by environment and options
- Long task monitoring is optional and can be enabled in production via configuration

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L15-L47)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L131-L138)

### FPS Monitoring for 3D Scenes
The FPS monitor measures instantaneous and average FPS in React Three Fiber scenes:
- Uses useFrame to count frames per second over 1-second windows
- Maintains a rolling average over a fixed history length
- Provides a visual overlay with color-coded status and hide controls

```mermaid
flowchart TD
Init["Initialize counters<br/>frameCount, lastTime, fpsHistory"] --> Loop["useFrame loop"]
Loop --> Count["Increment frameCount"]
Count --> Delta["Compute delta time"]
Delta --> Window{"Delta >= 1000ms?"}
Window --> |No| Loop
Window --> |Yes| Calc["Compute current FPS"]
Calc --> Avg["Update rolling average"]
Avg --> Reset["Reset counters"]
Reset --> Loop
```

**Diagram sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L128)

### Feature Activation and Fallback Strategies
GatedLottie demonstrates the feature activation pattern:
- Reads meetsThreshold from usePerformanceGate
- Renders a lightweight fallback (static icon placeholder) when disabled
- Renders a full Lottie animation when enabled

```mermaid
sequenceDiagram
participant Comp as "GatedLottie"
participant Gate as "usePerformanceGate"
participant Lottie as "LottieCanvas"
Comp->>Gate : Read { meetsThreshold }
alt meetsThreshold == false
Comp-->>Comp : Render fallback placeholder
else meetsThreshold == true
Comp->>Lottie : Render animated Lottie
Lottie-->>Comp : Animation lifecycle
end
```

**Diagram sources**
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L36)

Fallback strategies:
- Static placeholders for heavy animations
- Optimized images with lazy loading and blur placeholders
- Reduced motion and bot-aware rendering policies

**Section sources**
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L36)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L162)

### Relationship to Zero-Hydration Architecture
The performance patterns align with zero-hydration goals by:
- Minimizing client-side work during SSR/initial render via SSR-safe hooks and early decisions
- Deferencing heavy features until runtime metrics confirm capability
- Using lightweight fallbacks to preserve interactivity and perceived performance
- Reducing bundle and runtime overhead through selective feature activation

[No sources needed since this section synthesizes patterns without analyzing specific files]

## Dependency Analysis
The performance system exhibits low coupling and high cohesion:
- usePerformanceGate depends on useAnimationPreference and useIsReactSnap for SSR safety and user preferences
- usePerformanceMonitoring is self-contained and optionally integrates with analytics
- FPSMonitor is standalone and only depends on React Three Fiber’s useFrame
- GatedLottie depends on usePerformanceGate and LottieCanvas, forming a small, cohesive unit
- OptimizedImage is a reusable, SSR-safe component with minimal external dependencies

```mermaid
graph LR
UPM["usePerformanceMonitoring"] --> |Observes| WV["web-vitals"]
UPM --> PH["PostHog (optional)"]
UPG["usePerformanceGate"] --> UAP["useAnimationPreference"]
UPG --> URN["useIsReactSnap"]
UPG --> MET["System Metrics"]
GL["GatedLottie"] --> UPG
GL --> LC["LottieCanvas"]
FL["FPSMonitor"] --> RF["@react-three/fiber useFrame"]
OI["OptimizedImage"] --> |SSR-safe| OI
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L36)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L162)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L5-L36)
- [OptimizedImage.jsx](file://frontend-astro/src/components/OptimizedImage.jsx#L13-L162)

## Performance Considerations
- Threshold tuning: Adjust CPU core and memory thresholds based on observed device distributions
- Network sensitivity: Effective connection type and saveData mode influence feature gating
- Animation preferences: Respect reduced motion and bot environments to avoid unnecessary work
- Lazy loading and placeholders: Use OptimizedImage to prevent layout shifts and improve perceived performance
- Analytics sampling: Reduce noise and cost by sampling long task and Web Vitals events
- 3D FPS monitoring: Use FPSMonitor to guide scene complexity and quality settings

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Gate always disabled on SSR/ReactSnap: Expected behavior; initial state is disabled until client-side metrics are available
- Poor Core Web Vitals in production: Enable long task monitoring and review console warnings; adjust feature activation thresholds
- FPS drops in 3D scenes: Use FPSMonitor to validate; simplify geometries, textures, or lighting; reduce draw calls
- Lottie animations not rendering: Verify meetsThreshold and WebGL support; ensure fallback placeholder appears as intended
- Analytics not reporting: Confirm sampling rates and environment flags; verify PostHog availability

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L89-L99)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L131-L138)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L72)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L9-L15)

## Conclusion
The performance patterns establish a robust, SSR-safe mechanism to evaluate device capabilities and automatically gate heavy features. Combined with Core Web Vitals monitoring, long task detection, and FPS overlays, the system enables adaptive rendering that preserves responsiveness and user experience across diverse hardware and network conditions. These patterns align with the zero-hydration architecture by deferring expensive work until runtime and providing lightweight fallbacks during SSR.