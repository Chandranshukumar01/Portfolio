# CI/CD Pipeline

<cite>
**Referenced Files in This Document**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml)
- [.github/workflows/test.yml](file://.github/workflows/test.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [frontend-astro/package.json](file://frontend-astro/package.json)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [frontend-astro/src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js)
- [frontend-astro/src/utils/testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)
- [backend/pytest.ini](file://backend/pytest.ini)
- [backend/tests/conftest.py](file://backend/tests/conftest.py)
- [backend/tests/test_security.py](file://backend/tests/test_security.py)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/config.py](file://backend/config.py)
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
This document describes the CI/CD pipeline implemented with GitHub Actions for a full-stack portfolio project. It covers the orchestration of multiple workflow files across linting, unit and integration testing, security scanning, hydration guard validation, and automated performance reporting. The pipeline integrates frontend and backend quality gates, artifact management, and provides guidance for extending the system with additional quality checks and deployment automation.

## Project Structure
The CI/CD workflows are defined under the repository’s GitHub Actions workflow directory. Each workflow file targets a distinct quality domain and can be triggered on push or pull request events against the main branch. The frontend Astro application defines scripts for building, testing, and performance reporting, while the backend Python application uses pytest for API testing and environment-driven configuration.

```mermaid
graph TB
subgraph "GitHub Actions Workflows"
L[".github/workflows/lint.yml"]
T[".github/workflows/test.yml"]
S[".github/workflows/security.yml"]
HG[".github/workflows/hydration-guard.yml"]
LH[".github/workflows/lighthouse-ci.yml"]
end
subgraph "Frontend Astro"
PJSON["frontend-astro/package.json"]
ACFG["frontend-astro/astro.config.mjs"]
HOOK["frontend-astro/src/hooks/usePerformanceGate.js"]
HT["frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js"]
TU["frontend-astro/src/utils/testUtils.jsx"]
end
subgraph "Backend Python"
PYI["backend/pytest.ini"]
CF["backend/tests/conftest.py"]
SEC["backend/tests/test_security.py"]
REQ["backend/requirements.txt"]
CFG["backend/config.py"]
end
L --> PJSON
T --> PJSON
HG --> PJSON
LH --> PJSON
T --> PYI
T --> CF
T --> SEC
T --> CFG
HG --> HOOK
HG --> HT
HG --> TU
```

**Diagram sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L60)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [frontend-astro/src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [frontend-astro/src/utils/testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L19)
- [backend/config.py](file://backend/config.py#L1-L57)

**Section sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L60)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L19)
- [backend/config.py](file://backend/config.py#L1-L57)

## Core Components
- Linting workflow: Runs ESLint on Astro and TypeScript files in the frontend project.
- Astro CI workflow: Builds the frontend and runs unit tests.
- Security scan workflow: Executes a secret leak detection scan.
- Hydration Guard workflow: Matrix-based Playwright tests across browsers, plus ESLint reporting and artifact uploads.
- Lighthouse CI workflow: Builds the frontend and runs automated performance audits, uploading reports as artifacts.

These workflows collectively enforce code quality, security, hydration correctness, and performance standards.

**Section sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

## Architecture Overview
The CI/CD architecture separates concerns across multiple workflows, each targeting a specific quality gate. Frontend and backend testing are orchestrated independently, with shared artifact storage for diagnostics. The hydration guard workflow extends testing to cross-browser hydration validation, while Lighthouse CI provides automated performance baselining.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant GH as "GitHub Actions"
participant LINT as "Lint Workflow"
participant TEST as "Astro CI Workflow"
participant SEC as "Security Scan"
participant HG as "Hydration Guard"
participant LH as "Lighthouse CI"
Dev->>GH : Push/PR to main
GH->>LINT : Trigger lint.yml
GH->>TEST : Trigger test.yml
GH->>SEC : Trigger security.yml
GH->>HG : Trigger hydration-guard.yml
GH->>LH : Trigger lighthouse-ci.yml
LINT-->>GH : Lint results
TEST-->>GH : Build + Unit test results
SEC-->>GH : Secret scan results
HG-->>GH : Browser tests + ESLint JSON + artifacts
LH-->>GH : Lighthouse reports + artifacts
```

**Diagram sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

## Detailed Component Analysis

### Linting Workflow
- Purpose: Enforce frontend code quality via ESLint across JavaScript, TypeScript, Astro, and JSX files.
- Behavior: Checks out code, sets up Node.js, installs frontend dependencies, and runs ESLint with a permissive failure mode to allow PR reviews to proceed while surfacing issues.

```mermaid
flowchart TD
Start(["Trigger: push/pull_request"]) --> Checkout["Checkout repository"]
Checkout --> SetupNode["Setup Node.js 20 with npm cache"]
SetupNode --> InstallDeps["Install frontend dependencies"]
InstallDeps --> RunESLint["Run ESLint on supported file types"]
RunESLint --> Report["Report lint findings"]
Report --> End(["Complete"])
```

**Diagram sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)

**Section sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)

### Astro CI Workflow
- Purpose: Build the frontend and run unit tests.
- Behavior: Uses a single job to checkout, set up Node.js, install dependencies, build, and run tests. The working directory is scoped to the frontend project.

```mermaid
flowchart TD
Start(["Trigger: push/pull_request"]) --> Checkout["Checkout repository"]
Checkout --> SetupNode["Setup Node.js 20 with npm cache"]
SetupNode --> InstallDeps["Install dependencies"]
InstallDeps --> Build["Build Astro"]
Build --> Test["Run unit tests"]
Test --> End(["Complete"])
```

**Diagram sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)

**Section sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)

### Security Scan Workflow
- Purpose: Detect secrets and sensitive data leaks using a dedicated scanner.
- Behavior: Checks out the repository with full history depth and runs a security action with the built-in token.

```mermaid
flowchart TD
Start(["Trigger: push/pull_request"]) --> Checkout["Checkout with full depth"]
Checkout --> RunScan["Run secret leak scanner"]
RunScan --> Report["Security report"]
Report --> End(["Complete"])
```

**Diagram sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)

**Section sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)

### Hydration Guard Workflow (Playwright)
- Purpose: Cross-browser hydration validation and diagnostics.
- Behavior: Matrix strategy runs tests across Chromium, Firefox, and WebKit. Installs browser dependencies, executes heavy guard checks, generates an ESLint JSON report, and uploads Playwright, test results, LHCI, and ESLint reports as artifacts.

```mermaid
sequenceDiagram
participant GH as "GitHub Actions"
participant Runner as "ubuntu-latest"
participant N as "Node.js 20"
participant PW as "Playwright"
participant ESL as "ESLint"
participant ART as "Artifacts"
GH->>Runner : Provision runner
Runner->>N : Setup Node.js
N->>PW : Install browsers (matrix)
PW->>PW : Run guard checks per browser
Runner->>ESL : Generate ESLint JSON report
Runner->>ART : Upload playwright-report, test-results, .lighthouseci, reports
```

**Diagram sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

### Lighthouse CI Workflow
- Purpose: Automated performance auditing post-build.
- Behavior: Builds the frontend, runs LHCI commands, and uploads Lighthouse reports as artifacts with extended retention.

```mermaid
flowchart TD
Start(["Trigger: push/pull_request"]) --> Checkout["Checkout repository"]
Checkout --> SetupNode["Setup Node.js 20 with npm cache"]
SetupNode --> InstallDeps["Install dependencies"]
InstallDeps --> Build["Build Astro"]
Build --> RunLH["Run Lighthouse CI"]
RunLH --> Upload["Upload Lighthouse reports"]
Upload --> End(["Complete"])
```

**Diagram sources**
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

**Section sources**
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

### Frontend Testing Infrastructure
- Scripts and tooling: The frontend defines scripts for development, building, and previewing, and includes linting-related dev dependencies.
- Configuration: Astro configuration enables server-side rendering, Cloudflare adapter, Sentry client instrumentation, Tailwind, and a bundle visualization plugin.
- Performance gating hook: A React hook evaluates device capabilities and user preferences to gate animations and effects, supporting hydration guard validation.
- Test utilities: Shared testing utilities support provider-wrapped rendering and media query mocking for hooks tests.

```mermaid
classDiagram
class UsePerformanceGate {
+useEffect()
+useState()
+evaluateGate()
+getSystemMetrics()
}
class TestUtils {
+renderWithProviders()
+createMockFunction()
+wait()
+mockMatchMedia()
}
UsePerformanceGate --> TestUtils : "consumes in tests"
```

**Diagram sources**
- [frontend-astro/src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [frontend-astro/src/utils/testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

**Section sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L60)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [frontend-astro/src/hooks/usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js](file://frontend-astro/src/hooks/__tests__/usePerformanceGate.test.js#L1-L149)
- [frontend-astro/src/utils/testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)

### Backend Testing Infrastructure
- Pytest configuration: Defines async mode, test discovery patterns, and pathing for Python tests.
- Conftest fixtures: Sets up an async HTTP client and mocks database connections to avoid external dependencies during tests.
- Security and health tests: Validates CORS behavior, input validation, and health endpoint availability.

```mermaid
flowchart TD
Start(["Pytest run"]) --> LoadCfg["Load pytest.ini"]
LoadCfg --> Fixtures["Apply conftest fixtures"]
Fixtures --> AsyncClient["Async HTTP client fixture"]
AsyncClient --> Tests["Execute test modules"]
Tests --> Results["Report results"]
Results --> End(["Complete"])
```

**Diagram sources**
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

**Section sources**
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L19)
- [backend/config.py](file://backend/config.py#L1-L57)

## Dependency Analysis
- Frontend dependencies: The Astro project relies on Astro, React, Sentry, Tailwind, and related tooling. Linting is supported by ESLint and associated plugins.
- Backend dependencies: The Python backend depends on FastAPI, Uvicorn, Motor (MongoDB), Pydantic, pytest, and linting/formatters (black, isort, flake8).
- Environment configuration: Backend configuration reads environment variables and validates required keys, enabling secure and flexible deployments.

```mermaid
graph LR
subgraph "Frontend"
A["Astro"]
R["React"]
S["Sentry"]
T["Tailwind"]
E["ESLint Plugins"]
end
subgraph "Backend"
F["FastAPI"]
U["Uvicorn"]
M["Motor"]
P["Pydantic"]
PY["pytest"]
L["Linters (black/isort/flake8)"]
end
A --> R
A --> S
A --> T
A --> E
F --> U
F --> M
F --> P
PY --> L
```

**Diagram sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L60)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L19)
- [backend/config.py](file://backend/config.py#L1-L57)

**Section sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L60)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L19)
- [backend/config.py](file://backend/config.py#L1-L57)

## Performance Considerations
- Caching: Node.js caching is configured in workflows to speed up dependency installation.
- Parallelization: The hydration guard workflow uses a matrix strategy to run browser-specific tests concurrently.
- Artifact retention: Reports are retained for extended periods to support historical analysis and regression tracking.
- Build stability: Using Ubuntu runners for builds avoids platform-specific path issues and improves reproducibility.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies:
- Missing environment variables: Backend configuration raises explicit errors when required variables are absent; ensure environment secrets are configured in the repository settings.
- Database connectivity in tests: The test fixture mocks database methods; verify that tests do not rely on live connections.
- Lint failures blocking PRs: The lint job continues on error to allow review; address reported issues in subsequent commits.
- Hydration test flakiness: Use the matrix strategy to isolate browser-specific issues and inspect uploaded Playwright reports.
- Lighthouse report availability: Confirm the LHCI script is present and that artifacts are downloaded from the workflow run.

**Section sources**
- [backend/config.py](file://backend/config.py#L12-L17)
- [backend/tests/conftest.py](file://backend/tests/conftest.py#L14-L34)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L28-L30)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L32-L35)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L31-L32)

## Conclusion
The CI/CD pipeline establishes robust quality gates across linting, unit testing, security scanning, hydration validation, and performance auditing. By leveraging GitHub Actions workflows, frontend and backend testing infrastructures, and artifact management, the project maintains high standards for code quality, security, and user experience. Extending the pipeline with additional quality checks and deployment automation is straightforward given the modular workflow design.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Best Practices
- Workflow configuration: Use separate YAML files for each quality domain to keep jobs focused and maintainable.
- Job dependencies: Chain jobs explicitly when downstream steps require upstream outputs (e.g., build artifacts for performance tests).
- Artifact management: Upload reports and logs with appropriate retention policies for traceability and debugging.
- Quality gates: Introduce new gates incrementally, starting with non-blocking steps to gather feedback before enforcing strict pass/fail conditions.

[No sources needed since this section provides general guidance]