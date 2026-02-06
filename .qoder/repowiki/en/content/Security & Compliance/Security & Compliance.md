# Security & Compliance

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [models.py](file://backend/models.py)
- [status.py](file://backend/routes/status.py)
- [.env](file://backend/.env)
- [test_security.py](file://backend/tests/test_security.py)
- [_headers (public)](file://frontend-astro/public/_headers)
- [_headers (dist)](file://frontend-astro/dist/_headers)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [security.yml](file://.github/workflows/security.yml)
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
This document details the security and compliance posture of the portfolio project, focusing on CORS configuration, rate limiting, security headers, input validation, authentication and authorization patterns, data protection, privacy compliance, testing methodologies, vulnerability assessments, and incident response. It also provides practical examples, threat mitigations, and guidance for extending and maintaining security across the stack.

## Project Structure
Security controls are implemented across the backend FastAPI service, frontend Astro distribution, and CI security scanning. Key areas include:
- Backend: CORS, rate limiting, security headers middleware, input validation via Pydantic, and health checks.
- Frontend: Static security headers via platform-specific headers files and CSP configuration.
- CI: Automated secret leak detection.

```mermaid
graph TB
subgraph "Backend (FastAPI)"
S["server.py"]
C["config.py"]
M["models.py"]
R["routes/status.py"]
E[".env"]
end
subgraph "Frontend (Astro)"
PH["public/_headers"]
DH["dist/_headers"]
CT["src/pages/api/contact.ts"]
SC["@sentry/client.config.js"]
end
subgraph "CI"
WF["security.yml"]
end
S --> R
S --> C
R --> M
C --> E
PH --> |"Static headers"| S
DH --> |"Static headers"| S
CT --> |"Cloudflare Turnstile"| S
SC --> S
WF --> S
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [status.py](file://backend/routes/status.py#L1-L49)
- [.env](file://backend/.env#L1-L3)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [security.yml](file://.github/workflows/security.yml#L1-L19)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [status.py](file://backend/routes/status.py#L1-L49)
- [.env](file://backend/.env#L1-L3)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [security.yml](file://.github/workflows/security.yml#L1-L19)

## Core Components
- CORS configuration allows trusted origins and safe headers/methods.
- Rate limiting protects against DoS and abuse using SlowAPI with Redis-backed storage in production.
- Security headers middleware enforces critical headers at runtime.
- Input validation uses Pydantic models with length constraints and sanitization.
- Frontend static headers enforce CSP, HSTS, XFO, XCTO, Referrer-Policy, COOP, and Permissions-Policy.
- Cloudflare Turnstile integration adds bot protection for contact submissions.
- CI workflow scans for secrets.

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [config.py](file://backend/config.py#L22-L26)
- [models.py](file://backend/models.py#L10-L23)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L53)
- [security.yml](file://.github/workflows/security.yml#L9-L19)

## Architecture Overview
The security architecture combines server-side controls with static headers and runtime protections.

```mermaid
sequenceDiagram
participant Client as "Browser"
participant Astro as "Astro Frontend"
participant API as "FastAPI Backend"
participant Mongo as "MongoDB"
participant Redis as "Redis (optional)"
participant CF as "Cloudflare Turnstile"
Client->>Astro : "GET /contact"
Astro->>API : "POST /api/contact"
API->>CF : "Verify token"
CF-->>API : "Verification result"
API-->>Astro : "200 OK or 403"
Astro-->>Client : "Response"
API->>Redis : "Rate limit check"
API->>Mongo : "Read/Write operations"
API-->>Client : "Secured response with headers"
```

**Diagram sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L53)
- [server.py](file://backend/server.py#L49-L54)
- [status.py](file://backend/routes/status.py#L17-L28)

## Detailed Component Analysis

### CORS Configuration
- Origins are configurable via environment and whitelisted safely.
- Credentials are allowed; headers and methods are explicitly permitted.
- Options preflight requests are handled by the framework.

```mermaid
flowchart TD
Start(["Incoming Request"]) --> CheckOrigin["Check Origin against allowed list"]
CheckOrigin --> Allowed{"Allowed?"}
Allowed --> |Yes| Preflight["Handle OPTIONS preflight if applicable"]
Allowed --> |No| Block["Reject with 403/No CORS headers"]
Preflight --> Continue["Proceed with request"]
Continue --> End(["Response"])
Block --> End
```

**Diagram sources**
- [server.py](file://backend/server.py#L82-L89)
- [config.py](file://backend/config.py#L22-L22)
- [.env](file://backend/.env#L3-L3)

**Section sources**
- [server.py](file://backend/server.py#L82-L89)
- [config.py](file://backend/config.py#L22-L22)
- [.env](file://backend/.env#L3-L3)

### Rate Limiting Implementation
- Global rate limiter attached to app state with Redis-backed storage in production.
- Endpoint-level decorators apply per-route limits.
- Health endpoint is rate limited to reduce probing.

```mermaid
flowchart TD
Req(["Request Received"]) --> CheckRL["Check rate limit key (IP)"]
CheckRL --> Allowed{"Within limit?"}
Allowed --> |Yes| Next["Process request"]
Allowed --> |No| Exceeded["Raise RateLimitExceeded"]
Exceeded --> Handler["Return 429 via exception handler"]
Next --> Resp(["Response"])
```

**Diagram sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L18-L18)
- [status.py](file://backend/routes/status.py#L31-L31)

**Section sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L18-L18)
- [status.py](file://backend/routes/status.py#L31-L31)

### Security Headers Setup
- Backend middleware sets X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.
- Static headers files define CSP, HSTS, XFO, XCTO, Referrer-Policy, COOP, and Permissions-Policy for distribution builds.
- Guidance document provides server-level configuration examples and verification steps.

```mermaid
sequenceDiagram
participant Client as "Browser"
participant Server as "FastAPI"
participant Static as "Static Headers"
Client->>Server : "GET /"
Server-->>Client : "Response with middleware headers"
Client->>Static : "GET /dist/*"
Static-->>Client : "Response with static headers"
```

**Diagram sources**
- [server.py](file://backend/server.py#L94-L102)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L83-L132)

**Section sources**
- [server.py](file://backend/server.py#L94-L102)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

### Input Validation Strategies
- Pydantic models enforce minimum/maximum lengths and sanitize potentially malicious characters.
- Route handlers rely on validated models; database insertion uses model dumps.

```mermaid
flowchart TD
In(["Raw JSON"]) --> Model["Pydantic StatusCheckCreate"]
Model --> Sanitize["Sanitize client_name"]
Sanitize --> Valid{"Valid and non-empty?"}
Valid --> |Yes| Dump["model_dump() for DB"]
Valid --> |No| Error["422 Unprocessable Entity"]
Dump --> DB["Insert into MongoDB"]
DB --> Out(["Response"])
```

**Diagram sources**
- [models.py](file://backend/models.py#L13-L23)
- [status.py](file://backend/routes/status.py#L19-L28)

**Section sources**
- [models.py](file://backend/models.py#L10-L23)
- [status.py](file://backend/routes/status.py#L19-L28)
- [test_security.py](file://backend/tests/test_security.py#L20-L30)

### Authentication and Authorization Patterns
- No centralized authentication or authorization is implemented in the backend; CORS and headers are the primary transport protections.
- Cloudflare Turnstile is integrated at the contact route to mitigate bots and abuse.
- Recommendations:
  - Introduce token-based auth (Bearer) for protected endpoints.
  - Add RBAC or ABAC policies for granular access control.
  - Enforce CSRF protections for state-changing forms.

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L53)
- [server.py](file://backend/server.py#L82-L89)

### Data Protection Measures
- Environment variables store sensitive configuration; missing keys cause immediate failure.
- MongoDB connection pooling and timeouts are configured; database credentials are sourced from environment.
- Input sanitization reduces risk of injection-like misuse.

**Section sources**
- [config.py](file://backend/config.py#L13-L17)
- [config.py](file://backend/config.py#L20-L26)
- [models.py](file://backend/models.py#L18-L23)

### Privacy Compliance Procedures
- Referrer-Policy is set to minimize leakage of sensitive context.
- Static headers include Privacy Policy-aligned directives (e.g., Permissions-Policy).
- Recommendations:
  - Add a dedicated privacy policy page and cookie consent banner.
  - Implement data minimization and retention policies.
  - Provide user rights (access, rectification, erasure) via API endpoints.

**Section sources**
- [_headers (dist)](file://frontend-astro/dist/_headers#L6-L6)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L63-L69)

### Security Testing Methodologies
- Unit/integration tests validate CORS behavior, input validation, and health endpoint availability.
- CI workflow runs secret leak detection (Gitleaks).
- Recommendations:
  - Add OWASP ZAP or similar automated penetration testing in CI.
  - Include SAST/DAST scans for backend and frontend.
  - Perform manual red team exercises for critical endpoints.

**Section sources**
- [test_security.py](file://backend/tests/test_security.py#L10-L37)
- [security.yml](file://.github/workflows/security.yml#L9-L19)

### Vulnerability Assessment
- CSP static headers restrict resource loading to known origins.
- HSTS and COOP improve transport and cross-origin isolation.
- Recommendations:
  - Audit CSP for third-party scripts and analytics.
  - Validate HSTS preload eligibility and remove unsafe directives.
  - Monitor for mixed-content warnings and fix immediately.

**Section sources**
- [_headers (dist)](file://frontend-astro/dist/_headers#L2-L8)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L136-L141)

### Incident Response Protocols
- Structured logging with JSON format supports log aggregation and SIEM ingestion.
- Sentry client-side monitoring captures performance and errors.
- Recommendations:
  - Define escalation thresholds for rate limit spikes and health failures.
  - Establish automated alerts for repeated 401/403 anomalies.
  - Maintain an incident playbooks with remediation steps.

**Section sources**
- [server.py](file://backend/server.py#L19-L30)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)

## Dependency Analysis
```mermaid
graph LR
S["server.py"] --> C["config.py"]
S --> R["routes/status.py"]
R --> M["models.py"]
S --> T["tests/test_security.py"]
S --> E[".env"]
F1["public/_headers"] -. "static headers" .-> S
F2["dist/_headers"] -. "static headers" .-> S
P["src/pages/api/contact.ts"] --> S
W["security.yml"] --> S
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)
- [models.py](file://backend/models.py#L1-L24)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [.env](file://backend/.env#L1-L3)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [security.yml](file://.github/workflows/security.yml#L1-L19)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)
- [models.py](file://backend/models.py#L1-L24)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [security.yml](file://.github/workflows/security.yml#L1-L19)

## Performance Considerations
- Rate limiting prevents resource exhaustion; tune limits based on traffic patterns.
- Static headers reduce server overhead for common protections.
- Logging in JSON format improves throughput in containerized environments.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- CORS failures: Verify allowed origins and credentials configuration.
- Rate limit exceeded: Inspect client IP handling and Redis connectivity.
- Health endpoint returns 503: Confirm database connectivity and credentials.
- CSP violations: Review static headers and inline scripts; remove unsafe directives.
- Turnstile errors: Validate secret key presence and network reachability to Cloudflare endpoints.

**Section sources**
- [server.py](file://backend/server.py#L82-L89)
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L105-L122)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L23-L42)

## Conclusion
The portfolio implements layered security controls: CORS hardening, rate limiting, security headers, input validation, and bot protection. To strengthen compliance and resilience, introduce centralized authentication, enhance logging and monitoring, expand testing coverage, and continuously validate CSP and HSTS configurations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Threat Mitigation
- Example: Configure CSP to allow only trusted analytics providers and remove unsafe-inline where possible.
- Example: Enforce HSTS after confirming HTTPS termination and certificate validity.
- Example: Use Redis-backed rate limiting for multi-instance deployments to prevent bypass.
- Example: Add CSRF tokens for state-changing endpoints and validate referer headers.

**Section sources**
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L13-L27)
- [server.py](file://backend/server.py#L49-L54)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L53)

### Compliance Validation Checklist
- [ ] CORS origins restricted to known domains
- [ ] Rate limiter configured with Redis in production
- [ ] CSP, HSTS, XFO, XCTO, Referrer-Policy, COOP, Permissions-Policy present
- [ ] Input validation enforced via Pydantic models
- [ ] Secret scanning enabled in CI
- [ ] Health endpoint rate limited
- [ ] Sentry monitoring configured for client-side errors

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [config.py](file://backend/config.py#L24-L26)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [models.py](file://backend/models.py#L10-L23)
- [security.yml](file://.github/workflows/security.yml#L9-L19)
- [server.py](file://backend/server.py#L105-L122)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)