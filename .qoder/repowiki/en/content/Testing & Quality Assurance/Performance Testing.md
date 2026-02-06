# Performance Testing

<cite>
**Referenced Files in This Document**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)
- [test.yml](file://.github/workflows/test.yml)
- [package.json](file://frontend-astro/package.json)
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
This document defines performance testing methodologies and implementation for the portfolio project. It covers frontend performance monitoring (Core Web Vitals, long task detection, FPS tracking), device capability detection and performance gating, and testing approaches for performance-critical components such as the Skills Galaxy visualization and animation systems. It also outlines benchmarking strategies, load testing procedures, optimization validation techniques, and integration between frontend performance monitoring and backend API performance. Practical examples include testing performance thresholds, hydration timing, and resource utilization, along with guidelines for establishing baselines, regression testing, and continuous performance monitoring across device categories, network conditions, and browser environments.

## Project Structure
The performance testing system is primarily implemented in the frontend Astro application under the frontend-astro directory. Key areas include:
- Performance monitoring hooks for Core Web Vitals and long tasks
- Device capability detection and performance gate evaluation
- FPS monitoring for 3D scenes
- Tests validating performance gate behavior and component rendering under gated conditions
- GitHub Actions workflow for automated testing

```mermaid
graph TB
subgraph "Frontend Astro"
PM["usePerformanceMonitoring.js"]
PG["usePerformanceGate.js"]
AP["useAnimationPreference.js"]
RS["useIsReactSnap.js"]
FPSC["FPSMonitor.jsx"]
SG["SkillsGalaxyScene.jsx"]
TGTest["SkillsGalaxy.test.jsx"]
PGTest["usePerformanceGate.test.js"]
TU["testUtils.jsx"]
end
subgraph "CI"
WF["test.yml"]
end
PM --> FPSC
FPSC --> SG
PG --> SG
AP --> PG
RS --> PG
TGTest --> PG
PGTest --> PG
WF --> TGTest
WF --> PGTest
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [test.yml](file://.github/workflows/test.yml#L1-L54)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [test.yml](file://.github/workflows/test.yml#L1-L54)

## Core Components
- Performance Monitoring Hook: Tracks Core Web Vitals (LCP, FCP, CLS, INP, TTFB) and logs long tasks (>50ms) with sampling to analytics. It respects development/production toggles and supports analytics capture.
- Performance Gate: Evaluates device capabilities (CPU cores, memory, effective network type, data saver), animation preferences, and SSR/ReactSnap context to decide whether to render performance-intensive features.
- Animation Preference: Detects reduced motion and bot/Lighthouse environments to adjust animation behavior.
- FPS Monitor: Measures instantaneous and average FPS in React Three Fiber scenes and displays a visual overlay with toggle controls.
- Skills Galaxy Scene: Integrates FPS monitoring and renders a 3D visualization with camera controls and connection lines; demonstrates performance-critical rendering.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)

## Architecture Overview
The performance monitoring pipeline integrates frontend metrics collection, device capability checks, and gating logic to selectively enable heavy features. The Skills Galaxy scene leverages FPS monitoring for real-time performance feedback.

```mermaid
sequenceDiagram
participant User as "User"
participant Hook as "usePerformanceMonitoring"
participant WebVitals as "web-vitals"
participant Analytics as "Analytics"
User->>Hook : Initialize performance monitoring
Hook->>WebVitals : Register observers (LCP, FCP, CLS, INP, TTFB)
WebVitals-->>Hook : Metric callbacks
Hook->>Analytics : Capture metrics with sampling
Hook-->>User : Console logs and warnings
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L105-L129)

```mermaid
flowchart TD
Start(["Evaluate Performance Gate"]) --> ReducedMotion{"Reduced Motion or Bot?"}
ReducedMotion --> |Yes| Block["Disable Animations/Features"]
ReducedMotion --> |No| ForceParam{"Force Capability Param?"}
ForceParam --> |low| Block
ForceParam --> |high| Allow["Enable Features"]
ForceParam --> |none| Capabilities["Check CPU Cores<br/>Memory (GB)<br/>Effective Network Type"]
Capabilities --> Meets{"Meets Thresholds?"}
Meets --> |Yes| Allow
Meets --> |No| Block
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)

```mermaid
sequenceDiagram
participant Scene as "SkillsGalaxyScene"
participant FPS as "useFPS"
participant Overlay as "FPSMonitor"
participant User as "User"
Scene->>FPS : Subscribe to frame updates
FPS-->>Scene : {fps, averageFps}
Scene->>Overlay : Propagate FPS metrics
Overlay-->>User : Render overlay with status
User->>Overlay : Toggle visibility (query param/localStorage)
```

**Diagram sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L13-L31)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L128)

## Detailed Component Analysis

### Performance Monitoring Hook
- Tracks Core Web Vitals with sampling to analytics and console logging.
- Monitors long tasks (>50ms) and reports them with reduced sampling.
- Respects development/production toggles and environment-specific behavior.
- Integrates with analytics libraries for event capture.

```mermaid
flowchart TD
Init(["Initialize Hook"]) --> LoadLib["Dynamically import web-vitals"]
LoadLib --> Observe["Observe LCP/FCP/CLS/INP/TTFB"]
Observe --> Log["Log metrics to console"]
Log --> Sample["Sample analytics events"]
Sample --> Warn{"Poor rating?"}
Warn --> |Yes| Alert["Console warning"]
Warn --> |No| Done["Idle"]
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L105-L129)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

### Performance Gate Evaluation
- Uses CPU cores, memory, effective network type, and data saver flags.
- Respects reduced motion and bot environments.
- Supports forced capability overrides via URL query parameter for testing.
- Handles SSR/ReactSnap contexts safely.

