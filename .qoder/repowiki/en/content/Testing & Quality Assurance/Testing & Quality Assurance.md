# Testing & Quality Assurance

<cite>
**Referenced Files in This Document**
- [test.yml](file://.github/workflows/test.yml)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [lint.yml](file://.github/workflows/lint.yml)
- [security.yml](file://.github/workflows/security.yml)
- [package.json](file://frontend-astro/package.json)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)
- [conftest.py](file://backend/tests/conftest.py)
- [pytest.ini](file://backend/pytest.ini)
- [test_security.py](file://backend/tests/test_security.py)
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
This document describes the testing and quality assurance strategy for the portfolio project. It covers frontend component testing with Jest and React Testing Library, performance testing, hydration guard testing with Playwright, backend Python testing, and the CI/CD pipeline implemented via GitHub Actions. It also documents security scanning, code quality standards, accessibility testing approaches, and practical guidelines for maintaining and extending the testing ecosystem.

## Project Structure
The testing and QA surface spans three primary areas:
- Frontend Astro application with Jest/RTL component tests and Playwright hydration guards
- Backend Python application with pytest-based tests
- GitHub Actions workflows orchestrating builds, tests, security scans, and performance audits

```mermaid
graph TB
subgraph "CI/CD"
T[".github/workflows/test.yml"]
H[".github/workflows/hydration-guard.yml"]
L[".github/workflows/lighthouse-ci.yml"]
S[".github/workflows/security.yml"]
Y[".github/workflows/lint.yml"]
end
subgraph "Frontend Astro"
P["frontend-astro/package.json"]
C1["src/hooks/__tests__/usePerformanceGate.test.js"]
C2["src/components/__tests__/ProjectMetrics.test.jsx"]
C3["src/components/__tests__/SkillsGalaxy.test.jsx"]
C4["src/components/__tests__/TiltCard.test.jsx"]
U["src/utils/testUtils.jsx"]
end
subgraph "Backend Python"
PYI["backend/pytest.ini"]
PCF["backend/tests/conftest.py"]
PST["backend/tests/test_security.py"]
end
T --> P
H --> P
L --> P
Y --> P
T --> C1
T --> C2
T --> C3
T --> C4
T --> U
T --> PYI
T --> PCF
T --> PST
```

**Diagram sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [pytest.ini](file://backend/pytest.ini#L1-L7)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [test_security.py](file://backend/tests/test_security.py)

**Section sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [package.json](file://frontend-astro/package.json#L1-L77)

## Core Components
- Frontend component tests: Jest + React Testing Library with shared provider wrappers and utilities
- Performance gate hook tests: Behavioral assertions for reduced motion, data saver, device capabilities, and URL query overrides
- Accessibility and rendering tests: Assertions on roles, labels, and presence of content
- Hydration guard tests: Playwright cross-browser checks for SSR hydration correctness
- Backend tests: pytest fixtures and HTTP client for API testing
- CI/CD: Automated linting, testing, security scanning, and performance auditing

**Section sources**
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [pytest.ini](file://backend/pytest.ini#L1-L7)

## Architecture Overview
The testing architecture integrates frontend and backend tests with CI workflows that enforce quality gates across linting, unit/component tests, hydration validation, security scanning, and performance auditing.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant GH as "GitHub Actions"
participant FE as "Frontend Astro"
participant BE as "Backend Python"
participant PW as "Playwright"
participant LH as "Lighthouse"
Dev->>GH : Push/Pull Request
GH->>FE : Build and Test (Jest/RTL)
GH->>BE : Pytest
GH->>PW : Hydration Guard (multi-browser)
GH->>LH : Performance Audit
GH-->>Dev : Reports and Artifacts
```

**Diagram sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [security.yml](file://.github/workflows/security.yml#L1-L19)

## Detailed Component Analysis

### Frontend Component Testing with Jest and React Testing Library
- Provider wrapper pattern ensures routing and theming contexts are available during tests
- Utility helpers centralize matchMedia mocking and async waits
- Component tests assert rendering, accessibility attributes, and prop-driven behavior

Key test files and utilities:
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

```mermaid
flowchart TD
Start(["Render Component"]) --> Providers["Wrap with Providers<br/>BrowserRouter + ThemeProvider"]
Providers --> Props["Apply Props / Defaults"]
Props --> Asserts["Assert DOM, Roles, Labels, Classes"]
Asserts --> End(["Test Complete"])
```

**Diagram sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L59-L68)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L74-L91)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L43-L113)

**Section sources**
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

### Performance Testing Methodologies
- Device capability detection via navigator properties and media queries
- Reduced motion preference respected to disable heavy animations
- Data saver mode and connection type thresholds enforced
- Optional URL query override to force capability levels for testing

```mermaid
flowchart TD
A["Start Hook"] --> B["Read matchMedia / navigator / URL"]
B --> C{"Reduced Motion?"}
C --> |Yes| D["Return meetsThreshold=false"]
C --> |No| E{"Data Saver On?"}
E --> |Yes| D
E --> |No| F{"Device Memory / Cores OK?"}
F --> |No| D
F --> |Yes| G{"Connection Type OK?"}
G --> |No| D
G --> |Yes| H["Return meetsThreshold=true"]
```

**Diagram sources**
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L34-L84)

**Section sources**
- [usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)

### Hydration Guard Testing with Playwright
- Multi-browser matrix (Chromium, Firefox, WebKit) validates SSR hydration correctness
- Heavy guard checks executed via a dedicated script target
- ESLint report generation and artifact upload for diagnostics

```mermaid
sequenceDiagram
participant GH as "GitHub Actions"
participant PW as "Playwright"
GH->>PW : Install Browser(s)
GH->>PW : Run guard : heavy (per project)
PW-->>GH : Report + Screenshots
GH->>GH : Upload artifacts (reports, results)
```

**Diagram sources**
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L34-L51)

**Section sources**
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

### Backend Python Testing with pytest
- Async client fixture configured with ASGI transport for API tests
- Database connection mocked globally to avoid real DB during tests
- Centralized pytest configuration for discovery and async mode

```mermaid
classDiagram
class Conftest {
+fixture mock_db()
+fixture async_client()
}
class PytestIni {
+asyncio_mode
+testpaths
+python_files
+python_classes
+python_functions
}
Conftest <.. PytestIni : "configured by"
```

**Diagram sources**
- [conftest.py](file://backend/tests/conftest.py#L14-L39)
- [pytest.ini](file://backend/pytest.ini#L1-L7)

**Section sources**
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [pytest.ini](file://backend/pytest.ini#L1-L7)

### CI/CD Pipeline Implementation
- Astro CI workflow builds and runs tests in the frontend-astro directory
- Lint workflow runs ESLint across JS/TS/Astro files
- Security workflow runs Gitleaks to detect secrets
- Lighthouse CI workflow builds and audits performance
- Hydration Guard workflow runs Playwright tests across browsers

```mermaid
graph LR
A["Push/Pull Request"] --> B["Lint"]
A --> C["Astro CI (Build/Test)"]
C --> D["Hydration Guard (Playwright)"]
C --> E["Lighthouse CI"]
A --> F["Security Scan"]
```

**Diagram sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

## Dependency Analysis
- Frontend dependencies include Astro, React, Radix UI, Tailwind, Sentry, and testing libraries
- CI workflows depend on Node.js 20 and npm caching for speed
- Backend depends on pytest, httpx, and ASGI app for testing

```mermaid
graph TB
P["frontend-astro/package.json"]
T1["Jest/RTL"]
T2["Playwright"]
T3["Pytest/httpx"]
L["ESLint"]
S["Gitleaks"]
P --> T1
P --> T2
P --> L
P --> S
P --> T3
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [pytest.ini](file://backend/pytest.ini#L1-L7)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [pytest.ini](file://backend/pytest.ini#L1-L7)

## Performance Considerations
- Prefer lightweight component mocks for 3D and animation-heavy components to keep tests fast
- Use provider wrappers sparingly; only include necessary context providers to minimize render overhead
- Leverage URL query params to simulate device capabilities in tests for performance gating scenarios
- Keep hydration guard tests focused on critical paths and leverage browser matrix to catch cross-browser regressions efficiently

## Troubleshooting Guide
Common issues and resolutions:
- Missing matchMedia in tests: Use the provided mock helper to define window.matchMedia behavior
- 3D/animation libraries causing instability: Mock @react-three/fiber, @react-three/drei, and motion libraries as shown in component tests
- Asynchronous state updates: Use waitFor and async render utilities to assert state transitions
- Backend DB connectivity in tests: Fixture automatically mocks DB connections; ensure no direct DB calls bypass the fixture
- CI flakiness: Verify Node/npm caching and working directory settings align with workflow definitions

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L51-L65)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L36-L45)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L31-L35)
- [conftest.py](file://backend/tests/conftest.py#L14-L28)

## Conclusion
The portfolio’s testing and QA strategy combines robust frontend component tests, backend API tests, cross-browser hydration validation, automated linting, security scanning, and performance auditing. The CI/CD workflows enforce quality at every stage, while shared utilities and provider wrappers streamline test authoring and maintenance.

## Appendices

### Security Testing Procedures
- Gitleaks action scans commits for secrets; configure repository secrets as needed
- Keep dependencies updated and monitor for vulnerabilities

**Section sources**
- [security.yml](file://.github/workflows/security.yml#L1-L19)

### Code Quality Standards
- Enforce linting across JavaScript, TypeScript, JSX, and Astro files
- Use consistent test naming and structure aligned with existing patterns
- Maintain small, focused tests with clear assertions

**Section sources**
- [lint.yml](file://.github/workflows/lint.yml#L26-L30)

### Accessibility Testing Approaches
- Assert roles and labels for interactive elements
- Verify presence of descriptive text and ARIA attributes
- Ensure components remain usable under reduced motion preferences

**Section sources**
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L59-L68)

### Practical Examples and Best Practices
- Use the shared provider wrapper for rendering components that rely on routing or theming
- Mock external libraries and browser APIs to isolate component behavior
- Add tests for optional props and edge cases (e.g., disabled animations, low-end devices)
- For backend tests, rely on the async client fixture and mocked DB to avoid side effects

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L74-L91)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L74-L113)
- [conftest.py](file://backend/tests/conftest.py#L37-L39)

### Guidelines for Adding New Tests
- Place component tests alongside the component under src/components/__tests__
- Place hook tests under src/hooks/__tests__
- Use the shared render wrapper for components requiring providers
- Add or update CI workflows if new test targets or scripts are introduced

**Section sources**
- [ProjectMetrics.test.jsx](file://frontend-astro/src/components/__tests__/ProjectMetrics.test.jsx#L1-L79)
- [SkillsGalaxy.test.jsx](file://frontend-astro/src/components/__tests__/SkillsGalaxy.test.jsx#L1-L102)
- [TiltCard.test.jsx](file://frontend-astro/src/components/__tests__/TiltCard.test.jsx#L1-L115)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)