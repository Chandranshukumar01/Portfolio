# Performance Gating System

<cite>
**Referenced Files in This Document**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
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

## Introduction
This document describes the performance gating system that intelligently enables or disables resource-intensive features based on device capabilities. It covers device capability detection (CPU cores, memory, network quality, WebGL support), threshold-based decision-making, force capability overrides, and reduced motion preference handling. It also documents the performance gate evaluation algorithm, system metrics collection, real-time capability assessment, conditional rendering strategies, fallback mechanisms, and integration with browser APIs.

## Project Structure
The performance gating system is implemented primarily in React hooks and utility modules within the frontend-astro project. Key elements include:
- A central hook that evaluates device capabilities and user preferences to decide whether advanced features should run
- Supporting hooks for animation preferences and SSR detection
- Utility functions for safe browser API access
- Example components demonstrating gated rendering and a debug widget
- Tests validating the gating logic under various conditions

```mermaid
graph TB
subgraph "Hooks"
UPG["usePerformanceGate.js"]
UAP["useAnimationPreference.js"]
UIS["useIsReactSnap.js"]
UPM["usePerformanceMonitoring.js"]
end
subgraph "Utilities"
SSR["ssrSafe.js"]
end
subgraph "Components"
GT["GateTest.jsx"]
GL["GatedLottie.jsx"]
end
subgraph "Tests"
TST["usePerformanceGate.test.js"]
end
UPG --> UAP
UPG --> UIS
UPG --> SSR
GT --> UPG
GL --> UPG
TST --> UPG
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L1-L26)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L1-L26)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)

## Core Components
- usePerformanceGate: Central hook that collects system metrics, applies thresholds, respects user preferences and overrides, and returns a boolean indicating whether heavy features should run.
- useAnimationPreference: Detects user reduced motion preference and bot environments to influence gating decisions.
- useIsReactSnap: SSR-safe detection of ReactSnap pre-rendering to avoid unnecessary computation during SSR.
- ssrSafe utilities: Safe wrappers for browser APIs to prevent SSR errors and hydration mismatches.
- usePerformanceMonitoring: Optional performance monitoring hook for Core Web Vitals and long task detection.

Key responsibilities:
- Device capability detection via navigator APIs (hardwareConcurrency, deviceMemory, connection)
- Network quality assessment via connection.effectiveType and saveData
- WebGL support verification via canvas getContext
- Threshold-based evaluation with explicit override handling
- Respect for reduced motion and data saver modes
- Real-time capability assessment with loading states

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L94-L121)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)

## Architecture Overview
The performance gating system orchestrates capability detection, preference handling, and evaluation to produce a single decision flag. The flow integrates with browser APIs and React lifecycle to ensure correctness across SSR and client rendering.

```mermaid
sequenceDiagram
participant Comp as "Component"
participant Gate as "usePerformanceGate"
participant Anim as "useAnimationPreference"
participant Snap as "useIsReactSnap"
participant SSR as "ssrSafe"
participant Nav as "navigator APIs"
Comp->>Gate : "usePerformanceGate()"
Gate->>Anim : "shouldAnimate"
Gate->>Snap : "isReactSnap"
alt "SSR or ReactSnap"
Gate-->>Comp : "{ meetsThreshold : false, isLoading : false }"
else "Client"
Gate->>Nav : "hardwareConcurrency, deviceMemory, connection"
Gate->>SSR : "safe WebGL check"
Gate->>Gate : "evaluateGate(forceCapability, shouldAnimate, saveData, cores, memory, effectiveType)"
Gate-->>Comp : "{ meetsThreshold, isLoading : false, systemMetrics }"
end
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L11-L135)

## Detailed Component Analysis

### Device Capability Detection
The system gathers four primary signals:
- CPU cores: navigator.hardwareConcurrency
- Memory: navigator.deviceMemory
- Network quality: connection.effectiveType and connection.saveData
- WebGL support: canvas getContext('webgl2') or getContext('webgl')

These are collected in a metrics object and normalized to handle missing or invalid values.

```mermaid
flowchart TD
Start(["Collect System Metrics"]) --> HW["Read hardwareConcurrency"]
HW --> DM["Read deviceMemory"]
DM --> NET["Read connection.effectiveType and saveData"]
NET --> GL["Attempt canvas WebGL context"]
GL --> Out["Return {cores, memory, effectiveType, saveData, webgl}"]
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)

### Threshold-Based Decision Making
The evaluation function enforces:
- If reduced motion is preferred or data saver is enabled, disable heavy features
- If a force capability override is present, honor it
- Otherwise, require:
  - Minimum CPU cores threshold
  - Minimum memory threshold
  - Non-slow network type

```mermaid
flowchart TD
S(["Start Evaluation"]) --> CheckReduce["shouldAnimate?"]
CheckReduce --> |No| Deny1["Return false"]
CheckReduce --> |Yes| CheckSave["saveData?"]
CheckSave --> |Yes| Deny2["Return false"]
CheckSave --> |No| CheckForce["forceCapability?"]
CheckForce --> ForceLow["forceCapability == 'low'"] --> Deny3["Return false"]
CheckForce --> ForceHigh["forceCapability == 'high'"] --> Allow["Return true"]
CheckForce --> NoForce["No override"]
NoForce --> Cpu["cores >= THRESHOLD.CORES"]
Cpu --> Mem["memory >= THRESHOLD.MEMORY"]
Mem --> Net["effectiveType not in THRESHOLD.MIN_NETWORK"]
Net --> Result{"All true?"}
Result --> |Yes| Allow
Result --> |No| Deny4["Return false"]
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)

