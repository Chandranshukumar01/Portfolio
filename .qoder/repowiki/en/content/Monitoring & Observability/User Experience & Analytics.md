# User Experience & Analytics

<cite>
**Referenced Files in This Document**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [useLenis.js](file://frontend-astro/src/hooks/useLenis.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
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
This document explains the user experience (UX) and analytics capabilities implemented in the frontend-astro project. It focuses on behavioral tracking, preference detection, and interaction analysis with a strong emphasis on accessibility, performance, and privacy. Covered topics include:
- Animation preference detection and reduced motion compliance
- Touch device identification for UX adaptation
- Smooth scrolling implementation via Lenis
- Performance monitoring and Core Web Vitals tracking
- Analytics data collection via Sentry and PostHog
- Privacy considerations and compliance
- Practical examples for behavior analysis, preference optimization, and accessibility impact measurement
- Dashboard setup, conversion tracking, and user segmentation guidance
- Common UX challenges, measurement methodologies, and performance standards

## Project Structure
The frontend-astro project organizes UX and analytics logic primarily in:
- Hooks for preference detection and performance monitoring
- SSR-safe utilities for safe browser API usage
- Components for runtime performance diagnostics
- Sentry configuration for error tracking and session replay
- Package dependencies for analytics libraries

```mermaid
graph TB
subgraph "Hooks"
AP["useAnimationPreference.js"]
ITD["useIsTouchDevice.js"]
PM["usePerformanceMonitoring.js"]
PG["usePerformanceGate.js"]
LENIS["useLenis.js"]
end
subgraph "Utilities"
SSR["ssrSafe.js"]
end
subgraph "Components"
FPS["FPSMonitor.jsx"]
end
subgraph "Analytics"
SENTRY_CLIENT["sentry.client.config.js"]
SENTRY_SERVER["sentry.server.config.js"]
end
subgraph "Dependencies"
WEB_VITALS["@web-vitals"]
POSTHOG["posthog"]
SENTRY["@sentry/*"]
LENIS_LIB["@studio-freight/lenis"]
end
AP --> SSR
ITD --> SSR
PG --> AP
PG --> SSR
PM --> WEB_VITALS
PM --> POSTHOG
SENTRY_CLIENT --> SENTRY
SENTRY_SERVER --> SENTRY
LENIS["useLenis.js"] --> LENIS_LIB
FPS --> PM
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [useLenis.js](file://frontend-astro/src/hooks/useLenis.js#L1-L30)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [package.json](file://frontend-astro/package.json#L11-L50)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L50)

## Core Components
- Animation preference detection: centralizes reduced motion and bot detection for user-centric rendering decisions
- Touch device identification: SSR-safe detection for adapting UX to input modalities
- Performance gate: evaluates device/system capabilities against thresholds to decide feature activation
- Performance monitoring: tracks Core Web Vitals and long tasks, with optional analytics reporting
- Smooth scrolling: Lenis-based implementation for cross-browser inertial scrolling
- Runtime FPS monitor: visual overlay for real-time performance diagnostics
- Analytics integration: Sentry for error tracking and session replay; PostHog for sampling-based web vital capture

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [useLenis.js](file://frontend-astro/src/hooks/useLenis.js#L1-L30)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Architecture Overview
The UX/analytics architecture integrates preference detection, capability gating, performance monitoring, and analytics reporting. It ensures SSR safety, respects user preferences, and maintains user-centric performance standards.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Hooks as "Hooks Layer"
participant Utils as "SSR-Safe Utils"
participant Perf as "Performance Monitoring"
participant Analytics as "Analytics"
Browser->>Hooks : "Initialize page"
Hooks->>Utils : "Check reduced motion / touch / bot"
Utils-->>Hooks : "Preferences and environment flags"
Hooks->>Perf : "Start Core Web Vitals observers"
Perf->>Analytics : "Report sampled metrics (PostHog)"
Hooks->>Perf : "Monitor long tasks"
Perf->>Analytics : "Report long tasks (sampled)"
Hooks->>Browser : "Render with animation policy"
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L48)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L17-L52)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)

## Detailed Component Analysis

### Animation Preference Detection
Purpose:
- Detects user’s reduced motion preference and bot environments
- Provides a convenience flag to decide whether to animate
- SSR-safe with hydration-aware defaults

Key behaviors:
- Subscribes to reduced motion media query changes
- Detects Lighthouse/bot via navigator signals
- Returns flags suitable for conditional rendering and animation orchestration

```mermaid
flowchart TD
Start(["Hook Init"]) --> CheckSSR["Check SSR context"]
CheckSSR --> |Server| Defaults["Set safe defaults"]
CheckSSR --> |Client| MQL["Query prefers-reduced-motion"]
MQL --> Reduced{"Matches reduced motion?"}
Reduced --> |Yes| SetTrue["Set prefersReducedMotion = true"]
Reduced --> |No| SetFalse["Set prefersReducedMotion = false"]
SetTrue --> BotCheck["Detect Lighthouse/bot"]
SetFalse --> BotCheck
BotCheck --> Compute["Compute shouldAnimate = !reduced && !bot"]
Compute --> End(["Return flags"])
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L48)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L17-L20)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L45-L52)

