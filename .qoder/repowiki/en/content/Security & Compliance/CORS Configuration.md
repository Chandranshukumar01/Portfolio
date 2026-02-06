# CORS Configuration

<cite>
**Referenced Files in This Document**
- [backend/.env](file://backend/.env)
- [backend/config.py](file://backend/config.py)
- [backend/server.py](file://backend/server.py)
- [backend/tests/test_security.py](file://backend/tests/test_security.py)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md)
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

## Introduction
This document explains the portfolio’s CORS configuration, focusing on how cross-origin requests are permitted, secured, and validated. It covers the CORS middleware setup, the allowed origins configuration via environment variables, credential handling, and method/header restrictions. It also provides practical configuration patterns, common issues and solutions, development versus production best practices, and security benefits against cross-site request forgery and similar threats.

## Project Structure
The CORS configuration spans three primary areas:
- Environment-driven origin list in the backend
- FastAPI CORS middleware registration
- Frontend security headers that complement CORS and other protections

```mermaid
graph TB
subgraph "Backend"
ENV[".env<br/>CORS_ORIGINS"] --> CFG["config.py<br/>CORS_ORIGINS"]
CFG --> SRV["server.py<br/>CORSMiddleware"]
end
subgraph "Frontend"
HEAD["_headers<br/>Security headers"]
end
ORIG["Trusted Origins"] --> SRV
HEAD --> SRV
```

**Diagram sources**
- [backend/.env](file://backend/.env#L1-L3)
- [backend/config.py](file://backend/config.py#L20-L22)
- [backend/server.py](file://backend/server.py#L82-L89)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)

**Section sources**
- [backend/.env](file://backend/.env#L1-L3)
- [backend/config.py](file://backend/config.py#L20-L22)
- [backend/server.py](file://backend/server.py#L82-L89)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)

## Core Components
- Allowed origins: Loaded from the environment variable and split into a list for the middleware.
- CORS middleware: Registered with credentials allowed, explicit allowed methods, and allowed headers.
- Testing: An integration test verifies preflight OPTIONS requests succeed for a trusted origin.

Key implementation references:
- Origin list loading and splitting: [backend/config.py](file://backend/config.py#L20-L22)
- CORS middleware registration with credentials, methods, and headers: [backend/server.py](file://backend/server.py#L82-L89)
- Test verifying allowed origin behavior: [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

**Section sources**
- [backend/config.py](file://backend/config.py#L20-L22)
- [backend/server.py](file://backend/server.py#L82-L89)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

## Architecture Overview
The CORS flow for a cross-origin request:

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Backend as "FastAPI App"
participant Middleware as "CORSMiddleware"
participant Test as "Test Suite"
Browser->>Backend : "OPTIONS /api/status"<br/>Origin : "http : //localhost : 3000"
Backend->>Middleware : "Invoke CORS checks"
Middleware-->>Backend : "Allow if origin/method/header permitted"
Backend-->>Browser : "200 OK + CORS headers"
Test->>Backend : "OPTIONS /api/status"<br/>Origin : "http : //localhost : 3000"
Backend->>Middleware : "Invoke CORS checks"
Middleware-->>Backend : "Allow"
Backend-->>Test : "200 OK + CORS headers"
```

**Diagram sources**
- [backend/server.py](file://backend/server.py#L82-L89)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

## Detailed Component Analysis

### Allowed Origins Configuration
- Origins are sourced from the environment variable and split into a list.
- Default fallback ensures the middleware has a value even if the environment variable is missing.
- The list is passed directly to the CORS middleware’s allow_origins setting.

Implementation references:
- Environment variable usage and splitting: [backend/config.py](file://backend/config.py#L20-L22)
- Environment defaults and fallback: [backend/.env](file://backend/.env#L1-L3)

Practical patterns:
- Development: Include local ports for Astro dev server and potential preview servers.
- Production: Limit to approved domains and subdomains; avoid wildcards.

**Section sources**
- [backend/config.py](file://backend/config.py#L20-L22)
- [backend/.env](file://backend/.env#L1-L3)

### CORS Middleware Setup
- Credentials: Enabled to support cookie-based sessions or Authorization headers.
- Methods: Explicitly allowed GET, POST, PUT, DELETE.
- Headers: Explicitly allowed Content-Type, Authorization, and X-Requested-With.
- Origins: Provided by the environment-driven list.

Implementation references:
- Middleware registration and options: [backend/server.py](file://backend/server.py#L82-L89)

Security implications:
- Explicit allowlists reduce risk of CSRF and unauthorized cross-origin access.
- Limiting headers and methods reduces attack surface.

**Section sources**
- [backend/server.py](file://backend/server.py#L82-L89)

### Credential Handling
- allow_credentials is enabled in the middleware, allowing cookies and Authorization headers to be sent cross-origin.
- Ensure that allow_any_credentials is not used; instead, restrict allow_origins to known origins.

Implementation references:
- Credentials flag: [backend/server.py](file://backend/server.py#L85-L89)

**Section sources**
- [backend/server.py](file://backend/server.py#L85-L89)

### Method and Header Restrictions
- Allowed methods: GET, POST, PUT, DELETE.
- Allowed headers: Content-Type, Authorization, X-Requested-With.
- These minimize exposure to unexpected or unsafe operations.

Implementation references:
- Methods and headers lists: [backend/server.py](file://backend/server.py#L87-L89)

**Section sources**
- [backend/server.py](file://backend/server.py#L87-L89)

### Testing CORS Behavior
- A test performs an OPTIONS preflight request with a trusted Origin and asserts successful CORS headers.
- This validates that the middleware permits the origin and responds appropriately to preflights.

Implementation references:
- Preflight test: [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

**Section sources**
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

### Frontend Security Headers Complement
- The frontend’s _headers file sets multiple security headers that complement CORS, including X-Content-Type-Options, Referrer-Policy, and others.
- While not CORS-specific, these headers improve overall security posture.

Implementation references:
- Security headers: [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)
- Additional guidance: [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

**Section sources**
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [docs/SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

## Dependency Analysis
CORS depends on environment configuration and middleware registration:

```mermaid
graph LR
ENV[".env"] --> CFG["config.py"]
CFG --> SRV["server.py"]
SRV --> MW["CORSMiddleware"]
TEST["tests/test_security.py"] --> SRV
```

**Diagram sources**
- [backend/.env](file://backend/.env#L1-L3)
- [backend/config.py](file://backend/config.py#L20-L22)
- [backend/server.py](file://backend/server.py#L82-L89)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

**Section sources**
- [backend/.env](file://backend/.env#L1-L3)
- [backend/config.py](file://backend/config.py#L20-L22)
- [backend/server.py](file://backend/server.py#L82-L89)
- [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

## Performance Considerations
- Keep allow_origins minimal to reduce unnecessary preflight overhead.
- Avoid wildcard origins; they disable credentials and increase risk.
- Restrict allowed methods and headers to only what is necessary for legitimate clients.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

Common issues and resolutions:
- Preflight failures for trusted origins
  - Cause: Origin not included in allow_origins.
  - Resolution: Add the origin to CORS_ORIGINS in the environment and redeploy.
  - Reference: [backend/server.py](file://backend/server.py#L82-L89), [backend/config.py](file://backend/config.py#L20-L22)

- Missing CORS headers in responses
  - Cause: Middleware not registered or allow_origins empty.
  - Resolution: Confirm middleware registration and environment configuration.
  - Reference: [backend/server.py](file://backend/server.py#L82-L89)

- Unexpected 403 or blocked requests
  - Cause: Disallowed method or header.
  - Resolution: Add the method or header to allow_methods or allow_headers.
  - Reference: [backend/server.py](file://backend/server.py#L87-L89)

- Credentials not working
  - Cause: allow_credentials not enabled or origin set to wildcard.
  - Resolution: Enable allow_credentials and restrict origins to known values.
  - Reference: [backend/server.py](file://backend/server.py#L85-L89)

- Testing CORS behavior
  - Use the existing test as a model to verify preflight responses for your origins.
  - Reference: [backend/tests/test_security.py](file://backend/tests/test_security.py#L10-L18)

Development vs. production guidance:
- Development
  - Include localhost and local ports for Astro dev server.
  - Example origins: http://localhost:3000, http://localhost:5173.
  - Reference: [backend/.env](file://backend/.env#L1-L3)

- Production
  - Limit origins to approved domains and subdomains.
  - Disable credentials unless absolutely required.
  - Keep methods and headers as narrow as possible.
  - Reference: [backend/server.py](file://backend/server.py#L82-L89)

Security benefits of restrictive CORS:
- Prevents CSRF by ensuring only trusted origins can initiate requests.
- Reduces exposure to cross-origin data leakage and malicious requests.
- Limits attack surface by restricting methods and headers.

[No sources needed since this section provides general guidance]

## Conclusion
The portfolio’s CORS configuration is environment-driven, explicit, and security-conscious. By restricting origins, methods, and headers, and enabling credentials only when necessary, the system mitigates common cross-origin threats. Complement CORS with robust frontend security headers and rigorous testing to maintain a strong security posture across development and production.