```mermaid
flowchart TD
Start(["usePerformanceGate"]) --> SSRCheck{"SSR/ReactSnap?"}
SSRCheck --> |Yes| ReturnDefaults["Return loading=false, meets=false"]
SSRCheck --> |No| ReadPrefs["Read animation prefs and saveData"]
ReadPrefs --> Force{"Force Capability?"}
Force --> |low| ReturnFalse["Return meets=false"]
Force --> |high| ReturnTrue["Return meets=true"]
Force --> |none| Metrics["Collect cores/memory/network"]
Metrics --> Eval["Evaluate thresholds"]
Eval --> Result{"Meets thresholds?"}
Result --> |Yes| TruePath["meets=true, metrics collected"]
Result --> |No| FalsePath["meets=false, metrics collected"]
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)

### FPS Monitoring for 3D Scenes
- Computes instantaneous and average FPS over a sliding window.
- Provides a visual overlay with color-coded status and persistence via query parameter and localStorage.
- Integrated into the Skills Galaxy scene to surface performance insights during interactive demos.

```mermaid
flowchart TD
Frame(["useFrame callback"]) --> Count["Increment frame count"]
Count --> Delta["Compute delta since last second"]
Delta --> SecondPassed{">= 1000ms?"}
SecondPassed --> |Yes| Calc["Calculate FPS and update history"]
Calc --> Avg["Compute average FPS"]
Avg --> Update["Update state and history"]
Update --> SecondPassed
SecondPassed --> |No| Frame
```

**Diagram sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L13-L31)

### Testing Performance-Critical Components
- Skills Galaxy test validates fallback UI when the performance gate fails and ensures the 3D canvas renders when allowed.
- Performance gate tests validate reduced motion, data saver, insufficient resources, slow networks, missing properties, and forced capability overrides.

```mermaid
sequenceDiagram
participant Test as "SkillsGalaxy.test"
participant Gate as "usePerformanceGate"
participant Scene as "SkillsGalaxy"
participant Canvas as "Canvas"
Test->>Gate : Mock meetsThreshold=false
Test->>Scene : Render component
Scene->>Scene : Check gate state
Scene-->>Test : Renders fallback UI
Test->>Gate : Mock meetsThreshold=true
Test->>Scene : Render component
Scene->>Canvas : Render 3D scene
Canvas-->>Test : Canvas present
```

**Diagram sources**
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L74-L91)

**Section sources**
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

## Dependency Analysis
- Frontend dependencies include React Three Fiber and Drei for 3D rendering, GSAP for animations, and Sentry for observability.
- The performance monitoring hook depends on the web-vitals library for metric collection.
- The performance gate relies on navigator APIs for device capability detection and animation preference detection for reduced motion and bot environments.

```mermaid
graph LR
PM["usePerformanceMonitoring.js"] --> WV["web-vitals"]
PM --> PH["posthog/analytics"]
PG["usePerformanceGate.js"] --> AP["useAnimationPreference.js"]
PG --> RS["useIsReactSnap.js"]
SG["SkillsGalaxyScene.jsx"] --> FPSC["FPSMonitor.jsx"]
FPSC --> RTF["@react-three/fiber"]
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L46)
- [package.json](file://frontend-astro/package.json#L25-L48)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L55)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

## Performance Considerations
- Establish baselines for Core Web Vitals (LCP < 2.5s, FCP < 1.8s, CLS < 0.1, INP < 200ms, TTFB < 800ms) aligned with 2026 standards.
- Use the performance gate to disable heavy features on constrained devices and under data saver mode.
- Integrate FPS monitoring in 3D scenes to validate frame stability and identify bottlenecks.
- Validate hydration timing and resource utilization through automated tests and CI.
- For backend integration, correlate frontend metrics with API response times and error rates to identify cross-layer regressions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Poor INP/long tasks: Investigate main-thread blocking operations and defer non-critical work; leverage long task warnings to locate culprits.
- Low FPS in 3D scenes: Reduce draw complexity, optimize geometry, minimize shader complexity, and limit per-frame updates.
- Performance gate failures: Confirm device capability thresholds, reduced motion settings, and network conditions; use forced capability parameters for targeted testing.
- Hydration and SSR: Ensure SSR-safe defaults and hydration guards; validate that components handle SSR/ReactSnap contexts gracefully.
- CI performance regressions: Use the existing workflow to run tests consistently; add performance assertions in tests to detect regressions early.

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L74-L91)
- [test.yml](file://.github/workflows/test.yml#L1-L54)

## Conclusion
The portfolio project implements a robust performance monitoring and gating system that tracks Core Web Vitals, detects long tasks, measures FPS in 3D scenes, and evaluates device capabilities to selectively enable performance-intensive features. Automated tests validate gate behavior and component rendering under various conditions. By integrating frontend metrics with backend API performance and maintaining CI-driven regression testing, teams can establish reliable baselines, continuously monitor performance, and validate optimizations effectively.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Practical testing examples:
  - Performance thresholds: Validate that the performance gate returns false for insufficient CPU/memory/effective network type and true when all thresholds are met.
  - Hydration timing: Measure time-to-first-byte and first paint using the performance monitoring hook and correlate with backend latency.
  - Resource utilization: Use FPS monitoring to track frame drops during complex animations and optimize accordingly.
- Device categories and network conditions:
  - Simulate low-end devices by forcing capability parameters and verifying fallback behavior.
  - Test with slow network types to ensure the performance gate disables heavy features and analytics capture remains functional.
- Browser environments:
  - Confirm compatibility with reduced motion and bot environments; ensure analytics capture is disabled or sampled appropriately in headless contexts.

[No sources needed since this section provides general guidance]