### Touch Device Identification
Purpose:
- SSR-safe detection of touch-capable devices
- Enables UX adaptations (e.g., hover vs. tap targets, pointer affordances)

Key behaviors:
- Uses browser APIs guarded by SSR checks
- Re-validates on mount to handle hydration mismatches

```mermaid
flowchart TD
Start(["Hook Init"]) --> SSRCheck{"SSR?"}
SSRCheck --> |Yes| ReturnDefault["Return initial guess"]
SSRCheck --> |No| TouchCheck["Check 'ontouchstart' and maxTouchPoints"]
TouchCheck --> IsTouch{"Touch device?"}
IsTouch --> |Yes| True["Return true"]
IsTouch --> |No| False["Return false"]
ReturnDefault --> End(["Done"])
True --> End
False --> End
```

**Diagram sources**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L8-L15)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L26-L30)

**Section sources**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L26-L30)

### Performance Gate and Capability-Based Feature Activation
Purpose:
- Evaluate device/system capability thresholds to gate advanced features
- Respect reduced motion and Save Data settings
- Allow forced capability overrides for testing

Decision logic:
- If reduced motion or Save Data is enabled, gate fails
- Optional low/high capability override via URL parameter
- Otherwise, compare CPU cores, memory, and effective network type against thresholds

```mermaid
flowchart TD
Start(["Evaluate Gate"]) --> Flags["Collect flags<br/>shouldAnimate, saveData"]
Flags --> Forced{"Force capability set?"}
Forced --> |Low| Fail["Gate: false"]
Forced --> |High| Pass["Gate: true"]
Forced --> |None| Metrics["Fetch system metrics"]
Metrics --> Thresholds{"Meets thresholds?<br/>CPU ≥ 6<br/>Memory ≥ 4GB<br/>Net != 2g/slow-2g"}
Thresholds --> |Yes| Pass
Thresholds --> |No| Fail
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L58-L82)

### Performance Monitoring and Core Web Vitals
Purpose:
- Track Core Web Vitals (LCP, FCP, CLS, INP, TTFB)
- Detect long tasks (>50ms) impacting INP
- Report sampled metrics to analytics for observability

Sampling and reporting:
- Web Vitals captured via web-vitals library
- Long tasks reported with 10% sampling
- Optional console logging controlled by environment and flags

```mermaid
sequenceDiagram
participant Page as "Page Load"
participant PM as "usePerformanceMonitoring"
participant WV as "web-vitals"
participant PH as "PostHog"
participant Console as "Console"
Page->>PM : "Initialize hook"
PM->>WV : "onLCP/onFCP/onCLS/onINP/onTTFB"
WV-->>PM : "Metric callback"
PM->>PH : "Capture sampled web_vital event"
PM->>Console : "Log metric with color-coded rating"
PM->>PM : "Start long task observer"
PM->>PH : "Capture sampled long_task event"
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L15-L47)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

### Smooth Scrolling Implementation
Purpose:
- Provide smooth, inertial scrolling across browsers
- Maintain backward compatibility via legacy context wrapper

Key behaviors:
- Exposes Lenis context and programmatic scroll controls
- Deprecated wrapper retained for existing code paths

```mermaid
sequenceDiagram
participant App as "App"
participant Hook as "useLenis"
participant Lenis as "Lenis Provider/Context"
App->>Hook : "Import useLenis/useLenisScroll"
Hook->>Lenis : "Access lenis instance"
Lenis-->>Hook : "Provide lenis ref"
Hook-->>App : "Expose current : lenis"
```

