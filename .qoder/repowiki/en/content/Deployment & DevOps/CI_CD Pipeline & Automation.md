# CI/CD Pipeline & Automation

<cite>
**Referenced Files in This Document**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/test.yml](file://.github/workflows/test.yml)
- [frontend-astro/package.json](file://frontend-astro/package.json)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/pytest.ini](file://backend/pytest.ini)
- [backend/config.py](file://backend/config.py)
- [backend/models.py](file://backend/models.py)
- [lighthouse-verification.json](file://lighthouse-verification.json)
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
This document explains the CI/CD pipeline and automation processes implemented via GitHub Actions workflows. It covers frontend and backend quality gates, automated testing, security scanning, performance monitoring with Lighthouse CI, linting, and artifact management. It also outlines cross-team integration points, failure handling, optimization strategies, and operational guidance for debugging and continuous improvement.

## Project Structure
The CI/CD automation is centered around five workflows orchestrated under the .github/workflows directory. Each workflow targets a distinct quality dimension:
- Hydration Guard: Cross-browser Playwright checks for hydration correctness
- Lighthouse CI: Performance and observability reporting
- Lint: Static analysis for code quality
- Security Scan: Secret leak detection
- Astro CI: Frontend build and test jobs

```mermaid
graph TB
GH[".github/workflows"] --> HG["hydration-guard.yml"]
GH --> LC["lighthouse-ci.yml"]
GH --> LNT["lint.yml"]
GH --> SEC["security.yml"]
GH --> TST["test.yml"]
subgraph "Frontend (Astro)"
PKG["frontend-astro/package.json"]
CFG["frontend-astro/astro.config.mjs"]
end
subgraph "Backend (Python)"
REQ["backend/requirements.txt"]
PYI["backend/pytest.ini"]
CFG_PY["backend/config.py"]
MDL["backend/models.py"]
end
HG --> PKG
LC --> PKG
LNT --> PKG
TST --> PKG
TST --> PYI
TST --> REQ
SEC --> PKG
```

**Diagram sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L55)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L55)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)

## Core Components
- Hydration Guard (Playwright): Validates hydration across Chromium, Firefox, and WebKit; generates ESLint reports and uploads Playwright artifacts.
- Lighthouse CI: Builds the frontend and runs performance checks, uploading Lighthouse reports as artifacts.
- Lint: Runs ESLint across JavaScript, TypeScript, and Astro files with permissive failure behavior.
- Security Scan: Executes gitleaks to detect secrets in commits.
- Astro CI: Splits into build and test jobs; builds the Astro site and runs tests.

Key operational characteristics:
- All workflows run on ubuntu-latest runners and use Node.js 20 with npm ci caching.
- Working directories are scoped to frontend-astro for frontend tasks.
- Artifacts are uploaded for post-mortem analysis and long-term retention where applicable.

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)

## Architecture Overview
The CI/CD architecture separates concerns across workflows while sharing common infrastructure (Node.js setup, npm caching, and artifact storage). The frontend build and test jobs are decoupled to parallelize execution. Backend testing is coordinated via a separate job that installs Python dependencies and executes pytest with configured discovery.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant GH as "GitHub Actions"
participant HG as "Hydration Guard"
participant LC as "Lighthouse CI"
participant LINT as "Lint"
participant SEC as "Security Scan"
participant TST as "Astro CI"
Dev->>GH : Push/PR
GH->>HG : Run hydration guard
GH->>LC : Run Lighthouse CI
GH->>LINT : Run lint
GH->>SEC : Run gitleaks
GH->>TST : Run build and test
TST-->>GH : Results and artifacts
LC-->>GH : Reports and artifacts
HG-->>GH : Reports and artifacts
```

**Diagram sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)

## Detailed Component Analysis

### Hydration Guard (Playwright)
Purpose:
- Enforce hydration correctness across multiple browsers.
- Capture frontend diagnostics and static analysis artifacts.

Triggers:
- On push to main branch and pull requests.

Job configuration highlights:
- Matrix strategy for Chromium, Firefox, WebKit.
- Node.js 20 with npm ci caching scoped to frontend-astro.
- Playwright browser installation per matrix entry.
- Heavy guard checks executed via a dedicated script target.
- ESLint report generation regardless of test outcome.
- Artifact upload for Playwright reports, test results, LHCI, and ESLint reports with 14-day retention.

Quality gates:
- Tests are considered part of the quality gate; ESLint report generation is optional but encouraged.

Failure handling:
- ESLint step continues on error and does not block the workflow.
- Artifacts are uploaded even on failure for debugging.

Artifacts:
- playwright-report (14 days retention)

Customization examples:
- Add a new browser to the matrix.
- Introduce a “light” guard variant alongside the existing “heavy” guard.
- Extend ESLint configuration and adjust report output location.

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

### Lighthouse CI
Purpose:
- Measure and persist performance metrics for the built frontend.

Triggers:
- On push to main branch and pull requests.

Job configuration highlights:
- Node.js 20 with npm ci caching.
- Build step prior to running Lighthouse CI checks.
- Upload of Lighthouse reports as artifacts with 90-day retention.

Quality gates:
- Lighthouse thresholds can be enforced in downstream steps using the uploaded reports.

Failure handling:
- No explicit failure override; failures surface to the workflow summary.

Artifacts:
- lighthouse-reports (90 days retention)

Customization examples:
- Configure LHCI thresholds and require minimum scores before merge.
- Compare against baseline stored in a dedicated branch or artifact.

**Section sources**
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)

### Lint
Purpose:
- Enforce code quality via ESLint across JavaScript, TypeScript, and Astro files.

Triggers:
- On push to main branch and pull requests.

Job configuration highlights:
- Node.js 20 with npm ci caching.
- Per-file-type linting with permissive failure behavior.

Quality gates:
- Optional; can be made mandatory by removing continue-on-error semantics.

Failure handling:
- continue-on-error is enabled to prevent lint failures from blocking unrelated changes.

Artifacts:
- None (linting is informational)

Customization examples:
- Switch to fail-on-error mode to enforce quality gates.
- Integrate Prettier or additional rulesets.

**Section sources**
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)

### Security Scan
Purpose:
- Detect secrets and sensitive data leaks during PRs and pushes.

Triggers:
- On push to main branch and pull requests.

Job configuration highlights:
- Full-history checkout to scan all commits.
- Uses gitleaks-action with GITHUB_TOKEN for reporting.

Quality gates:
- Fail the workflow on detected leaks.

Failure handling:
- Workflow fails on violations; remediation required.

Artifacts:
- None (reporting via action output)

Customization examples:
- Configure gitleaks rules and severity thresholds.
- Gate merges until issues are resolved.

**Section sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)

### Astro CI (Build and Test)
Purpose:
- Build the Astro site and run frontend tests.

Triggers:
- On push to main branch and pull requests.

Job configuration highlights:
- Two jobs: build and test.
- Both jobs use Node.js 20 with npm ci caching.
- Build job compiles the site.
- Test job runs tests with a safety flag to avoid errors when no test script exists.

Quality gates:
- Build must succeed; tests are encouraged but not mandatory here.

Failure handling:
- Test job uses a conditional test invocation to avoid hard failures when tests are missing.

Artifacts:
- None (build artifacts are not uploaded by default)

Customization examples:
- Add a dedicated job for coverage or snapshot testing.
- Introduce a separate job for type checking using @astrojs/check.

**Section sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)

### Backend Testing Integration
While not defined in the provided workflows, backend testing can be integrated by adding a new job to an existing workflow or a dedicated workflow. The backend stack uses pytest with configured discovery and Python dependencies managed via requirements.txt.

Recommended integration pattern:
- Add a backend-test job to the Astro CI workflow.
- Install Python dependencies using pip.
- Configure pytest discovery via pytest.ini.
- Optionally upload coverage or test reports as artifacts.

```mermaid
flowchart TD
Start(["Backend Test Job"]) --> Install["Install Python dependencies"]
Install --> Pytest["Run pytest with configured discovery"]
Pytest --> Report{"Tests pass?"}
Report --> |Yes| Success["Mark job successful"]
Report --> |No| Failure["Mark job failed"]
Success --> End(["End"])
Failure --> End
```

**Diagram sources**
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)

**Section sources**
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)

## Dependency Analysis
- Frontend dependencies and build pipeline:
  - Astro configuration enables Cloudflare adapter and Sentry client instrumentation.
  - Vite/Tailwind integration and a rollup visualizer plugin are present.
  - Scripts in package.json indicate dev, build, preview, and astro commands.

- Backend dependencies and configuration:
  - Requirements include FastAPI, Uvicorn, Motor (MongoDB), Pydantic, pytest, black, flake8, slowapi, and others.
  - Pytest configuration defines test discovery patterns.
  - Database configuration enforces environment validation and connection pooling.

```mermaid
graph LR
PKG["frontend-astro/package.json"] --> ASTROCFG["frontend-astro/astro.config.mjs"]
REQ["backend/requirements.txt"] --> PYI["backend/pytest.ini"]
REQ --> CFGPY["backend/config.py"]
CFGPY --> MDL["backend/models.py"]
```

**Diagram sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L55)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/config.py](file://backend/config.py#L1-L57)
- [backend/models.py](file://backend/models.py#L1-L24)

**Section sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L1-L55)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/config.py](file://backend/config.py#L1-L57)
- [backend/models.py](file://backend/models.py#L1-L24)

## Performance Considerations
- Parallelization:
  - Hydration Guard uses a matrix to run tests concurrently across browsers.
  - Astro CI splits build and test into separate jobs to reduce total runtime.

- Caching:
  - npm ci caching is configured for frontend-astro package-lock.json to speed up dependency installation.

- Artifact retention:
  - Playwright reports retained for 14 days; Lighthouse reports for 90 days to support trend analysis.

- Build-time insights:
  - Rollup visualizer emits a stats.html artifact for bundle analysis.

Recommendations:
- Introduce a “cache hit” strategy to skip redundant steps when dependencies have not changed.
- Use composite actions to encapsulate repeated setup logic across workflows.
- Consider enabling Lighthouse threshold enforcement to gate merges.

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L31-L37)

## Troubleshooting Guide
Common issues and resolutions:
- Missing test script:
  - The test job uses a conditional invocation to avoid hard failures when no test script exists. Ensure test scripts are defined in package.json if testing is desired.

- Node/npm cache misses:
  - Verify cache-dependency-path matches the actual lockfile location. For frontend tasks, ensure the path points to frontend-astro/package-lock.json.

- Playwright browser installation:
  - Confirm the matrix browser selection aligns with installed browsers. Use the “install --with-deps” step to provision required browsers.

- Lighthouse reports not found:
  - Ensure the Lighthouse CI job runs after the build step and that the report directory exists. Verify artifact upload path.

- Security scan false positives:
  - Review gitleaks rules and adjust severity thresholds. Use allowlists for known benign matches.

- Backend connectivity:
  - Validate environment variables for database connections and CORS origins. Use the environment validation helper to catch missing keys early.

Debugging tips:
- Use “always()” and “continue-on-error” strategically to capture logs even when steps fail.
- Download and inspect artifacts (Playwright reports, Lighthouse reports, ESLint JSON) for deeper analysis.
- Enable verbose logging for failing steps to isolate failures.

**Section sources**
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L52-L53)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L37-L51)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L34-L41)
- [backend/config.py](file://backend/config.py#L12-L17)

## Conclusion
The CI/CD pipeline establishes robust quality gates across hydration validation, performance monitoring, linting, security scanning, and frontend testing. By leveraging parallelization, caching, and artifact retention, the workflows deliver actionable insights for continuous improvement. Extending the pipeline with backend testing and stricter Lighthouse thresholds will further strengthen release confidence.

## Appendices

### Quality Gates and Release Management
- Hydration Guard: Enforce cross-browser hydration checks; upload diagnostics for review.
- Lighthouse CI: Use uploaded reports to enforce performance baselines before merging.
- Lint: Optionally switch to fail-on-error to enforce style and correctness.
- Security Scan: Block merges containing detected secrets.
- Astro CI: Ensure build success; optionally add type checking and coverage jobs.

Automated approvals:
- Not implemented in current workflows. Can be introduced via protected branch rules combined with status checks.

Release management:
- Tag releases after successful runs on main.
- Attach relevant artifacts (Playwright/Lighthouse reports) to release notes for transparency.

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml#L1-L42)
- [.github/workflows/lint.yml](file://.github/workflows/lint.yml#L1-L32)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [.github/workflows/test.yml](file://.github/workflows/test.yml#L1-L54)

### Practical Examples and Recipes
- Add backend tests to Astro CI:
  - Add a new job installing Python dependencies and invoking pytest with configured discovery.

- Enforce Lighthouse thresholds:
  - Parse lighthouse-verification.json and assert minimum scores; fail the job if thresholds are not met.

- Optimize caching:
  - Use a single cache key for frontend-astro and backend directories to maximize cache hits across jobs.

- Debugging artifacts:
  - Download and inspect Playwright and Lighthouse artifacts locally for offline analysis.

**Section sources**
- [lighthouse-verification.json](file://lighthouse-verification.json)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)