### Force Capability Overrides
A URL query parameter allows overriding the evaluation result for testing and QA:
- e2eForceCapability=low forces the gate closed
- e2eForceCapability=high forces the gate open

This is useful for validating gating behavior across devices and network conditions.

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L5-L18)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L96-L147)

### Reduced Motion Preference Handling
The system respects user preferences via the reduced motion media query and disables heavy features when the preference is set. It also detects bot environments (e.g., Lighthouse) and treats them similarly to reduced motion.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L55)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L34-L36)

### Real-Time Capability Assessment
The hook initializes in a loading state on the client and computes the gate result once metrics are available. It returns:
- meetsThreshold: boolean decision
- isLoading: indicates computation completion
- systemMetrics: collected device/network/WebGL data

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L89-L133)

### Conditional Rendering Strategies
Components can gate feature-rich experiences:
- GatedLottie: renders a fallback placeholder when the gate is closed; otherwise renders a heavy animation
- GateTest: displays current gate status and key metrics for debugging

**Section sources**
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L4-L23)

### Fallback Mechanisms
When the gate closes, the system provides graceful fallbacks:
- Replace animated graphics with static placeholders
- Disable resource-heavy effects
- Preserve core functionality while reducing visual fidelity

**Section sources**
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L9-L15)

### Integration with Browser APIs
The system relies on:
- Navigator APIs for CPU/memory/network
- Canvas for WebGL support
- Media queries for reduced motion
- URL search params for overrides

It avoids direct browser access outside of safe wrappers and hooks to prevent SSR errors.

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L59-L82)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L94-L121)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L48)

### Performance Budget Enforcement
While the current thresholds focus on CPU cores, memory, and network type, the system can be extended to incorporate additional budgets such as:
- Frame budget checks (e.g., target FPS)
- Memory pressure indicators
- Network throughput measurements
- GPU capability assessments (e.g., WebGL renderer info)

These would complement the existing thresholds to refine gating decisions.

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L24)

### Practical Examples of Feature Gating Implementation
- Gated animations: Use the gate result to conditionally render heavy animations or replace them with simpler alternatives
- Dynamic asset loading: Load high-resolution assets only when the gate is open
- Feature toggles: Disable advanced UI effects or interactive elements based on the gate outcome
- Analytics and monitoring: Combine gating with performance monitoring to track impact and adjust thresholds

**Section sources**
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L30)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L4-L23)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)

## Dependency Analysis
The performance gating system exhibits clean separation of concerns:
- usePerformanceGate depends on useAnimationPreference and useIsReactSnap for contextual signals
- Metrics collection uses navigator APIs and a WebGL check
- SSR safety is ensured via ssrSafe utilities
- Example components demonstrate gated rendering patterns

```mermaid
graph LR
UPG["usePerformanceGate"] --> UAP["useAnimationPreference"]
UPG --> UIS["useIsReactSnap"]
UPG --> SSR["ssrSafe"]
GL["GatedLottie"] --> UPG
GT["GateTest"] --> UPG
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L1-L26)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [GateTest.jsx](file://frontend-astro/src/components/GateTest.jsx#L1-L26)

## Performance Considerations
- Minimize blocking work: The hook computes metrics once and returns immediately, avoiding repeated heavy computations
- Respect user preferences: Reduced motion and data saver modes prevent unnecessary resource consumption
- Graceful degradation: Fallbacks maintain functionality while reducing visual complexity
- Monitoring: Optional performance monitoring helps validate the effectiveness of gating decisions and identify areas for improvement

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Gate remains closed unexpectedly
  - Verify reduced motion preference and data saver mode
  - Check network effectiveType and saveData flags
  - Confirm hardwareConcurrency and deviceMemory availability
- SSR hydration mismatches
  - Ensure browser-only APIs are accessed through safe wrappers or hooks
  - Confirm useIsReactSnap prevents computation during SSR
- Testing overrides
  - Use e2eForceCapability query parameter to force open or close the gate
- Validation
  - Use unit tests to assert behavior across scenarios (resource limits, network types, overrides)

**Section sources**
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L34-L147)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L5-L18)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L55)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L8-L16)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L36-L52)

## Conclusion
The performance gating system provides a robust, user-centric mechanism to enable or disable resource-intensive features based on device capabilities and user preferences. By combining device metrics, network quality, and user settings with a simple threshold model, it achieves graceful degradation and improved user experience across a wide range of devices and conditions. The modular design and optional monitoring capabilities make it straightforward to extend and validate in production.