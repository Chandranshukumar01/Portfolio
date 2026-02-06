# Testing & Deployment Planning

<cite>
**Referenced Files in This Document**
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md)
- [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md)
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md)
- [test.yml](file://.github/workflows/test.yml)
- [lint.yml](file://.github/workflows/lint.yml)
- [security.yml](file://.github/workflows/security.yml)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [package.json](file://frontend-astro/package.json)
- [tsconfig.json](file://frontend-astro/tsconfig.json)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)
- [conftest.py](file://backend/tests/conftest.py)
- [test_security.py](file://backend/tests/test_security.py)
- [pytest.ini](file://backend/pytest.ini)
- [requirements.txt](file://backend/requirements.txt)
- [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md)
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
This document provides a comprehensive testing and deployment planning guide tailored to the project’s frontend Astro application and backend Python services. It consolidates pre-deployment quality assurance procedures, testing methodologies, automated pipeline integration, and release readiness criteria. The guide emphasizes reproducible testing workflows, structured verification protocols, and actionable quality gates to ensure reliable releases.

## Project Structure
The repository organizes testing and deployment assets across:
- Frontend Astro application with testing utilities and deployment configuration
- Backend Python services with unit tests and configuration
- GitHub Actions workflows for continuous integration, linting, security scanning, and Lighthouse CI
- Documentation artifacts for pre-deployment testing, verification, and implementation tracking

```mermaid
graph TB
subgraph "Frontend Astro"
FE_PKG["package.json"]
FE_TS["tsconfig.json"]
FE_TESTS["src/utils/testUtils.jsx"]
FE_DEPLOY["DEPLOYMENT.md"]
end
subgraph "Backend Python"
BE_REQ["requirements.txt"]
BE_PYTEST["pytest.ini"]
BE_CONFT["backend/tests/conftest.py"]
BE_SEC["backend/tests/test_security.py"]
end
subgraph "CI Workflows"
WF_TEST["test.yml"]
WF_LINT["lint.yml"]
WF_SEC["security.yml"]
WF_LHCI["lighthouse-ci.yml"]
WF_HYDR["hydration-guard.yml"]
end
subgraph "Docs"
DOC_PRE["PRE_DEPLOYMENT_TESTING_GUIDE.md"]
DOC_RES["PRE_DEPLOYMENT_TEST_RESULTS.md"]
DOC_VER["VERIFICATION_CHECKLIST.md"]
DOC_IMPL["IMPLEMENTATION_CHECKLIST.md"]
end
FE_PKG --> WF_TEST
FE_PKG --> WF_LHCI
FE_PKG --> WF_HYDR
FE_TS --> FE_TESTS
FE_TESTS --> WF_TEST
BE_REQ --> BE_PYTEST
BE_CONFT --> BE_SEC
WF_TEST --> DOC_PRE
WF_LHCI --> DOC_PRE
WF_HYDR --> DOC_PRE
DOC_PRE --> DOC_RES
DOC_PRE --> DOC_VER
DOC_IMPL --> DOC_PRE
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L60)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [pytest.ini](file://backend/pytest.ini#L1-L7)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L1-L329)
- [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L1-L367)
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L1-L212)
- [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L60)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [pytest.ini](file://backend/pytest.ini#L1-L7)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L1-L329)
- [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L1-L367)
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L1-L212)
- [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

## Core Components
- Frontend testing and verification:
  - Unit/integration testing utilities and provider wrappers
  - Build, serve, and production verification steps
  - Lighthouse CI and hydration guard workflows
- Backend testing:
  - Pytest configuration and fixtures
  - Security and health endpoint tests
- Deployment:
  - Cloudflare Pages configuration and environment variable requirements
- Documentation:
  - Pre-deployment testing guide and results tracking
  - Verification checklist and implementation roadmap

Key implementation references:
- Frontend testing utilities and providers
  - [renderWithProviders](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
  - [createMockFunction](file://frontend-astro/src/utils/testUtils.jsx#L34-L37)
  - [wait](file://frontend-astro/src/utils/testUtils.jsx#L44-L44)
  - [mockMatchMedia](file://frontend-astro/src/utils/testUtils.jsx#L51-L65)
- Frontend build and deployment
  - [package.json scripts](file://frontend-astro/package.json#L5-L10)
  - [Cloudflare Pages deployment](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- Backend testing
  - [pytest.ini](file://backend/pytest.ini#L1-L7)
  - [conftest.py](file://backend/tests/conftest.py#L14-L34)
  - [test_security.py](file://backend/tests/test_security.py#L10-L37)
  - [requirements.txt](file://backend/requirements.txt#L1-L19)

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [package.json](file://frontend-astro/package.json#L1-L60)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [pytest.ini](file://backend/pytest.ini#L1-L7)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [requirements.txt](file://backend/requirements.txt#L1-L19)

## Architecture Overview
The testing and deployment architecture integrates local verification with automated CI checks and cloud deployment.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant FE as "Frontend Astro"
participant CI as "GitHub Actions"
participant LHC as "Lighthouse CI"
participant SEC as "Security Scan"
participant CF as "Cloudflare Pages"
Dev->>FE : "Run local tests and builds"
FE-->>Dev : "Unit/integration results"
Dev->>CI : "Push branch"
CI->>FE : "Install deps, build, test"
CI->>LHC : "Run Lighthouse CI"
CI->>SEC : "Run security scan"
CI-->>Dev : "Workflow status"
Dev->>CF : "Deploy via Cloudflare Pages"
CF-->>Dev : "Live site verification"
```

**Diagram sources**
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)

## Detailed Component Analysis

### Pre-Deployment Testing Guide
This guide defines a repeatable process for validating builds, bundles, performance, accessibility, cross-browser compatibility, functionality, and network/console health. It includes:
- Automated checks and manual verification steps
- Lighthouse desktop/mobile audits and Core Web Vitals measurement
- Network throttling and long task detection
- Accessibility and image optimization checks
- Cross-browser and functionality verification
- Results documentation and prioritization

Practical examples:
- Build verification and bundle analysis
  - [Build commands and expectations](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L54-L70)
- Lighthouse desktop and mobile audits
  - [Audit steps and metrics recording](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L86-L116)
- Performance testing under throttling
  - [Slow 3G and long task detection](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L122-L145)
- Accessibility and cross-browser checks
  - [Manual accessibility and cross-browser steps](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L151-L185)
- Functionality and console/network analysis
  - [Navigation, forms, and network checks](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L191-L229)

Quality gates and readiness criteria:
- Build completes without errors
- Bundle sizes recorded and analyzed
- Lighthouse scores captured (desktop/mobile)
- Core Web Vitals measured (including INP)
- Network throttling and long tasks identified
- Accessibility and cross-browser issues logged
- Functionality verified across pages
- Console and network issues documented

**Section sources**
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L1-L329)

### Pre-Deployment Test Results Documentation
This template documents outcomes across build, Lighthouse, performance, accessibility, image optimization, cross-browser, functionality, console/network, long tasks, and memory/performance. It also provides a prioritized critical issues summary and next steps.

Key elements:
- Build and production verification checklist
  - [Build and production test entries](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L10-L53)
- Lighthouse desktop/mobile results and opportunities
  - [Desktop and mobile audit sections](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L56-L104)
- Performance testing and bundle analysis
  - [Network throttling and bundle analysis](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L107-L148)
- Accessibility and image optimization
  - [Color contrast, screen reader, image format/loading](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L151-L191)
- Cross-browser and functionality testing
  - [Browser and functionality checklists](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L194-L231)
- Console/network analysis and long tasks
  - [Console, network, and long task sections](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L234-L271)
- Critical issues summary and metrics
  - [Priority issues and metrics table](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L287-L340)

**Section sources**
- [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L1-L367)

### Verification Checklist
This checklist provides quick verification steps for build, dev server, visual checks, automated tests, coverage, performance, and code verification. It also includes troubleshooting guidance and success criteria.

Examples:
- Quick verification (build, dev server, visual checks)
  - [Quick verification steps](file://docs/archive/VERIFICATION_CHECKLIST.md#L7-L48)
- Automated tests and coverage
  - [Test and coverage commands](file://docs/archive/VERIFICATION_CHECKLIST.md#L52-L75)
- Performance verification (Lighthouse and Web Vitals)
  - [Lighthouse and Web Vitals targets](file://docs/archive/VERIFICATION_CHECKLIST.md#L78-L111)
- Code verification (grep checks)
  - [Code verification examples](file://docs/archive/VERIFICATION_CHECKLIST.md#L116-L133)
- Troubleshooting and success criteria
  - [Troubleshooting and success items](file://docs/archive/VERIFICATION_CHECKLIST.md#L137-L197)

**Section sources**
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L1-L212)

### Implementation Roadmap and Quality Gates
The implementation checklist tracks phased enhancements with zero-risk, low-risk, medium-risk, and advanced feature phases. It includes success criteria, rollback procedures, and documentation updates.

Highlights:
- Zero-risk enhancements (Project Metrics, micro-interactions, narratives)
  - [Phase 1 items](file://docs/IMPLEMENTATION_CHECKLIST.md#L32-L88)
- Low-risk dependencies (React 19 compiler, WebGPU)
  - [Phase 2 items](file://docs/IMPLEMENTATION_CHECKLIST.md#L92-L150)
- Medium-risk decision (Motion vs Framer Motion)
  - [Decision and migration steps](file://docs/IMPLEMENTATION_CHECKLIST.md#L152-L213)
- Advanced features (particle systems, shaders, scroll particles, enhanced 3D)
  - [Phase 4 items](file://docs/IMPLEMENTATION_CHECKLIST.md#L215-L322)
- React 19 concurrent features and optimizations
  - [Phase 5 items](file://docs/IMPLEMENTATION_CHECKLIST.md#L325-L404)
- Final verification and rollback procedures
  - [Final verification and rollback](file://docs/IMPLEMENTATION_CHECKLIST.md#L408-L486)

**Section sources**
- [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

### Frontend Testing Environment Setup and Automated Procedures
- Testing utilities and providers
  - Provider wrapper for routing and theming
    - [renderWithProviders](file://frontend-astro/src/utils/testUtils.jsx#L17-L27)
  - Mock helpers and utilities
    - [createMockFunction](file://frontend-astro/src/utils/testUtils.jsx#L34-L37)
    - [wait](file://frontend-astro/src/utils/testUtils.jsx#L44-L44)
    - [mockMatchMedia](file://frontend-astro/src/utils/testUtils.jsx#L51-L65)
- Build and script configuration
  - [package.json scripts](file://frontend-astro/package.json#L5-L10)
  - [TypeScript configuration](file://frontend-astro/tsconfig.json#L1-L20)
- Automated testing workflows
  - [Astro CI workflow](file://.github/workflows/test.yml#L1-L54)
  - [Lint workflow](file://.github/workflows/lint.yml#L1-L32)
  - [Lighthouse CI workflow](file://.github/workflows/lighthouse-ci.yml#L1-L42)
  - [Hydration guard workflow](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [package.json](file://frontend-astro/package.json#L1-L60)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

### Backend Testing Environment Setup and Automated Procedures
- Pytest configuration and fixtures
  - [pytest.ini](file://backend/pytest.ini#L1-L7)
  - [Database mock fixture](file://backend/tests/conftest.py#L14-L34)
- Security and health tests
  - [CORS and input validation tests](file://backend/tests/test_security.py#L10-L37)
- Dependencies
  - [requirements.txt](file://backend/requirements.txt#L1-L19)

**Section sources**
- [pytest.ini](file://backend/pytest.ini#L1-L7)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [requirements.txt](file://backend/requirements.txt#L1-L19)

### Deployment Planning and Release Preparation
- Cloudflare Pages deployment
  - [Build settings and environment variables](file://frontend-astro/DEPLOYMENT.md#L16-L39)
  - [Verification checklist post-deployment](file://frontend-astro/DEPLOYMENT.md#L48-L55)
- CI integration for deployment readiness
  - [Astro CI workflow](file://.github/workflows/test.yml#L1-L54)
  - [Lighthouse CI workflow](file://.github/workflows/lighthouse-ci.yml#L1-L42)
  - [Security scan workflow](file://.github/workflows/security.yml#L1-L19)
  - [Hydration guard workflow](file://.github/workflows/hydration-guard.yml#L1-L54)

Release readiness criteria:
- All CI jobs pass (build, test, lint, security, Lighthouse)
- Pre-deployment testing results are documented and reviewed
- Critical issues are addressed or mitigated
- Deployment environment variables are configured
- Post-deployment verification confirms live site behavior

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

## Dependency Analysis
This section maps testing and deployment dependencies across frontend, backend, and CI layers.

```mermaid
graph LR
FE_PKG["frontend-astro/package.json"] --> FE_TESTS["src/utils/testUtils.jsx"]
FE_PKG --> FE_DEPLOY["DEPLOYMENT.md"]
FE_PKG --> WF_TEST["test.yml"]
FE_PKG --> WF_LHCI["lighthouse-ci.yml"]
FE_PKG --> WF_HYDR["hydration-guard.yml"]
BE_REQ["backend/requirements.txt"] --> BE_PYTEST["pytest.ini"]
BE_PYTEST --> BE_CONFT["tests/conftest.py"]
BE_CONFT --> BE_SEC["tests/test_security.py"]
WF_TEST --> DOC_PRE["PRE_DEPLOYMENT_TESTING_GUIDE.md"]
WF_LHCI --> DOC_PRE
WF_HYDR --> DOC_PRE
DOC_PRE --> DOC_RES["PRE_DEPLOYMENT_TEST_RESULTS.md"]
DOC_PRE --> DOC_VER["VERIFICATION_CHECKLIST.md"]
DOC_IMPL["IMPLEMENTATION_CHECKLIST.md"] --> DOC_PRE
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L60)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [pytest.ini](file://backend/pytest.ini#L1-L7)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L1-L329)
- [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L1-L367)
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L1-L212)
- [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L60)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [pytest.ini](file://backend/pytest.ini#L1-L7)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L1-L329)
- [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L1-L367)
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L1-L212)
- [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L1-L523)

## Performance Considerations
- Bundle size and code splitting:
  - Monitor total JS/CSS sizes and largest chunks; optimize vendor bundles and remove unused dependencies
  - [Bundle analysis guidance](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L67-L81)
  - [Current bundle findings](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L131-L148)
- Core Web Vitals:
  - Prioritize INP, LCP, and CLS targets; measure under throttling conditions
  - [Lighthouse and CWV recording](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L86-L116)
  - [Metrics table and targets](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L331-L340)
- Long tasks and frame rate:
  - Identify and mitigate long tasks (>50ms); maintain smooth animations and 60fps
  - [Long task detection steps](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L134-L145)
  - [Performance observer guidance](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L259-L271)
- Image optimization:
  - Verify WebP/AVIF support and appropriate image formats/loading behavior
  - [Image optimization checklist](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L173-L191)
  - [Image testing entries](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L173-L191)

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Build failures:
  - Clean build artifacts and reinstall dependencies; rebuild
  - [Build failure steps](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L272-L278)
  - [Troubleshooting build](file://docs/archive/VERIFICATION_CHECKLIST.md#L139-L151)
- Large bundle size:
  - Analyze bundle composition; remove unused imports and deduplicate dependencies
  - [Bundle size guidance](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L280-L284)
  - [Current bundle findings](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L142-L147)
- Poor INP score:
  - Investigate long tasks and heavy animations; defer non-critical work
  - [INP guidance](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L285-L289)
  - [Long task detection](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L134-L145)
- Accessibility issues:
  - Use DevTools Accessibility panel; verify contrast, ARIA labels, and keyboard navigation
  - [Accessibility steps](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L290-L294)
- Test failures:
  - Clear Jest cache and reinstall dependencies if needed
  - [Test troubleshooting](file://docs/archive/VERIFICATION_CHECKLIST.md#L153-L163)

**Section sources**
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L270-L294)
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L137-L163)

## Conclusion
This guide establishes a robust pre-deployment testing and deployment planning framework. By combining structured documentation, automated CI checks, and cloud-native deployment, teams can consistently validate quality, enforce performance targets, and prepare for reliable releases. The provided checklists, templates, and workflows enable scalable quality assurance across iterative enhancements.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: Testing Methodologies and Quality Gates
- Automated testing:
  - Frontend: Jest-based unit/integration tests with provider wrappers
    - [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
  - Backend: Pytest with mocked database connections
    - [conftest.py](file://backend/tests/conftest.py#L14-L34)
- Manual verification:
  - Pre-deployment testing guide and results documentation
    - [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L1-L329)
    - [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L1-L367)
- Quality gates:
  - Build success, test coverage, Lighthouse scores, Core Web Vitals, and post-deployment verification
    - [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L181-L197)
    - [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L408-L446)

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx#L1-L66)
- [conftest.py](file://backend/tests/conftest.py#L14-L34)
- [PRE_DEPLOYMENT_TESTING_GUIDE.md](file://docs/archive/PRE_DEPLOYMENT_TESTING_GUIDE.md#L1-L329)
- [PRE_DEPLOYMENT_TEST_RESULTS.md](file://docs/archive/PRE_DEPLOYMENT_TEST_RESULTS.md#L1-L367)
- [VERIFICATION_CHECKLIST.md](file://docs/archive/VERIFICATION_CHECKLIST.md#L181-L197)
- [IMPLEMENTATION_CHECKLIST.md](file://docs/IMPLEMENTATION_CHECKLIST.md#L408-L446)

### Appendix B: Deployment Workflows and Environment Setup
- Frontend deployment:
  - Cloudflare Pages configuration and environment variables
    - [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- CI workflows:
  - Build, test, lint, security, and Lighthouse CI
    - [test.yml](file://.github/workflows/test.yml#L1-L54)
    - [lint.yml](file://.github/workflows/lint.yml#L1-L32)
    - [security.yml](file://.github/workflows/security.yml#L1-L19)
    - [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
    - [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)