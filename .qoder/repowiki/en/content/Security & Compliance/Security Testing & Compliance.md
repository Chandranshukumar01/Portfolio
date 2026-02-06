# Security Testing & Compliance

<cite>
**Referenced Files in This Document**
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [backend/tests/test_security.py](file://backend/tests/test_security.py)
- [backend/pytest.ini](file://backend/pytest.ini)
- [backend/server.py](file://backend/server.py)
- [backend/config.py](file://backend/config.py)
- [backend/models.py](file://backend/models.py)
- [backend/routes/status.py](file://backend/routes/status.py)
- [backend/scripts/init_db.py](file://backend/scripts/init_db.py)
- [backend/.env](file://backend/.env)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers)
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
This document consolidates the repository’s security testing and compliance posture. It explains the automated security scanning pipeline, the security-focused test suite, vulnerability assessment procedures, and continuous security monitoring. It also documents the security headers configuration, rate-limiting and input validation mechanisms, and provides practical guidance for executing security tests, integrating scanning tools, and validating compliance.

## Project Structure
Security capabilities are distributed across:
- GitHub Actions workflows for automated secret scanning
- Backend FastAPI application with built-in security middleware and rate limiting
- Pytest-based security tests for CORS, input validation, and health endpoint behavior
- Security headers documentation and server-level configuration examples
- Frontend static headers for CDN and hosting providers
- Lighthouse security findings for CSP and Trusted Types recommendations

```mermaid
graph TB
GH[".github/workflows/security.yml<br/>Secret scanning job"] --> GL["Gitleaks action"]
subgraph "Backend"
Srv["server.py<br/>FastAPI app"]
Cfg["config.py<br/>Env + CORS"]
Mod["models.py<br/>Pydantic models + validators"]
Rt["routes/status.py<br/>Rate-limited endpoints"]
SecMid["SecurityHeadersMiddleware<br/>X-Content-Type-Options, X-Frame-Options,<br/>Referrer-Policy"]
Env["backend/.env<br/>CORS_ORIGINS, MONGO_URL, DB_NAME"]
Init["scripts/init_db.py<br/>Indexes for pagination"]
end
subgraph "Testing"
PyIni["pytest.ini<br/>test discovery"]
TSec["tests/test_security.py<br/>CORS, input validation, health"]
end
subgraph "Frontend"
FH["frontend-astro/public/_headers<br/>Server-level CSP/HSTS/etc."]
end
subgraph "Docs"
SH["docs/SECURITY_HEADERS.md<br/>Recommended headers + verification"]
end
subgraph "Audits"
LH["lighthouse-verification.json<br/>CSP/Trusted Types findings"]
end
GL --> |"On push/PR"| GH
Srv --> SecMid
Srv --> Cfg
Srv --> Rt
Rt --> Mod
Rt --> Cfg
Init --> Cfg
TSec --> PyIni
TSec --> Srv
FH --> SH
LH --> SH
```

**Diagram sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [backend/server.py](file://backend/server.py#L1-L122)
- [backend/config.py](file://backend/config.py#L1-L57)
- [backend/models.py](file://backend/models.py#L1-L24)
- [backend/routes/status.py](file://backend/routes/status.py#L1-L64)
- [backend/scripts/init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)

**Section sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [backend/server.py](file://backend/server.py#L1-L122)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)

## Core Components
- Automated secret scanning: GitHub Actions workflow triggers Gitleaks on push and pull requests.
- Application-level security:
  - Security headers middleware adds essential headers to responses.
  - CORS configured securely with allow-listed origins from environment.
  - Rate limiting via SlowAPI to mitigate DoS.
  - Input validation and sanitization via Pydantic models.
- Security test suite:
  - CORS preflight and allowed origin verification.
  - Input validation tests for empty and overly long values.
  - Health endpoint availability and status semantics.
- Security headers guidance and examples for server-level configuration.
- Frontend static headers for CDN and hosting providers.
- Lighthouse CSP and Trusted Types recommendations.

**Section sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [backend/server.py](file://backend/server.py#L91-L102)
- [backend/config.py](file://backend/config.py#L20-L26)
- [backend/routes/status.py](file://backend/routes/status.py#L19-L64)
- [backend/models.py](file://backend/models.py#L13-L24)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L37)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)

## Architecture Overview
The security architecture combines CI scanning, application middleware, endpoint-level controls, and server-level headers.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant GH as "GitHub Actions"
participant Act as "Gitleaks Action"
participant Repo as "Repository"
participant App as "FastAPI App"
participant Tests as "Pytest Security Suite"
participant Docs as "Security Headers Doc"
participant CDN as "CDN/Hosting Headers"
Dev->>GH : Push/PR
GH->>Act : Run gitleaks
Act->>Repo : Checkout + scan
Act-->>GH : Report findings
Dev->>Tests : Run backend tests
Tests->>App : AsyncClient calls /api/status, /health
App-->>Tests : Responses with security headers and rate limits
Dev->>Docs : Review CSP/HSTS/COOP guidance
CDN-->>Dev : Serve headers configured in _headers
```

**Diagram sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L37)
- [backend/server.py](file://backend/server.py#L91-L102)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)

## Detailed Component Analysis

### GitHub Actions Security Workflow
- Purpose: Detect secrets and sensitive data leaks during push and pull request events.
- Trigger: On push to main branch and on pull requests.
- Steps:
  - Checkout repository with full history for comprehensive scanning.
  - Run Gitleaks action with repository token for reporting.

```mermaid
flowchart TD
Start(["Workflow Trigger"]) --> PushPR{"Push to main<br/>or Pull Request?"}
PushPR --> |Yes| Checkout["Checkout repository<br/>fetch-depth: 0"]
Checkout --> Gitleaks["Run Gitleaks action"]
Gitleaks --> Report["Publish findings"]
PushPR --> |No| End(["Skip job"])
Report --> End
```

**Diagram sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)

**Section sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)

### Security Test Suite Structure and Coverage
- Test discovery: Pytest configured to auto-async mode, scanning tests directory with test_* pattern.
- Tests:
  - CORS preflight and allowed origin verification for API endpoints.
  - Input validation for empty and excessive-length client_name fields.
  - Health endpoint existence and acceptable status codes under various conditions.

```mermaid
flowchart TD
PyCfg["pytest.ini<br/>asyncio_mode, testpaths"] --> Runner["pytest runner"]
Runner --> CORS["CORS preflight test"]
Runner --> InputVal["Input validation tests"]
Runner --> Health["Health endpoint test"]
CORS --> Results["Assert headers presence"]
InputVal --> Results
Health --> Results
```

**Diagram sources**
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L37)

**Section sources**
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

### Backend Security Middleware and Controls
- Security headers middleware:
  - Adds X-Content-Type-Options, X-Frame-Options, and Referrer-Policy to every response.
- CORS configuration:
  - Origins sourced from environment variable, allowing credentials and common headers/methods.
- Rate limiting:
  - Global limiter attached to app state; endpoints decorated or invoked programmatically to enforce limits.
- Input validation and sanitization:
  - Pydantic models define field constraints and include a validator to sanitize client_name.

```mermaid
classDiagram
class SecurityHeadersMiddleware {
+dispatch(request, call_next) response
}
class Config {
+CORS_ORIGINS : list
+MONGO_URL : str
+DB_NAME : str
}
class StatusRoutes {
+create_status_check(input, limiter)
+get_status_checks(limit, skip, limiter)
}
class Models {
+StatusCheck
+StatusCheckCreate
}
class App {
+add_middleware(SecurityHeadersMiddleware)
+add_middleware(CORSMiddleware)
+include_router(api_router)
}
App --> SecurityHeadersMiddleware : "uses"
App --> Config : "reads CORS_ORIGINS"
StatusRoutes --> Models : "validates/sanitizes"
StatusRoutes --> Config : "uses limiter"
```

**Diagram sources**
- [backend/server.py](file://backend/server.py#L91-L102)
- [backend/config.py](file://backend/config.py#L20-L26)
- [backend/routes/status.py](file://backend/routes/status.py#L19-L64)
- [backend/models.py](file://backend/models.py#L6-L24)

**Section sources**
- [backend/server.py](file://backend/server.py#L91-L102)
- [backend/config.py](file://backend/config.py#L20-L26)
- [backend/routes/status.py](file://backend/routes/status.py#L19-L64)
- [backend/models.py](file://backend/models.py#L13-L24)

### Security Headers Configuration and Compliance Validation
- Recommended headers:
  - Content-Security-Policy, Strict-Transport-Security, Cross-Origin-Opener-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- Server configuration examples:
  - Vercel vercel.json, Netlify _headers, and Nginx add_header directives.
- Verification checklist:
  - CSP configured, HSTS enabled after HTTPS verification, COOP set appropriately, X-Frame-Options set, X-Content-Type-Options set, Referrer-Policy configured, Permissions-Policy set, target A+ grade on security headers scanners.

```mermaid
flowchart TD
Plan["Review SECURITY_HEADERS.md"] --> Configure["Apply headers at server level"]
Configure --> Verify["Run security headers scanner<br/>Mozilla Observatory<br/>Lighthouse Best Practices"]
Verify --> Check["Checklist: all items addressed"]
Check --> Report["Document compliance status"]
```

**Diagram sources**
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)

**Section sources**
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)

### Vulnerability Assessment Procedures and Penetration Testing Approaches
- Static analysis:
  - Gitleaks scanning in CI to detect exposed secrets.
- Dynamic assessment:
  - CORS misconfiguration checks via preflight OPTIONS and allowed origin assertions.
  - Input validation checks for malformed payloads.
  - Health endpoint checks under varying DB connectivity states.
- Postman/curl-based manual checks:
  - Validate rate-limiting behavior, response headers, and error codes.
- Lighthouse security findings:
  - CSP directive warnings and Trusted Types recommendations should inform policy tightening.

```mermaid
flowchart TD
SA["Static: Gitleaks"] --> DA["Dynamic: CORS/Input/Health tests"]
DA --> LHT["Lighthouse CSP/Trusted Types findings"]
LHT --> Hardening["Adjust CSP/Trusted Types policies"]
Hardening --> ReTest["Retest headers and CSP"]
```

**Diagram sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L37)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)

**Section sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L37)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)

### Security Regression Testing
- Test coverage validation:
  - Ensure CORS preflight, input validation, and health endpoint tests remain part of CI.
  - Add tests for new endpoints mirroring existing patterns (rate limiting, input validation, headers).
- Continuous monitoring:
  - Maintain Lighthouse reports and periodically re-run security headers scans.
  - Track CSP and Trusted Types improvements across releases.

**Section sources**
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L37)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)

### Practical Examples of Security Test Execution
- Running the security test suite locally:
  - Use pytest with asyncio mode configured to discover and run tests in the tests directory.
- Executing security scanning:
  - Commit and push to trigger the workflow, or run the Gitleaks action manually via GitHub Actions UI.
- Verifying headers:
  - Use securityheaders.com, Mozilla Observatory, or Lighthouse to validate header configuration.

**Section sources**
- [backend/pytest.ini](file://backend/pytest.ini#L1-L7)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L136-L141)

### Security Scanning Integration
- Gitleaks integration:
  - Full-history checkout ensures detection of secrets across branches.
  - Environment token enables secure reporting within the repository.

**Section sources**
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L13-L18)

### Continuous Security Monitoring
- Server-level headers:
  - Maintain CSP/HSTS/COOP/X-Frame-Options/X-Content-Type-Options/Referrer-Policy/Permissions-Policy at the CDN/hosting layer.
- Lighthouse trends:
  - Track CSP and Trusted Types recommendations to progressively harden policies.
- Database and indexing:
  - Ensure indexes support pagination and reduce risk of resource exhaustion.

**Section sources**
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)
- [backend/scripts/init_db.py](file://backend/scripts/init_db.py#L16-L32)

## Dependency Analysis
- Application dependencies relevant to security:
  - FastAPI for routing and middleware.
  - SlowAPI for rate limiting.
  - Pydantic for input validation and sanitization.
  - Python-dotenv for environment-driven configuration.
- Test-time dependencies:
  - httpx AsyncClient for making requests to endpoints.
  - pytest with asyncio mode for test execution.

```mermaid
graph LR
Req["requirements.txt"] --> FA["fastapi"]
Req --> SL["slowapi"]
Req --> PD["pydantic"]
Req --> DV["python-dotenv"]
Req --> PY["pytest"]
Srv["server.py"] --> FA
Srv --> SL
Rt["routes/status.py"] --> SL
Rt --> PD
Cfg["config.py"] --> DV
TSec["tests/test_security.py"] --> PY
TSec --> AC["httpx AsyncClient"]
```

**Diagram sources**
- [backend/requirements.txt](file://backend/requirements.txt#L1-L19)
- [backend/server.py](file://backend/server.py#L1-L122)
- [backend/routes/status.py](file://backend/routes/status.py#L1-L64)
- [backend/config.py](file://backend/config.py#L1-L57)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

**Section sources**
- [backend/requirements.txt](file://backend/requirements.txt#L1-L19)
- [backend/server.py](file://backend/server.py#L1-L122)
- [backend/routes/status.py](file://backend/routes/status.py#L1-L64)
- [backend/config.py](file://backend/config.py#L1-L57)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

## Performance Considerations
- Rate limiting reduces load and mitigates DoS risks; ensure Redis-backed storage in production for multi-worker deployments.
- Input validation occurs at the model layer, minimizing downstream processing of invalid data.
- Database indexing supports pagination and retrieval performance, indirectly supporting resilience under load.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- CORS failures:
  - Verify allowed origins in environment and ensure preflight OPTIONS returns expected headers.
- Input validation errors:
  - Confirm client_name length constraints and sanitizer behavior.
- Health endpoint instability:
  - Check database connectivity and logs; endpoint returns 503 when DB is not initialized.
- Secret leaks detected:
  - Review Gitleaks report and rotate affected secrets immediately.
- Lighthouse CSP warnings:
  - Adjust CSP directives and consider Trusted Types to address recommendations.

**Section sources**
- [backend/config.py](file://backend/config.py#L20-L26)
- [backend/models.py](file://backend/models.py#L13-L24)
- [backend/server.py](file://backend/server.py#L104-L122)
- [.github/workflows/security.yml](file://.github/workflows/security.yml#L1-L19)
- [lighthouse-verification.json](file://lighthouse-verification.json#L2926-L3161)

## Conclusion
The repository integrates automated secret scanning, application-level security controls, and a focused security test suite. Complementary server-level headers and documented verification procedures support ongoing compliance validation. By maintaining robust input validation, rate limiting, and progressive CSP/Trusted Types hardening, the system sustains a strong security posture with continuous monitoring and regression testing.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Security headers reference and verification checklist are available in the dedicated documentation.
- Frontend static headers provide immediate protection at the CDN/hosting layer.

**Section sources**
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)