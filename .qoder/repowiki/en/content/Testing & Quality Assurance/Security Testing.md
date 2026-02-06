# Security Testing

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [models.py](file://backend/models.py)
- [status.py](file://backend/routes/status.py)
- [.env](file://backend/.env)
- [test_security.py](file://backend/tests/test_security.py)
- [conftest.py](file://backend/tests/conftest.py)
- [requirements.txt](file://backend/requirements.txt)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md)
- [public/_headers](file://frontend-astro/public/_headers)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [security.yml](file://.github/workflows/security.yml)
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
This document defines a comprehensive security testing approach for the FastAPI backend service. It covers input validation, CORS configuration, rate limiting, and authentication testing. It also documents the security testing workflow for API endpoints, database interactions, and middleware components, along with vulnerability assessment, penetration testing methodologies, and security regression testing. Practical examples demonstrate testing security headers, input sanitization, and error handling. Guidance is included for integrating backend security testing with frontend security measures, testing for common vulnerabilities (XSS, CSRF, injection), automating security tests, compliance testing, and continuous security monitoring. Finally, troubleshooting and remediation procedures are provided based on test outcomes.

## Project Structure
The security-critical parts of the backend are organized as follows:
- Application bootstrap and middleware: server initialization, CORS, rate limiting, and security headers
- Configuration: environment-driven settings for database, CORS, and optional Redis-backed rate limiting
- Routes: API endpoints with rate limiting and input validation
- Models: Pydantic models with field validators and sanitization
- Tests: Security-focused unit tests for CORS, input validation, and health endpoint behavior
- Frontend security headers and monitoring: CSP, HSTS, and Sentry configuration

```mermaid
graph TB
subgraph "Backend"
S["server.py<br/>App, CORS, Rate Limiting, Security Headers"]
C["config.py<br/>Env, DB, CORS_ORIGINS, REDIS_URL"]
M["models.py<br/>Pydantic Models + Validators"]
R["routes/status.py<br/>Endpoints + Rate Limits"]
T["tests/test_security.py<br/>CORS, Validation, Health"]
F["tests/conftest.py<br/>AsyncClient + DB Mock"]
E[".env<br/>MONGO_URL, DB_NAME, CORS_ORIGINS"]
Q["requirements.txt<br/>FastAPI, SlowAPI, Pydantic, Motor"]
end
subgraph "Frontend"
FH["public/_headers<br/>CSP, HSTS, COOP, XFO, XCTO, Referrer, Permissions"]
FS["Sentry configs<br/>client & server"]
end
subgraph "Docs"
SH["docs/SECURITY_HEADERS.md<br/>Server-level headers guide"]
end
subgraph "CI"
W1[".github/workflows/security.yml<br/>Gitleaks"]
W2[".github/workflows/test.yml<br/>Astro CI"]
end
S --> C
S --> R
R --> M
T --> F
T --> S
F --> S
C --> E
S --> Q
FH -.-> SH
FS -.-> SH
W1 -.-> SH
W2 -.-> SH
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [status.py](file://backend/routes/status.py#L1-L64)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [.env](file://backend/.env#L1-L3)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [test.yml](file://.github/workflows/test.yml#L1-L54)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [status.py](file://backend/routes/status.py#L1-L64)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [.env](file://backend/.env#L1-L3)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [test.yml](file://.github/workflows/test.yml#L1-L54)

## Core Components
- Application and middleware
  - CORS: configured with allow_credentials, allow_origins from environment, and safe methods/headers
  - Rate limiting: SlowAPI limiter attached to app state; endpoints decorated with limits; Redis-backed in production via REDIS_URL
  - Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy applied via middleware
  - Health endpoint: protected by rate limiting and returns structured JSON responses
- Configuration
  - Environment-driven: MONGO_URL, DB_NAME, CORS_ORIGINS, optional REDIS_URL
  - Database connection pooling and ping verification
- Routes and models
  - Endpoints enforce rate limits and return paginated results with capped parameters
  - Pydantic models define input constraints and include a validator to sanitize client_name
- Tests
  - CORS preflight checks against trusted origins
  - Input validation tests for empty and overly long client_name
  - Health endpoint availability and status semantics
- Frontend security
  - Server-level headers via _headers file and documentation
  - Sentry client and server-side monitoring configuration

**Section sources**
- [server.py](file://backend/server.py#L45-L102)
- [config.py](file://backend/config.py#L12-L57)
- [models.py](file://backend/models.py#L6-L24)
- [status.py](file://backend/routes/status.py#L19-L64)
- [test_security.py](file://backend/tests/test_security.py#L10-L37)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

## Architecture Overview
The security architecture integrates backend middleware, rate limiting, input validation, and frontend headers. CI pipelines include secret scanning.

```mermaid
graph TB
Client["Client"]
App["FastAPI App<br/>server.py"]
CORS["CORSMiddleware"]
SecHdr["SecurityHeadersMiddleware"]
Limiter["SlowAPI Limiter<br/>app.state.limiter"]
Router["Routes<br/>status.py"]
Model["Models<br/>models.py"]
DB["MongoDB<br/>Motor"]
Env["Environment<br/>.env + config.py"]
FE["_headers<br/>public/_headers"]
Docs["SECURITY_HEADERS.md"]
Client --> CORS --> SecHdr --> Limiter --> Router --> Model --> DB
Router --> Limiter
App --> Env
FE -.-> Docs
```

**Diagram sources**
- [server.py](file://backend/server.py#L69-L102)
- [status.py](file://backend/routes/status.py#L19-L64)
- [models.py](file://backend/models.py#L6-L24)
- [config.py](file://backend/config.py#L12-L26)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

## Detailed Component Analysis

### CORS Configuration Testing
- Purpose: Ensure only trusted origins can access the API, with credentials allowed and safe headers/methods permitted.
- Implementation highlights:
  - Origins list is environment-driven
  - Middleware allows credentials and restricts methods and headers
- Security testing approach:
  - Send OPTIONS preflight with Origin header matching trusted origins
  - Verify presence of Access-Control-Allow-Origin and successful 200 response
  - Optionally test disallowed origin to confirm blocking behavior
- Practical example paths:
  - [CORS test](file://backend/tests/test_security.py#L10-L18)

```mermaid
sequenceDiagram
participant C as "Client"
participant A as "FastAPI App"
participant M as "CORSMiddleware"
participant R as "status.py router"
C->>A : "OPTIONS /api/status<br/>Origin : http : //localhost : 3000"
A->>M : "Dispatch request"
M-->>C : "200 OK + Access-Control-Allow-Origin"
C->>A : "POST /api/status<br/>with Authorization/Credentials"
A->>R : "Route to create_status_check()"
R-->>C : "200 OK or validation error"
```

**Diagram sources**
- [server.py](file://backend/server.py#L82-L89)
- [test_security.py](file://backend/tests/test_security.py#L10-L18)
- [status.py](file://backend/routes/status.py#L19-L36)

**Section sources**
- [server.py](file://backend/server.py#L82-L89)
- [test_security.py](file://backend/tests/test_security.py#L10-L18)
- [config.py](file://backend/config.py#L20-L22)
- [.env](file://backend/.env#L1-L3)

### Rate Limiting and DoS Protection
- Purpose: Prevent abuse and resource exhaustion via per-endpoint limits and shared limiter.
- Implementation highlights:
  - Limiter attached to app state; Redis-backed if REDIS_URL is present
  - Endpoints decorated with limits; manual checks in routes
  - Health endpoint rate-limited
- Security testing approach:
  - Exceed limits and verify RateLimitExceeded handling
  - Confirm fallback to in-memory storage when Redis not configured
  - Validate that limits apply across concurrent requests
- Practical example paths:
  - [Rate limiter setup](file://backend/server.py#L45-L73)
  - [Endpoint limits](file://backend/routes/status.py#L26-L52)
  - [Health endpoint limit](file://backend/server.py#L105-L107)

```mermaid
flowchart TD
Start(["Request Received"]) --> CheckLimiter["Check Rate Limit"]
CheckLimiter --> Allowed{"Within Limit?"}
Allowed --> |Yes| Continue["Proceed to Handler"]
Allowed --> |No| Block["Return 429 Too Many Requests"]
Continue --> Handler["Route Handler"]
Handler --> DBWrite["Optional DB Write"]
DBWrite --> Return["Return Response"]
Block --> Return
```

**Diagram sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L26-L52)

**Section sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L26-L52)

### Input Validation and Sanitization
- Purpose: Enforce field constraints and sanitize potentially malicious input.
- Implementation highlights:
  - Pydantic models define min/max length and extra field handling
  - Validator removes dangerous characters and trims whitespace
- Security testing approach:
  - Submit empty client_name → expect 422 Unprocessable Entity
  - Submit client_name exceeding 100 characters → expect 422
  - Submit client_name with injected characters → expect sanitized value or rejection
- Practical example paths:
  - [Validation tests](file://backend/tests/test_security.py#L19-L30)
  - [Model definition and validator](file://backend/models.py#L13-L24)

```mermaid
flowchart TD
In(["POST /api/status"]) --> Validate["Pydantic Validation"]
Validate --> Valid{"Valid?"}
Valid --> |No| Err422["422 Unprocessable Entity"]
Valid --> |Yes| Sanitize["Sanitize client_name"]
Sanitize --> Insert["Insert into DB"]
Insert --> Ok["200 OK"]
```

**Diagram sources**
- [models.py](file://backend/models.py#L13-L24)
- [status.py](file://backend/routes/status.py#L19-L36)
- [test_security.py](file://backend/tests/test_security.py#L19-L30)

**Section sources**
- [models.py](file://backend/models.py#L13-L24)
- [test_security.py](file://backend/tests/test_security.py#L19-L30)

### Authentication Testing
- Current state: No explicit authentication endpoints or middleware are present in the backend code.
- Recommended approach:
  - Introduce JWT-based authentication or session-based auth
  - Add protected routes and token validation middleware
  - Test bearer token parsing, expiration, and invalid token handling
  - Validate that unprotected endpoints remain accessible without auth
- Practical example paths:
  - [Authentication libraries](file://backend/requirements.txt#L8-L10)
  - [Auth middleware pattern](file://backend/server.py#L92-L102) (use similar pattern for auth)

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L8-L10)
- [server.py](file://backend/server.py#L92-L102)

### Database Interaction Security
- Purpose: Ensure safe queries and protect against injection-like misuse.
- Implementation highlights:
  - Motor performs automatic datetime serialization
  - Pagination caps prevent excessive resource usage
  - MongoDB _id exclusion in projections
- Security testing approach:
  - Verify capped limit/skip parameters are enforced
  - Confirm projection excludes MongoDB internal fields
  - Validate that malformed filters do not bypass pagination caps
- Practical example paths:
  - [Pagination and caps](file://backend/routes/status.py#L40-L63)

**Section sources**
- [status.py](file://backend/routes/status.py#L40-L63)

### Middleware Security Headers
- Purpose: Apply defensive headers at the HTTP layer.
- Implementation highlights:
  - X-Content-Type-Options, X-Frame-Options, Referrer-Policy set via middleware
- Security testing approach:
  - Send GET requests and inspect response headers
  - Verify DENY for X-Frame-Options and nosniff for X-Content-Type-Options
- Practical example paths:
  - [Security headers middleware](file://backend/server.py#L94-L102)

```mermaid
sequenceDiagram
participant C as "Client"
participant A as "FastAPI App"
participant H as "SecurityHeadersMiddleware"
participant R as "Any Route"
C->>A : "GET /health"
A->>H : "Dispatch"
H->>R : "Call Next"
R-->>H : "Response"
H-->>C : "Response + Security Headers"
```

**Diagram sources**
- [server.py](file://backend/server.py#L94-L102)

**Section sources**
- [server.py](file://backend/server.py#L94-L102)

### Health Endpoint Testing
- Purpose: Validate service availability and DB connectivity under rate limiting.
- Implementation highlights:
  - Returns 200/503 depending on DB initialization state
  - Rate-limited to prevent abuse
- Security testing approach:
  - Call endpoint multiple times to verify rate limiting behavior
  - Simulate DB disconnect to confirm 503 responses
- Practical example paths:
  - [Health endpoint](file://backend/server.py#L105-L122)
  - [Health test](file://backend/tests/test_security.py#L32-L37)

**Section sources**
- [server.py](file://backend/server.py#L105-L122)
- [test_security.py](file://backend/tests/test_security.py#L32-L37)

### Frontend Security Headers and Monitoring
- Purpose: Complement backend protections with CSP, HSTS, COOP, and monitoring.
- Implementation highlights:
  - _headers file defines CSP, HSTS, COOP, XFO, XCTO, Referrer-Policy, Permissions-Policy
  - Sentry client and server configs capture performance and errors
- Security testing approach:
  - Validate headers via browser dev tools or header scanners
  - Confirm CSP allows only approved hosts and denies unsafe eval inline where possible
  - Verify HSTS enforcement and preload considerations
  - Check Sentry DSN configuration and sampling rates
- Practical example paths:
  - [Frontend headers](file://frontend-astro/public/_headers#L1-L21)
  - [Security headers guide](file://docs/SECURITY_HEADERS.md#L1-L154)
  - [Sentry client config](file://frontend-astro/src/sentry.client.config.js#L1-L15)
  - [Sentry server config](file://frontend-astro/src/sentry.server.config.js#L1-L7)

**Section sources**
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Dependency Analysis
- Backend dependencies relevant to security:
  - FastAPI and Starlette for middleware and routing
  - SlowAPI for rate limiting
  - Pydantic for input validation and sanitization
  - Motor for MongoDB access
- Frontend dependencies:
  - Sentry for error and performance monitoring
  - CSP/HSTS/COOP headers via server configuration

```mermaid
graph LR
FastAPI["FastAPI"] --> SlowAPI["SlowAPI"]
FastAPI --> Pydantic["Pydantic"]
FastAPI --> Motor["Motor"]
SlowAPI --> Redis["Redis (optional)"]
Frontend["Frontend"] --> Sentry["@sentry/astro"]
Frontend --> CSP["CSP/HSTS/COOP"]
```

**Diagram sources**
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [server.py](file://backend/server.py#L45-L54)
- [models.py](file://backend/models.py#L1-L24)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [server.py](file://backend/server.py#L45-L54)
- [models.py](file://backend/models.py#L1-L24)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)

## Performance Considerations
- Rate limiting reduces CPU and DB load under high concurrency
- Redis-backed storage scales across workers; in-memory fallback is acceptable for single-worker environments
- Logging in JSON format improves observability and log aggregation
- Pagination caps reduce query cost and memory usage

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions derived from the codebase:
- Missing environment variables
  - Symptom: Runtime error during startup
  - Resolution: Set required variables in .env (MONGO_URL, DB_NAME, CORS_ORIGINS)
  - Reference: [Environment validation](file://backend/config.py#L13-L17)
- CORS preflight failures
  - Symptom: Preflight returns 403 or missing allow-origin header
  - Resolution: Ensure Origin matches CORS_ORIGINS; verify middleware order
  - Reference: [CORS configuration](file://backend/server.py#L82-L89), [Origins list](file://backend/config.py#L22)
- Rate limit exceeded
  - Symptom: 429 responses when hitting endpoint limits
  - Resolution: Reduce request frequency or increase limits; configure REDIS_URL for multi-worker scaling
  - Reference: [Limiter setup](file://backend/server.py#L45-L73), [Endpoint limits](file://backend/routes/status.py#L26-L52)
- Input validation errors
  - Symptom: 422 responses for empty or oversized client_name
  - Resolution: Ensure client_name meets length constraints and does not contain blocked characters
  - Reference: [Validator](file://backend/models.py#L16-L23), [Tests](file://backend/tests/test_security.py#L19-L30)
- Health endpoint returns 503
  - Symptom: DB not initialized or unavailable
  - Resolution: Initialize DB connection before startup; verify MongoDB connectivity
  - Reference: [Health endpoint](file://backend/server.py#L105-L122), [DB connect](file://backend/config.py#L32-L48)
- Frontend headers not applied
  - Symptom: Missing CSP/HSTS/COOP headers
  - Resolution: Deploy _headers to hosting provider; validate server-level configuration
  - Reference: [Frontend headers](file://frontend-astro/public/_headers#L1-L21), [Security headers guide](file://docs/SECURITY_HEADERS.md#L1-L154)

**Section sources**
- [config.py](file://backend/config.py#L13-L17)
- [server.py](file://backend/server.py#L82-L89)
- [config.py](file://backend/config.py#L22)
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L26-L52)
- [models.py](file://backend/models.py#L16-L23)
- [test_security.py](file://backend/tests/test_security.py#L19-L30)
- [server.py](file://backend/server.py#L105-L122)
- [config.py](file://backend/config.py#L32-L48)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

## Conclusion
The backend implements essential security controls: CORS hardening, rate limiting, input validation, and security headers. The frontend complements these with CSP, HSTS, COOP, and monitoring via Sentry. Security testing should focus on validating CORS preflights, input constraints, rate-limit behavior, and header application. CI should include secret scanning and automated tests. For production, deploy server-level headers and consider adding authentication and CSRF protections. Regular regression testing and monitoring will maintain security posture over time.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Security Testing Workflow
- API endpoints
  - CORS: verify preflight and allow-origin headers
  - Rate limiting: simulate burst requests and confirm 429 responses
  - Input validation: submit empty/oversized values and observe 422 responses
  - Health: confirm 200/503 under various DB states
- Database interactions
  - Pagination: verify limit/skip caps and projection exclusions
- Middleware
  - Security headers: inspect response headers for XFO, XCTO, Referrer-Policy
- Frontend integration
  - Headers: validate CSP/HSTS/COOP via browser dev tools
  - Monitoring: confirm Sentry captures errors and traces

**Section sources**
- [test_security.py](file://backend/tests/test_security.py#L10-L37)
- [status.py](file://backend/routes/status.py#L40-L63)
- [server.py](file://backend/server.py#L94-L102)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)

### Vulnerability Assessment Procedures
- XSS
  - Inject script payloads into client_name and verify sanitization/validation
  - Review CSP to restrict script sources
- CSRF
  - Implement anti-CSRF tokens for state-changing operations and test token validation
- Injection
  - Validate that MongoDB queries are not constructed from user input; rely on Pydantic and Motor
- Secret exposure
  - Run Gitleaks to detect exposed secrets in commits

**Section sources**
- [models.py](file://backend/models.py#L16-L23)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [security.yml](file://.github/workflows/security.yml#L1-L19)

### Penetration Testing Methodologies
- Reconnaissance: enumerate endpoints and headers
- Enumeration: test rate limits and input constraints
- Exploitation attempts: XSS payloads, CSRF tokens, injection vectors
- Post-exploitation: assess impact and remediation

[No sources needed since this section provides general guidance]

### Security Regression Testing
- Unit tests: CORS, validation, health
- Integration tests: rate limiting across concurrent requests
- Compliance checks: headers scanner and Lighthouse audits

**Section sources**
- [test_security.py](file://backend/tests/test_security.py#L10-L37)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L136-L141)

### Security Test Automation and CI
- Gitleaks: detect secrets in commits
- Astro CI: build and test frontend assets
- Backend tests: run with mocked DB and AsyncClient

**Section sources**
- [security.yml](file://.github/workflows/security.yml#L1-L19)
- [test.yml](file://.github/workflows/test.yml#L1-L54)
- [conftest.py](file://backend/tests/conftest.py#L14-L34)

### Security Monitoring
- Sentry client and server configs capture errors and traces
- Structured JSON logs improve observability

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L19-L43)