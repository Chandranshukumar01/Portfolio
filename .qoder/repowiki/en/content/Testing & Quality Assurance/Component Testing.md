# Component Testing

<cite>
**Referenced Files in This Document**
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [tsconfig.json](file://frontend-astro/tsconfig.json)
- [package.json](file://frontend-astro/package.json)
- [test.yml](file://.github/workflows/test.yml)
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
This document explains the component testing implementation for the Astro/React frontend, focusing on three key components: SkillsGalaxy, ProjectMetrics, and TiltCard. It covers testing approaches using React Testing Library, patterns for performance-gated components, 3D visualization components, and interactive UI elements. It also documents mocking strategies for external dependencies, performance hooks, and browser APIs, along with accessibility, keyboard navigation, and screen reader considerations. Finally, it provides guidelines for integration, prop validation, error boundary behavior, and troubleshooting common testing issues.

## Project Structure
The frontend testing suite is organized under each component’s folder with dedicated test files. Shared testing utilities centralize provider wrapping and browser API mocking. The testing workflow is configured in the CI pipeline to run tests on pull requests and pushes.

```mermaid
graph TB
subgraph "Testing Utilities"
TU["testUtils.jsx<br/>renderWithProviders, mockMatchMedia"]
end
subgraph "Components Under Test"
SG["SkillsGalaxy.jsx"]
PM["ProjectMetrics.jsx"]
TC["TiltCard.jsx"]
end
subgraph "Hooks Under Test"
UPG["usePerformanceGate.js"]
end
subgraph "Tests"
SG_T["SkillsGalaxy.test.jsx"]
PM_T["ProjectMetrics.test.jsx"]
TC_T["TiltCard.test.jsx"]
UPG_T["usePerformanceGate.test.js"]
end
TU --> SG_T
TU --> TC_T
SG --> SG_T
PM --> PM_T
TC --> TC_T
UPG --> SG_T
UPG --> UPG_T
```

**Diagram sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)

**Section sources**
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [test.yml](file://.github/workflows/test.yml#L32-L54)

## Core Components
This section outlines the tested components and their primary responsibilities:
- SkillsGalaxy: A performance-gated 3D visualization component that renders either a fallback list view or an interactive 3D scene using React Three Fiber and Drei. It toggles between list and 3D views and exposes accessibility attributes for screen readers.
- ProjectMetrics: A metrics display component that renders KPI cards with optional business impact and conversion metrics, applying accessibility labels and roles.
- TiltCard: An interactive card with 3D tilt, spotlight, and glare effects powered by Framer Motion and throttled mouse handlers. It respects user animation preferences and supports customization via props.

Key testing patterns demonstrated:
- Rendering with providers using a shared wrapper.
- Mocking browser APIs and third-party libraries for deterministic tests.
- Verifying props, event handlers, and lifecycle outcomes.
- Accessibility checks for ARIA roles, labels, and screen reader regions.
- Integration testing of performance hooks and conditional rendering.

**Section sources**
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L14-L182)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L5-L109)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L6-L256)

## Architecture Overview
The testing architecture leverages React Testing Library for rendering and querying, with Jest for mocking and assertions. Shared utilities wrap components with providers and mock browser APIs. Performance-gated components rely on a hook that evaluates system capabilities and animation preferences.

```mermaid
sequenceDiagram
participant TL as "React Testing Library"
participant J as "Jest"
participant UT as "testUtils.jsx"
participant C as "Component Under Test"
participant H as "usePerformanceGate Hook"
TL->>UT : renderWithProviders(ui)
UT->>TL : wrapper(BrowserRouter + ThemeProvider)
TL->>C : render(ui)
C->>H : usePerformanceGate()
H-->>C : {meetsThreshold, isLoading, systemMetrics}
TL->>J : expect(screen queries).toBeInTheDocument()
TL->>J : expect(element).toHaveClass()
TL->>J : expect(element).toHaveAttribute()
```

**Diagram sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L26-L31)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L74-L100)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L59-L68)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L37-L114)

## Detailed Component Analysis

