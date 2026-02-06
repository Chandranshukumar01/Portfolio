# Testing Strategy

<cite>
**Referenced Files in This Document**
- [test.yml](file://.github/workflows/test.yml)
- [package.json](file://frontend-astro/package.json)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx)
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
This document outlines the comprehensive testing strategy for the portfolio project. It emphasizes component isolation, performance validation, and hydration guard testing. The strategy leverages a multi-layered testing pyramid: unit tests for isolated logic, integration tests for component behavior, and end-to-end testing for user workflows. The testing infrastructure integrates GitHub Actions for CI, Jest with React Testing Library for unit and integration tests, and dedicated hydration guard workflows to validate runtime behavior under varying device capabilities.

## Project Structure
The frontend testing ecosystem is organized around shared utilities, component tests, and hook tests. The CI pipeline executes builds and tests in a dedicated frontend-astro working directory. Hydration guard and Lighthouse CI workflows complement unit and integration tests to ensure robust runtime behavior and performance.

```mermaid
graph TB
subgraph "CI Workflows"
A["test.yml<br/>Runs tests in frontend-astro"]
B["hydration-guard.yml<br/>Hydration guard checks"]
C["lighthouse-ci.yml<br/>Performance audits"]
end
subgraph "Frontend Astro"
D["package.json<br/>Scripts and dependencies"]
E["src/utils/testUtils.jsx<br/>Shared test utilities"]
F["src/hooks/usePerformanceGate.js<br/>Performance gate logic"]
G["src/components/__tests__/*.test.jsx<br/>Component unit tests"]
H["src/hooks/__tests__/usePerformanceGate.test.js<br/>Hook unit tests"]
end
A --> D
B --> D
C --> D
G --> E
H --> E
F --> H
```

**Diagram sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)

**Section sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [package.json](file://frontend-astro/package.json#L1-L77)

## Core Components
- Shared test utilities encapsulate provider wrappers and helper functions to standardize rendering and mocking across tests.
- The performance gate hook evaluates device capabilities and user preferences to decide whether advanced animations should run, forming the basis for hydration guard testing.
- Component and hook tests validate behavior in isolation and under controlled conditions.

Key responsibilities:
- testUtils.jsx: Provides renderWithProviders, mock creation helpers, async waits, and media query mocking.
- usePerformanceGate.js: Centralized logic for capability evaluation, threshold checks, and state transitions during hydration.

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

## Architecture Overview
The testing architecture spans CI orchestration, local test execution, and specialized runtime validations. The CI workflow installs dependencies, builds the Astro site, and runs tests. Hydration guard and Lighthouse workflows enforce runtime and performance guarantees.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant GH as "GitHub Actions"
participant CI as "Runner (ubuntu-latest)"
participant FA as "frontend-astro"
participant RT as "Runtime"
Dev->>GH : Push/Pull Request
GH->>CI : Trigger workflow
CI->>FA : Checkout repository
CI->>FA : Setup Node.js
CI->>FA : Install dependencies
CI->>FA : Build Astro
CI->>FA : Run tests
FA->>RT : Execute hydration guard checks
RT-->>FA : Results
FA-->>CI : Test summary
CI-->>GH : Status report
```

**Diagram sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)

## Detailed Component Analysis

### Testing Infrastructure and CI Orchestration
- CI Workflow: The test workflow runs on ubuntu-latest, sets up Node.js, installs dependencies, builds the Astro project, and executes tests via a script placeholder.
- Scripts and Dependencies: The frontend package.json defines development and production dependencies but does not include a test script. This implies tests are executed via a framework-specific mechanism or external CI configuration.
- Hydration Guard Workflow: Dedicated workflow validates hydration behavior across environments and device capabilities.
- Lighthouse CI Workflow: Complements testing with automated performance audits.

Practical implications:
- Ensure a test script exists in package.json or configure CI to invoke the appropriate test runner.
- Use the hydration guard workflow to assert runtime decisions made by the performance gate hook.

**Section sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)

### Unit Tests: Component Isolation
Unit tests focus on isolated component behavior and rendering under controlled providers. Tests leverage shared utilities to wrap components with necessary contexts.

Example patterns:
- Rendering with providers: Use the shared render wrapper to mount components with routing and theming contexts.
- Mocking user interactions: Employ mock functions and event handlers to simulate user actions.
- Snapshot and behavior assertions: Verify rendered output and component state transitions.

Representative test files:
- ProjectMetrics.test.jsx
- SkillsGalaxy.test.jsx
- TiltCard.test.jsx

Best practices:
- Keep tests deterministic by mocking external APIs and browser APIs.
- Use descriptive test names that reflect the scenario and expected outcome.
- Prefer asserting user-visible behavior over implementation details.

**Section sources**
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

### Integration Tests: Component and Hook Behavior
Integration tests validate how components and hooks collaborate, especially the performance gate hook’s evaluation logic and state updates.

Key areas:
- Capability evaluation: Assert thresholds for CPU cores, memory, and network type.
- Forced capability overrides: Validate behavior when forcing low/high capability via URL parameters.
- SSR and client-side differences: Confirm initial loading state and subsequent hydration updates.
- Reduced motion and save data: Ensure hook respects user preferences and network saving modes.

Representative test file:
- usePerformanceGate.test.js

Recommended patterns:
- Parameterize tests with synthetic metrics to cover boundary conditions.
- Simulate browser APIs (navigator.connection, hardwareConcurrency, deviceMemory) using mocks.
- Verify state transitions from loading to final decision.

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)

### Hydration Guard Testing
Hydration guard testing ensures that advanced features are enabled or disabled based on device capabilities and user preferences. The performance gate hook centralizes this logic.

Testing approach:
- Low capability devices: Expect animations to be disabled.
- High capability devices: Expect animations to be enabled.
- Forced capability overrides: Validate explicit low/high capability via URL parameters.
- SSR and static rendering: Confirm safe defaults during server-side rendering.
- Reduced motion and save data: Respect user preferences and network saving modes.

```mermaid
flowchart TD
Start(["Hydration Guard Evaluation"]) --> CheckSSR["Check SSR/Static Environment"]
CheckSSR --> |Yes| Default["Default to Disabled"]
CheckSSR --> |No| GetMetrics["Collect System Metrics"]
GetMetrics --> Forced["Check Forced Capability"]
Forced --> |Low| Disable["Disable Animations"]
Forced --> |High| Enable["Enable Animations"]
Forced --> |None| Thresholds["Evaluate Thresholds"]
Thresholds --> Meets{"Meets CPU/Memory/Network?"}
Meets --> |Yes| Enable
Meets --> |No| Disable
Default --> End(["State Set"])
Enable --> End
Disable --> End
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

### Testing Pyramids and Layered Validation
- Unit tests: Validate isolated logic and small units of behavior (e.g., hooks, utilities).
- Integration tests: Validate component interactions and cross-cutting concerns (e.g., provider wrapping, event handling).
- End-to-end tests: Validate user workflows and runtime behavior (e.g., hydration guard checks).

Complementary roles:
- Unit tests provide fast feedback and isolate failures.
- Integration tests catch provider and interaction issues.
- Hydration guard and Lighthouse workflows ensure real-world performance and runtime correctness.

[No sources needed since this section synthesizes previously cited information]

### Practical Implementation Patterns
- Provider Wrapping: Use the shared render wrapper to include routing and theming contexts consistently across tests.
- Mock Functions: Create reusable mock functions for callbacks and event handlers.
- Async Waits: Use helper utilities to await asynchronous operations and state changes.
- Media Query Mocking: Mock window.matchMedia to test responsive behavior deterministically.

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

### Mocking Strategies
- Browser APIs: Mock navigator.connection, hardwareConcurrency, deviceMemory, and WebGL support to simulate various device capabilities.
- Window APIs: Mock window.matchMedia to validate responsive behavior.
- Event Handlers: Use mock functions to simulate user interactions and verify handler invocations.

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L47-L65)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L54-L83)

