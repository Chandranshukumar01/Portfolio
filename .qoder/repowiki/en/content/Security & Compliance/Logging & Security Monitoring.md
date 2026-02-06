# Logging & Security Monitoring

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [status.py](file://backend/routes/status.py)
- [test_security.py](file://backend/tests/test_security.py)
- [conftest.py](file://backend/tests/conftest.py)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [.env](file://backend/.env)
- [requirements.txt](file://backend/requirements.txt)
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
This document explains the logging configuration and security monitoring implementation across the backend and frontend of the project. It covers structured JSON logging, environment-based configuration, production best practices, logging levels, sensitive data handling, and log aggregation strategies. It also documents security event logging, audit trail implementation, log analysis techniques, monitoring system integration, retention policies, compliance requirements, and log integrity safeguards for security investigations.

## Project Structure
The logging and security monitoring spans the backend FastAPI application, route handlers, tests, and the frontend Sentry integration. The backend defines structured logging and rate-limiting behavior, while the frontend integrates Sentry for client-side error and performance monitoring.

```mermaid
graph TB
subgraph "Backend"
S["server.py<br/>Logging config, rate limiter, middleware"]
C["config.py<br/>Environment and DB connection"]
R["routes/status.py<br/>Rate-limited endpoints"]
T["tests/test_security.py<br/>Security-related tests"]
TC["tests/conftest.py<br/>Test fixtures"]
E[".env<br/>Environment variables"]
REQ["requirements.txt<br/>Dependencies"]
end
subgraph "Frontend"
SC["sentry.client.config.js<br/>Client-side monitoring"]
SS["sentry.server.config.js<br/>Server-side monitoring"]
end
subgraph "Docs"
SH["docs/SECURITY_HEADERS.md<br/>Security headers guidance"]
end
S --> C
S --> R
S --> REQ
R --> C
T --> S
T --> TC
S --> E
SC --> S
SS --> S
SH -. compliance guidance .- S
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L64)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [.env](file://backend/.env#L1-L3)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L107)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L64)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [.env](file://backend/.env#L1-L3)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L107)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Core Components
- Structured JSON logging: Production-ready JSON formatter with timestamp, level, logger name, message, and optional exception payload.
- Environment-based logging configuration: LOG_LEVEL and LOG_FORMAT environment variables control verbosity and output format.
- Rate limiting and DoS protection: SlowAPI limiter with Redis-backed storage in production for multi-worker deployments.
- Security headers middleware: Adds essential headers at the response stage.
- Frontend Sentry integration: Client and server-side monitoring initialization.

Key implementation references:
- Logging configuration and JSON formatter: [server.py](file://backend/server.py#L15-L43)
- Rate limiter setup and Redis fallback: [server.py](file://backend/server.py#L45-L54)
- Security headers middleware: [server.py](file://backend/server.py#L91-L102)
- Route-level rate limiting: [status.py](file://backend/routes/status.py#L20-L52)
- Environment variables: [config.py](file://backend/config.py#L12-L26), [.env](file://backend/.env#L1-L3)
- Dependencies: [requirements.txt](file://backend/requirements.txt#L1-L19)
- Frontend Sentry configs: [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15), [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

**Section sources**
- [server.py](file://backend/server.py#L15-L102)
- [status.py](file://backend/routes/status.py#L20-L52)
- [config.py](file://backend/config.py#L12-L26)
- [.env](file://backend/.env#L1-L3)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Architecture Overview
The backend initializes logging and rate limiting at startup, applies security headers to responses, and exposes rate-limited endpoints. Tests validate CORS behavior and health endpoints. The frontend integrates Sentry for error and performance telemetry.

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App"
participant Lim as "SlowAPI Limiter"
participant Sec as "SecurityHeadersMiddleware"
participant DB as "MongoDB"
participant Log as "Logger"
Client->>App : "HTTP request"
App->>Sec : "Apply security headers"
Sec-->>App : "Response with headers"
App->>Lim : "Check rate limit"
alt "Allowed"
App->>DB : "Database operation"
DB-->>App : "Result"
App-->>Client : "Response"
App->>Log : "Log structured JSON"
else "Exceeded"
App-->>Client : "429 Too Many Requests"
App->>Log : "Log rate limit event"
end
```

**Diagram sources**
- [server.py](file://backend/server.py#L45-L102)
- [status.py](file://backend/routes/status.py#L20-L52)
- [config.py](file://backend/config.py#L28-L56)

## Detailed Component Analysis

### Structured JSON Logging Implementation
- Purpose: Standardize logs for machine parsing and aggregation in production environments.
- Fields: timestamp, level, logger, message, and optional exception.
- Configuration: Controlled by LOG_LEVEL and LOG_FORMAT environment variables.
- Handler: StreamHandler with either JSONFormatter or text Formatter.

```mermaid
classDiagram
class JSONFormatter {
+format(record) string
}
class LoggerConfig {
+log_level string
+log_format string
+handler StreamHandler
}
JSONFormatter <.. LoggerConfig : "used by"
```

**Diagram sources**
- [server.py](file://backend/server.py#L19-L43)

Practical guidance:
- Set LOG_FORMAT=json for production to emit structured logs.
- Use LOG_LEVEL to adjust verbosity (e.g., INFO, WARNING, ERROR).
- Include exception payloads only when needed to avoid noise.

**Section sources**
- [server.py](file://backend/server.py#L15-L43)

### Environment-Based Logging Configuration
- Variables:
  - LOG_LEVEL: Controls minimum logging threshold.
  - LOG_FORMAT: "json" for structured logs; defaults to text.
- Behavior: Selects appropriate formatter at startup.

Operational tips:
- CI/CD: Export LOG_LEVEL and LOG_FORMAT in deployment environments.
- Local development: Keep LOG_FORMAT=text for readability.

**Section sources**
- [server.py](file://backend/server.py#L15-L17)
- [.env](file://backend/.env#L1-L3)

### Rate Limiting and DoS Protection
- Global limiter: Shared across routes via app.state.limiter.
- Storage:
  - Redis-backed when REDIS_URL is present.
  - In-memory fallback otherwise.
- Endpoint examples:
  - POST /api/status: 10 per minute.
  - GET /api/status: 50 per minute.
- Health endpoint: 100 per minute.

```mermaid
flowchart TD
Start(["Incoming Request"]) --> Check["Check Rate Limit"]
Check --> Allowed{"Within Limits?"}
Allowed --> |Yes| Handle["Handle Request"]
Allowed --> |No| Reject["Return 429 Too Many Requests"]
Handle --> DB["Database Operation"]
DB --> Resp["Return Response"]
Reject --> LogRL["Log Rate Limit Event"]
Resp --> LogOK["Log Success"]
LogRL --> End(["Exit"])
LogOK --> End
```

**Diagram sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L20-L63)

**Section sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L20-L63)
- [config.py](file://backend/config.py#L24-L26)

### Security Headers Middleware
- Applied at response stage to harden transport and embedding risks.
- Headers include X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App"
participant Sec as "SecurityHeadersMiddleware"
participant Next as "Next Handler"
Client->>App : "HTTP request"
App->>Sec : "Dispatch"
Sec->>Next : "Call next handler"
Next-->>Sec : "Response"
Sec->>Sec : "Add security headers"
Sec-->>Client : "Response with headers"
```

**Diagram sources**
- [server.py](file://backend/server.py#L91-L102)

**Section sources**
- [server.py](file://backend/server.py#L91-L102)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L107)

### Route-Level Rate Limiting
- Dependency injection retrieves the shared limiter from app.state.
- Enforces per-endpoint limits with safe caps for pagination parameters.

Best practices:
- Always cap limit and skip to prevent abuse.
- Use distinct limits per endpoint based on resource cost.

**Section sources**
- [status.py](file://backend/routes/status.py#L9-L11)
- [status.py](file://backend/routes/status.py#L20-L63)

### Database Connectivity Logging
- Connection lifecycle emits INFO logs on successful connect and close.
- Health check endpoint surfaces DB connectivity status.

**Section sources**
- [config.py](file://backend/config.py#L32-L56)
- [server.py](file://backend/server.py#L104-L122)

### Frontend Sentry Integration
- Client-side: Browser tracing and session replay integrations.
- Server-side: Performance tracing initialization.
- DSN is sourced from environment variables.

```mermaid
graph LR
FE["Frontend App"] --> |Errors/Traces| Sentry["Sentry Backend"]
BE["Backend App"] --> |Structured Logs| SIEM["SIEM/ELK"]
FE --> |Client Telemetry| Sentry
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Dependency Analysis
- Logging depends on Python logging module and environment variables.
- Rate limiting depends on SlowAPI and optionally Redis.
- Security headers are applied via Starlette middleware.
- Frontend Sentry depends on @sentry/astro and environment variables.

```mermaid
graph TB
LOG["Logging (server.py)"] --> ENV["Environment Variables (.env)"]
RL["Rate Limiting (server.py)"] --> SLOWAPI["slowapi"]
RL --> REDIS["redis (optional)"]
SEC["Security Headers (server.py)"] --> STARLETTE["starlette"]
SEN_CLI["Sentry Client (frontend)"] --> SENTRY_ASTRO["@sentry/astro"]
SEN_SRV["Sentry Server (frontend)"] --> SENTRY_ASTRO
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Performance Considerations
- Prefer JSON logging in production for efficient ingestion and parsing.
- Tune LOG_LEVEL to reduce overhead in high-throughput scenarios.
- Use Redis-backed rate limiting for multi-worker deployments to maintain consistent limits.
- Avoid logging sensitive data; redact or mask fields in structured logs.

## Troubleshooting Guide
Common issues and resolutions:
- Missing environment variables:
  - Symptom: Runtime error during startup.
  - Resolution: Ensure required variables are set in .env and exported in the environment.
  - Reference: [config.py](file://backend/config.py#L12-L17)
- Health endpoint returns 503:
  - Symptom: Database not initialized or connection failure.
  - Resolution: Verify DB connectivity and credentials; check INFO logs for connection messages.
  - Reference: [server.py](file://backend/server.py#L104-L122), [config.py](file://backend/config.py#L32-L56)
- Rate limit exceeded:
  - Symptom: 429 responses from endpoints.
  - Resolution: Adjust limits or increase quota; review logs for rate limit events.
  - Reference: [server.py](file://backend/server.py#L45-L73), [status.py](file://backend/routes/status.py#L20-L63)
- CORS failures in tests:
  - Symptom: Preflight requests failing or missing allow-origin headers.
  - Resolution: Confirm allowed origins and preflight headers in tests.
  - Reference: [test_security.py](file://backend/tests/test_security.py#L10-L18), [conftest.py](file://backend/tests/conftest.py#L14-L34)

**Section sources**
- [config.py](file://backend/config.py#L12-L17)
- [server.py](file://backend/server.py#L104-L122)
- [status.py](file://backend/routes/status.py#L20-L63)
- [test_security.py](file://backend/tests/test_security.py#L10-L18)
- [conftest.py](file://backend/tests/conftest.py#L14-L34)

## Conclusion
The backend implements production-grade structured logging and robust rate limiting with environment-based configuration. Security headers are enforced at the response layer, and the frontend integrates Sentry for comprehensive error and performance monitoring. Together, these components support effective log aggregation, security event logging, audit trails, and compliance-aligned operational practices.

## Appendices

### Logging Levels and Sensitive Data Handling
- Levels: Use INFO for lifecycle events, WARNING for potential issues, ERROR for failures.
- Sensitive data: Never log credentials, tokens, or personally identifiable information. Redact fields in structured logs and avoid printing raw request bodies.

### Log Aggregation Strategies
- Forward JSON logs to a centralized collector (e.g., ELK, Splunk, Loki).
- Index by timestamp, level, logger, and correlation IDs for efficient querying.
- Ship logs securely over TLS and enforce retention policies.

### Security Event Logging and Audit Trails
- Record authentication attempts, authorization decisions, and administrative actions.
- Include contextual fields: actor, target, action, outcome, and timestamp.
- Ensure immutable storage and signed logs for legal admissibility.

### Compliance and Integrity
- Align headers and configurations with OWASP and platform-specific guidelines.
- Prevent log tampering by storing logs on immutable media and signing entries.
- Maintain audit trails with unalterable timestamps and chain-of-custody metadata.

**Section sources**
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L107)