### SkillsGalaxy Component Testing
SkillsGalaxy is a performance-gated 3D visualization component. Tests focus on:
- Conditional rendering based on performance thresholds.
- Fallback UI when device cannot handle 3D.
- Canvas presence when performance conditions are met.
- Graceful unmount behavior.

Mocking strategy:
- ThemeContext is mocked to avoid window.matchMedia dependencies.
- usePerformanceGate is mocked to simulate threshold outcomes.
- @react-three/fiber and @react-three/drei are mocked to stub Canvas and controls.
- ParticleField is mocked to simplify 3D-heavy rendering.

```mermaid
flowchart TD
Start(["Render SkillsGalaxy"]) --> MockGate["Mock usePerformanceGate"]
MockGate --> Threshold{"meetsThreshold?"}
Threshold --> |No| Fallback["Render SkillsList fallback"]
Threshold --> |Yes| Canvas["Render Canvas with 3D scene"]
Canvas --> Unmount["Verify unmount does not throw"]
Fallback --> End(["Done"])
Unmount --> End
```

**Diagram sources**
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L74-L100)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L69-L81)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L127-L176)

Practical testing examples:
- Verify fallback UI appears when meetsThreshold is false.
- Verify Canvas exists when meetsThreshold is true.
- Verify unmount completes without exceptions.

Accessibility and interactivity:
- The component sets an ARIA region label and a live region for announcements.
- A toggle switches between list and 3D views with appropriate ARIA labels.

**Section sources**
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L14-L182)

### ProjectMetrics Component Testing
ProjectMetrics displays KPI cards with default and optional metrics. Tests validate:
- Default metrics rendering when none provided.
- Custom metrics rendering when provided.
- Optional impact and conversion metrics.
- Applying custom className.
- Accessibility attributes and labels.
- Metric labels presence.

```mermaid
sequenceDiagram
participant TL as "React Testing Library"
participant PM as "ProjectMetrics"
TL->>PM : render({metrics, className})
PM-->>TL : renders default or custom metrics
TL->>TL : screen.getByText("Users"/"Performance"/...)
TL->>TL : expect(container.firstChild).toHaveClass("custom-class")
TL->>TL : expect(card).toHaveAttribute("aria-label", "Users : 500+")
```

**Diagram sources**
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L4-L78)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L19-L105)

Practical testing examples:
- Default metrics presence.
- Custom metrics override.
- Optional metrics rendering.
- Custom className application.
- Accessibility attribute verification.
- Metric labels presence.

**Section sources**
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L5-L109)

### TiltCard Component Testing
TiltCard provides interactive 3D tilt, spotlight, and glare effects. Tests validate:
- Rendering children content.
- Applying custom className.
- Default props behavior.
- Prop acceptance for tiltAmount, spotlightColor, showGlare, showSpotlight.
- Animation preference handling via mocking.

Mocking strategy:
- ThemeContext is mocked to avoid window.matchMedia dependencies.
- Framer Motion is mocked to stub motion.div behavior in tests.

```mermaid
flowchart TD
Start(["Render TiltCard"]) --> Providers["renderWithProviders"]
Providers --> Props["Accept props: tiltAmount, spotlightColor, showGlare, showSpotlight"]
Props --> Hover["Mouse enter/leave triggers transforms"]
Hover --> Effects["Glare and spotlight visibility"]
Effects --> End(["Done"])
```

**Diagram sources**
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L37-L114)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L19-L183)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L51-L65)

Practical testing examples:
- Children rendering.
- Custom className application.
- Default props behavior.
- Prop acceptance and side effects.
- Animation preference handling.

**Section sources**
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L6-L256)

### Performance-Gated Hook Testing (usePerformanceGate)
The usePerformanceGate hook evaluates device capabilities and animation preferences to decide whether heavy visuals should be enabled. Tests cover:
- Reduced motion preference causing failure.
- Data saver mode causing failure.
- Insufficient CPU/memory causing failure.
- Slow network causing failure.
- Meeting all requirements causing success.
- Graceful handling of missing navigator properties.
- Query parameter overrides for e2e testing.