### Test Organization
- Component tests: Located alongside components in __tests__ directories with descriptive filenames ending in .test.jsx.
- Hook tests: Located in src/hooks/__tests__ with filenames ending in .test.js.
- Shared utilities: Centralized in src/utils/testUtils.jsx to avoid duplication across tests.

**Section sources**
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

## Dependency Analysis
Testing dependencies and relationships:
- CI depends on frontend-astro working directory and installed dependencies.
- Component and hook tests depend on shared test utilities for consistent rendering and mocking.
- Hydration guard logic underpins hydration guard tests and runtime validations.

```mermaid
graph LR
Pkg["package.json"] --> CI["test.yml"]
Utils["testUtils.jsx"] --> CompTests["Component Tests"]
Utils --> HookTests["Hook Tests"]
Gate["usePerformanceGate.js"] --> HookTests
Gate --> Hydration["hydration-guard.yml"]
CI --> Hydration
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

## Performance Considerations
- CI performance: Running tests in the frontend-astro directory reduces path issues and improves caching.
- Deterministic mocking: Mocking browser APIs prevents flaky tests and ensures consistent performance evaluations.
- Hydration guard thresholds: Tuning thresholds balances enabling rich experiences while maintaining accessibility and performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing test script: Ensure a test script exists in package.json or update CI to invoke the test runner directly.
- Provider mismatches: Use the shared render wrapper to include all required providers consistently.
- Flaky browser API tests: Mock navigator and window APIs to eliminate environmental variability.
- Hydration timing: Await state transitions and use helper utilities to stabilize async behavior.

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

## Conclusion
The testing strategy combines CI-driven execution, shared utilities, and targeted hydration guard validations to ensure reliable, performant, and accessible user experiences. By isolating components, validating performance thresholds, and enforcing runtime checks, the project maintains quality across diverse environments and devices.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Best Practices and Naming Conventions
- Descriptive test names: Reflect scenarios and expected outcomes.
- File naming: Component tests use .test.jsx; hook tests use .test.js.
- Provider consistency: Always wrap components with the shared render wrapper.
- Mock discipline: Mock only what is necessary; avoid over-mocking.

[No sources needed since this section provides general guidance]