**Diagram sources**
- [useLenis.js](file://frontend-astro/src/hooks/useLenis.js#L9-L21)

**Section sources**
- [useLenis.js](file://frontend-astro/src/hooks/useLenis.js#L1-L30)

### Runtime FPS Monitor
Purpose:
- Visual overlay for real-time FPS and average FPS
- Toggle visibility via URL parameter or persisted preference

Key behaviors:
- Uses React Three Fiber useFrame loop to compute FPS
- Color-coded status indicators and simple UI controls

```mermaid
flowchart TD
Start(["Mount FPSMonitor"]) --> Params["Read URL param 'showFPS'"]
Params --> Local["Check localStorage 'showFPS'"]
Local --> Visible{"Should show?"}
Visible --> |No| Hidden["Do nothing"]
Visible --> |Yes| Loop["useFrame: compute FPS per second"]
Loop --> History["Maintain rolling average"]
History --> Render["Render overlay with status"]
Render --> Toggle["User hides overlay"]
Toggle --> Persist["Persist hide state"]
```

**Diagram sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L127)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

### Analytics Integration (Sentry)
Purpose:
- Error tracking, performance tracing, and session replay
- Configured separately for client and server environments

Key behaviors:
- Client-side: tracing and replay integrations with sampling rates
- Server-side: tracing sampling for server transactions

```mermaid
graph LR
Browser["Browser"] -- "Sentry SDK" --> ClientConfig["sentry.client.config.js"]
Server["Server"] -- "Sentry SDK" --> ServerConfig["sentry.server.config.js"]
ClientConfig --> Tracing["Tracing"]
ClientConfig --> Replay["Session Replay"]
ServerConfig --> TracingServer["Tracing"]
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L14)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L3-L6)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Dependency Analysis
External libraries supporting UX and analytics:
- web-vitals: Core Web Vitals instrumentation
- posthog: Sampling-based analytics capture
- @sentry/astro, @sentry/react: Error tracking and session replay
- @studio-freight/lenis: Smooth scrolling engine

```mermaid
graph TB
PM["usePerformanceMonitoring.js"] --> WV["@web-vitals"]
PM --> PH["posthog"]
SENTRY["@sentry/*"] --> SENTRY_CLIENT["sentry.client.config.js"]
SENTRY --> SENTRY_SERVER["sentry.server.config.js"]
LENIS["@studio-freight/lenis"] --> LENIS_HOOK["useLenis.js"]
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L107-L124)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [useLenis.js](file://frontend-astro/src/hooks/useLenis.js#L1-L30)
- [package.json](file://frontend-astro/package.json#L27-L49)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L50)

## Performance Considerations
- Sampling metrics: Web Vitals and long tasks are sampled to reduce noise and overhead
- Environment gating: Performance monitoring can be enabled conditionally in production
- Reduced motion and Save Data: Respect user preferences and network conditions to avoid degrading UX
- SSR safety: All browser-dependent logic is guarded to prevent hydration mismatches
- FPS monitoring: Optional overlay for targeted performance tuning during development

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies:
- Hydration mismatches with preference detection: Use SSR-safe utilities and hooks designed for hydration
- No analytics data: Verify DSN configuration and sampling rates; confirm PostHog availability when sampling is enabled
- Long tasks overwhelming logs: Adjust sampling rates or disable long task monitoring in production
- Smooth scrolling not working: Ensure Lenis provider is initialized at the app level and hooks are used correctly

**Section sources**
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L14)
- [useLenis.js](file://frontend-astro/src/hooks/useLenis.js#L9-L21)

## Conclusion
The frontend-astro project implements a robust, user-centric analytics and UX framework. By combining preference detection, capability-based gating, performance monitoring, and privacy-conscious analytics, it enables data-driven improvements while respecting user needs and constraints. The modular hooks and SSR-safe utilities provide a solid foundation for extending analytics capabilities and maintaining high-performance, accessible experiences.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Use Cases
- Behavioral tracking: Use PostHog sampling to track user interactions and feature adoption without flooding analytics
- Preference optimization: Gate animations and heavy effects behind the performance gate; respect reduced motion and Save Data
- Accessibility impact measurement: Monitor CLS and INP to quantify layout shifts and interaction latency; adjust thresholds based on device class
- Analytics dashboard setup: Configure Sentry dashboards for error trends and replay sessions; export sampled web vital metrics for trend analysis
- Conversion tracking: Attribute conversions to feature segments using cohort analysis (e.g., users with/without animations)
- User segmentation: Segment by device class (cores/memory/network), reduced motion, and touch capability to tailor UX

[No sources needed since this section provides general guidance]

### Measurement Methodologies
- Core Web Vitals: Track LCP, FCP, CLS, INP, TTFB with sampling and environment gating
- Long tasks: Observe entries over 50ms to identify jank-prone interactions
- FPS: Use the FPS monitor overlay for targeted scene optimization
- A/B testing: Use URL parameters and local storage to force capability states for controlled experiments

[No sources needed since this section provides general guidance]

### Guidelines for Extending Analytics Capabilities
- Keep SSR-safe patterns: Always guard browser APIs with SSR checks
- Respect privacy: Limit data collection; apply sampling; honor reduced motion and Save Data
- Maintain performance: Prefer sampling and environment gating; avoid heavy instrumentation in production
- Comply with policies: Ensure DSN configuration and sampling align with organizational policies

[No sources needed since this section provides general guidance]