```mermaid
flowchart TD
Start(["renderHook(usePerformanceGate)"]) --> Mocks["Mock matchMedia and navigator"]
Mocks --> Evaluate["evaluateGate(forceCapability, shouldAnimate, saveData, cores, memory, effectiveType)"]
Evaluate --> Decision{"meetsThreshold?"}
Decision --> |Yes| Pass["Return meetsThreshold=true"]
Decision --> |No| Fail["Return meetsThreshold=false"]
Pass --> End(["Done"])
Fail --> End
```

**Diagram sources**
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L26-L147)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)

Practical testing examples:
- Reduced motion causes failure.
- Data saver causes failure.
- Low-end device causes failure.
- Good device causes success.
- Missing navigator properties handled gracefully.
- Query param forcing capability works.

**Section sources**
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

## Dependency Analysis
The testing setup relies on:
- React Testing Library for rendering and querying.
- Jest for mocking and assertions.
- Shared utilities for provider wrapping and browser API mocking.
- Third-party libraries mocked for stability: @react-three/fiber, @react-three/drei, three, framer-motion.

```mermaid
graph TB
TL["@testing-library/react"]
J["Jest"]
TU["testUtils.jsx"]
SG["SkillsGalaxy.jsx"]
PM["ProjectMetrics.jsx"]
TC["TiltCard.jsx"]
UPG["usePerformanceGate.js"]
TL --> SG
TL --> PM
TL --> TC
TL --> UPG
TU --> SG
TU --> TC
J --> SG
J --> PM
J --> TC
J --> UPG
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L55)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [ProjectMetrics.jsx](file://frontend-astro/src/components/ProjectMetrics.jsx#L1-L109)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L55)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)

## Performance Considerations
- Use throttled handlers and memoization to maintain interactivity while keeping tests deterministic.
- Mock heavy libraries (Three.js, Framer Motion) to avoid flaky tests and long execution times.
- Prefer minimal DOM updates in tests; assert only what is necessary for correctness.
- Use query helpers that reflect user interactions (e.g., getByRole) to ensure robustness.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common testing issues and resolutions:
- window.matchMedia not available:
  - Use the provided mock utility to define matchMedia in tests.
  - Reference: [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L51-L65)
- Browser APIs missing (navigator properties):
  - Define navigator properties using helper methods in hook tests.
  - Reference: [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L5-L24)
- 3D libraries causing failures:
  - Mock @react-three/fiber, @react-three/drei, and three classes/functions.
  - References: [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L35-L66)
- Animation libraries causing instability:
  - Mock Framer Motion to stub motion components.
  - References: [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L30-L35)
- Asynchronous state updates:
  - Use waitFor or async utilities to assert state changes.
  - References: [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L37-L83)

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L47-L65)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L5-L24)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L35-L66)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L30-L35)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L37-L83)

## Conclusion
The Astro/React frontend employs a robust testing strategy centered on React Testing Library and shared utilities. Tests for SkillsGalaxy, ProjectMetrics, and TiltCard demonstrate reliable patterns for rendering, interaction simulation, accessibility verification, and performance-gated behavior. Mocking strategies isolate external dependencies, ensuring tests remain deterministic and fast. The CI workflow automates test execution, maintaining quality across contributions.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Testing Patterns and Guidelines
- Provider Wrapping:
  - Wrap components with providers using the shared render utility.
  - Reference: [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
- Accessibility:
  - Use getByRole and ARIA attributes to verify screen reader compatibility.
  - References: [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L59-L68), [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L86-L96)
- Event Handlers:
  - Simulate user interactions and assert state changes.
  - References: [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L75-L86), [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L100-L114)
- Integration:
  - Test component integration with hooks and browser APIs.
  - References: [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L74-L100), [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L26-L147)
- Error Boundaries:
  - Validate graceful degradation and fallback UIs.
  - Reference: [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L69-L81)

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L59-L68)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L69-L114)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L75-L86)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L26-L147)