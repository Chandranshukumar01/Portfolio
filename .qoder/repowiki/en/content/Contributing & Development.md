# Contributing & Development

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [docs/README.md](file://docs/README.md)
- [.github/workflows/test.yml](file://.github/workflows/test.yml)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [frontend-astro/README.md](file://frontend-astro/README.md)
- [frontend-astro/package.json](file://frontend-astro/package.json)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/pytest.ini](file://backend/pytest.ini)
- [backend/config.py](file://backend/config.py)
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md)
- [docs/IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md)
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
This document consolidates contribution guidelines, development processes, and governance practices for the portfolio project. It explains how to set up the development environment, manage contributions, run tests and validations, and maintain code quality. It also outlines the CI protections, branch and release considerations, and practical workflows for contributors.

## Project Structure
The repository is organized into:
- frontend-astro: Astro-based static site with React, animations, and performance tooling
- backend: Optional FastAPI service with database configuration and basic routes
- docs: Comprehensive documentation and operational status
- .github/workflows: CI pipelines for building, testing, linting, security scanning, hydration guard, and Lighthouse CI
- Root README and supporting files for quick start and overview

```mermaid
graph TB
A["Root README.md"] --> B["frontend-astro/README.md"]
A --> C["docs/README.md"]
A --> D[".github/workflows/*"]
A --> E["backend/"]
A --> F["docs/"]
B --> B1["frontend-astro/package.json"]
D --> D1["test.yml"]
D --> D2["lint.yml"]
D --> D3["security.yml"]
D --> D4["hydration-guard.yml"]
D --> D5["lighthouse-ci.yml"]
E --> E1["backend/requirements.txt"]
E --> E2["backend/pytest.ini"]
E --> E3["backend/config.py"]
F --> F1["docs/CURRENT_STATUS.md"]
F --> F2["docs/PROJECT_OVERVIEW.md"]
F --> F3["docs/IMPLEMENTATION_CHECKLIST.md"]
```

**Diagram sources**
- [README.md](file://README.md#L1-L386)
- [frontend-astro/README.md](file://frontend-astro/README.md#L1-L46)
- [docs/README.md](file://docs/README.md#L1-L46)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L77)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/config.py](file://backend/config.py#L1-L57)
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L1-L139)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L1-L584)
- [docs/IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

**Section sources**
- [README.md](file://README.md#L114-L152)
- [frontend-astro/README.md](file://frontend-astro/README.md#L13-L26)
- [docs/README.md](file://docs/README.md#L1-L46)

## Core Components
- Frontend (Astro + React): Static site with selective hydration, animations, and performance tooling
- Backend (FastAPI): Optional service with environment-driven configuration and basic routes
- CI Pipelines: Automated build, test, lint, security, hydration guard, and Lighthouse CI
- Documentation: Authoritative status, project overview, and implementation checklists

**Section sources**
- [frontend-astro/README.md](file://frontend-astro/README.md#L1-L46)
- [backend/config.py](file://backend/config.py#L1-L57)
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L1-L139)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L1-L584)

## Architecture Overview
The development and contribution architecture centers around:
- A single source of truth for status and metrics
- CI-driven quality gates (build, test, lint, security, hydration guard, Lighthouse)
- Optional backend with environment-driven configuration
- Documentation-driven workflows for feature implementation and rollbacks

```mermaid
graph TB
Dev["Developer"] --> Repo["Repository"]
Repo --> CI["GitHub Actions"]
CI --> Build["Build Job"]
CI --> Test["Test Job"]
CI --> Lint["Lint Job"]
CI --> Security["Security Scan"]
CI --> Hydration["Hydration Guard"]
CI --> LHCI["Lighthouse CI"]
Build --> Artifacts["Artifacts"]
Test --> Coverage["Coverage"]
Lint --> Report["ESLint Report"]
Security --> Secrets["Gitleaks"]
Hydration --> PW["Playwright Reports"]
LHCI --> LHReports["LHCI Reports"]
subgraph "Optional Backend"
BReq["backend/requirements.txt"]
BPY["backend/pytest.ini"]
BConfig["backend/config.py"]
end
subgraph "Documentation"
DocsCur["docs/CURRENT_STATUS.md"]
DocsProj["docs/PROJECT_OVERVIEW.md"]
DocsImpl["docs/IMPLEMENTATION_CHECKLIST.md"]
end
```

**Diagram sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/config.py](file://backend/config.py#L1-L57)
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L1-L139)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L1-L584)
- [docs/IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

## Detailed Component Analysis

### Development Environment Setup
- Frontend (Astro + React)
  - Prerequisites: Node.js and npm/yarn
  - Commands: dev, build, preview
- Backend (FastAPI)
  - Prerequisites: Python 3.9+, pip
  - Dependencies: managed via requirements.txt
  - Configuration: environment variables via python-dotenv and config.py
- Documentation
  - Authoritative status and project overview guide contributors to the right docs

Practical example paths:
- [frontend-astro/README.md](file://frontend-astro/README.md#L28-L38)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/config.py](file://backend/config.py#L1-L57)
- [docs/README.md](file://docs/README.md#L9-L27)

**Section sources**
- [frontend-astro/README.md](file://frontend-astro/README.md#L28-L38)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/config.py](file://backend/config.py#L1-L57)
- [docs/README.md](file://docs/README.md#L9-L27)

### Contribution Workflow
- Branching
  - Use feature branches for changes; open Pull Requests against main
  - CI runs on push/PR for build, test, lint, security, hydration guard, and Lighthouse
- Testing and Validation
  - Unit tests: run via npm test (frontend) or pytest (backend)
  - Hydration guard: Playwright-based checks for hydration mismatches
  - Lighthouse CI: automated performance auditing
- Code Style and Linting
  - ESLint configured to lint JavaScript, TypeScript, JSX, and Astro files
- Security
  - Gitleaks action scans for secrets on push/PR

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant GH as "GitHub"
participant CI as "Actions"
participant Build as "Build Job"
participant Test as "Test Job"
participant Lint as "Lint Job"
participant Sec as "Security Scan"
participant Hyd as "Hydration Guard"
participant LHC as "Lighthouse CI"
Dev->>GH : Push branch / Open PR
GH->>CI : Trigger workflows
CI->>Build : npm run build (frontend-astro)
CI->>Test : npm test / pytest
CI->>Lint : ESLint across JS/TS/Astro
CI->>Sec : Gitleaks scan
CI->>Hyd : Playwright hydration checks
CI->>LHC : LHCI autorun
CI-->>GH : Artifact uploads and statuses
```

**Diagram sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

**Section sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

### Testing Requirements
- Frontend
  - Unit tests via npm test
  - Hydration guard via Playwright (runs in CI)
  - Lighthouse CI for automated performance checks
- Backend
  - Tests via pytest with configured discovery patterns
  - Dependencies include pytest, black, isort, flake8 for quality tooling

```mermaid
flowchart TD
Start(["Run Tests"]) --> FE{"Frontend?"}
FE --> |Yes| FETest["npm test"]
FE --> |No| BE{"Backend?"}
BE --> |Yes| PYTest["pytest"]
BE --> |No| End(["Done"])
FETest --> Hyd["Hydration Guard (Playwright)"]
PYTest --> End
Hyd --> End
```

**Diagram sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L32-L54)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L32-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L28-L32)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)

**Section sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L32-L54)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L32-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L28-L32)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)

### Code Review Processes
- CI Enforced Gates
  - Build, test, lint, security, hydration guard, and Lighthouse checks run on every push/PR
- Reporting
  - ESLint JSON report, Playwright and LHCI artifacts uploaded as GitHub Actions artifacts
- Documentation Alignment
  - Use CURRENT_STATUS.md for authoritative status and gaps
  - Use PROJECT_OVERVIEW.md for quick start and patterns
  - Use IMPLEMENTATION_CHECKLIST.md for stepwise feature work and rollback procedures

**Section sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L26-L30)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L37-L52)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L34-L41)
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L1-L139)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L1-L584)
- [docs/IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

### Development Best Practices
- Performance Gating
  - Respect user preferences (reduced motion) and device capabilities
  - Use performance-gated components and defer non-essential work
- Deterministic Hydration
  - Avoid non-deterministic computations during initial render
  - Defer client-only reads/writes to effects
- Build and Bundle Optimization
  - Leverage configured optimizations and analyze bundles
- Accessibility and UX
  - Respect reduced motion, ARIA labels, keyboard navigation, and focus management

**Section sources**
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L284-L328)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L448-L482)
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L68-L94)

### Issue Tracking, Feature Requests, and Pull Request Guidelines
- Issue Tracking
  - Use repository issues to track bugs, enhancements, and tasks
- Feature Requests
  - Propose changes aligned with documented implementation checklists and performance goals
- Pull Request Guidelines
  - Include rationale, test coverage updates, and performance impact notes
  - Ensure CI passes and artifacts are reviewed

[No sources needed since this section provides general guidance]

### Branch Management and Release Procedures
- Branching Strategy
  - Feature branches merged via PRs targeting main
- Releases
  - Tag releases as needed; upload CI artifacts for verification
- CI Protections
  - Hydration guard and Lighthouse CI act as regression blockers

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

### Project Governance and Community Guidelines
- Governance Model
  - Decisions guided by CURRENT_STATUS.md and PROJECT_OVERVIEW.md
- Community Guidelines
  - Follow established documentation paths and CI requirements
  - Provide reproducible environments and clear failure modes

**Section sources**
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L1-L139)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L1-L584)

## Dependency Analysis
- Frontend Dependencies (Astro + React)
  - Managed via package.json with Astro integrations, React, Tailwind v4, and animation libraries
- Backend Dependencies
  - Managed via requirements.txt with FastAPI, Uvicorn, Motor, Pydantic, and testing/formatting tools
- CI Tooling
  - Actions for build, test, lint, security, hydration guard, and Lighthouse

```mermaid
graph LR
Pkg["frontend-astro/package.json"] --> Astro["Astro"]
Pkg --> React["React"]
Pkg --> Tailwind["Tailwind v4"]
Pkg --> Anim["GSAP / Framer Motion"]
Req["backend/requirements.txt"] --> FastAPI["FastAPI"]
Req --> Uvicorn["Uvicorn"]
Req --> Motor["Motor"]
Req --> Pydantic["Pydantic"]
Req --> TestTools["pytest, black, isort, flake8"]
```

**Diagram sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L77)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)

**Section sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L77)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)

## Performance Considerations
- Deterministic Hydration
  - Defer hydration to avoid mismatches; avoid non-deterministic values during render
- Performance Gating
  - Gate heavy features based on device capabilities and user preferences
- Bundle and Runtime Optimization
  - Analyze bundles, leverage compression, and minimize long tasks

**Section sources**
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L100-L113)
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L284-L328)

## Troubleshooting Guide
- Build Failures
  - Clear caches and reinstall dependencies
- Animation and 3D Feature Issues
  - Verify reduced motion and device capability thresholds
- Lighthouse Score Variance
  - Re-run LHCI and validate console audits and hydration checks

**Section sources**
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L409-L435)
- [docs/CURRENT_STATUS.md](file://docs/CURRENT_STATUS.md#L124-L129)

## Conclusion
This guide consolidates the portfolio project’s contribution and development practices. By aligning with CI gates, documentation, and performance/quality standards, contributors can reliably deliver changes that uphold the project’s “Wow Within Guardrails” philosophy.

## Appendices

### Practical Examples
- Adding a New Component
  - Follow patterns for reduced motion and performance
  - Integrate into appropriate route and verify tests/build
- Modifying Data
  - Update mock data and verify display across pages
- Testing Performance Gating
  - Validate fallback behavior on lower-end devices

**Section sources**
- [docs/PROJECT_OVERVIEW.md](file://docs/PROJECT_OVERVIEW.md#L353-L380)
- [docs/IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L32-L90)