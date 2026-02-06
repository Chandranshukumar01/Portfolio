# Security Headers & Middleware

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [status.py](file://backend/routes/status.py)
- [test_security.py](file://backend/tests/test_security.py)
- [conftest.py](file://backend/tests/conftest.py)
- [requirements.txt](file://backend/requirements.txt)
- [_headers (public)](file://frontend-astro/public/_headers)
- [_headers (dist)](file://frontend-astro/dist/_headers)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md)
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
This document explains the security headers and middleware implementation across the backend and frontend of the portfolio project. It focuses on the custom SecurityHeadersMiddleware class and the configuration of X-Content-Type-Options, X-Frame-Options, and Referrer-Policy. It also documents how server-side security headers integrate with client-side configurations, precedence rules, and debugging techniques. Practical examples and testing methodologies are included to help ensure compliance with security best practices.

## Project Structure
The security posture spans two layers:
- Backend (FastAPI): Implements a custom middleware to inject essential security headers and integrates rate limiting and CORS.
- Frontend (Astro static build): Provides server-level headers via _headers files for assets and caching.

```mermaid
graph TB
subgraph "Backend (FastAPI)"
Srv["server.py<br/>FastAPI app"]
MW["SecurityHeadersMiddleware<br/>BaseHTTPMiddleware subclass"]
CORS["CORSMiddleware"]
RT["Routes<br/>status.py"]
end
subgraph "Frontend (Astro)"
Pub["_headers (public)<br/>Static server headers"]
Dist["_headers (dist)<br/>Built artifacts headers"]
end
Client["Browser"] --> Srv
Srv --> MW
Srv --> CORS
Srv --> RT
Client --> Pub
Client --> Dist
```

**Diagram sources**
- [server.py](file://backend/server.py#L91-L102)
- [status.py](file://backend/routes/status.py#L1-L64)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [status.py](file://backend/routes/status.py#L1-L64)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

## Core Components
- SecurityHeadersMiddleware: A lightweight middleware that modifies outgoing responses to include X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.
- Backend CORS: Secure CORS configuration is applied globally.
- Frontend _headers: Static server headers for CSP, HSTS, XFO, XCTO, Referrer-Policy, COOP, and Permissions-Policy are defined in Astro’s public and dist outputs.

Key implementation references:
- Middleware definition and registration: [server.py](file://backend/server.py#L91-L102)
- CORS configuration: [server.py](file://backend/server.py#L82-L89)
- Frontend headers (public): [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- Frontend headers (dist): [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

## Architecture Overview
The request/response flow for security headers:

```mermaid
sequenceDiagram
participant B as "Browser"
participant F as "FastAPI App<br/>server.py"
participant M as "SecurityHeadersMiddleware"
participant C as "CORSMiddleware"
participant R as "Route Handler<br/>status.py"
participant P as "Static Server<br/>_headers"
B->>F : "HTTP Request"
F->>C : "Apply CORS policies"
C-->>F : "Proceed"
F->>M : "Dispatch to middleware chain"
M->>R : "Call next()"
R-->>M : "Response"
M->>M : "Set X-Content-Type-Options, X-Frame-Options,<br/>Referrer-Policy"
M-->>F : "Enhanced response"
F-->>B : "HTTP Response"
Note over B,P : "Static assets served with _headers"
```

**Diagram sources**
- [server.py](file://backend/server.py#L91-L102)
- [status.py](file://backend/routes/status.py#L14-L16)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)

## Detailed Component Analysis

### SecurityHeadersMiddleware
- Purpose: Ensures every response includes X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.
- Implementation pattern: Subclasses BaseHTTPMiddleware and overrides dispatch to modify response headers after the route handler runs.
- Behavior: Adds headers unconditionally; consider environment-specific toggles for production/staging differentiation.

```mermaid
classDiagram
class BaseHTTPMiddleware {
+dispatch(request, call_next)
}
class SecurityHeadersMiddleware {
+dispatch(request, call_next)
}
BaseHTTPMiddleware <|-- SecurityHeadersMiddleware
```

**Diagram sources**
- [server.py](file://backend/server.py#L94-L100)

**Section sources**
- [server.py](file://backend/server.py#L91-L102)

### X-Content-Type-Options
- Purpose: Prevents MIME-type sniffing, reducing the risk of content being interpreted in unintended ways.
- Backend configuration: Set to "nosniff".
- Frontend configuration: Present in static server headers.

Practical references:
- Backend assignment: [server.py](file://backend/server.py#L97)
- Frontend header: [_headers (public)](file://frontend-astro/public/_headers#L5), [_headers (dist)](file://frontend-astro/dist/_headers#L5)

**Section sources**
- [server.py](file://backend/server.py#L97)
- [_headers (public)](file://frontend-astro/public/_headers#L5)
- [_headers (dist)](file://frontend-astro/dist/_headers#L5)

### X-Frame-Options
- Purpose: Protects against clickjacking by controlling whether a page can be embedded in frames/iframes.
- Backend configuration: Set to "DENY".
- Frontend configuration: Present as "SAMEORIGIN" in static headers.

Practical references:
- Backend assignment: [server.py](file://backend/server.py#L98)
- Frontend header: [_headers (public)](file://frontend-astro/public/_headers#L4), [_headers (dist)](file://frontend-astro/dist/_headers#L4)

**Section sources**
- [server.py](file://backend/server.py#L98)
- [_headers (public)](file://frontend-astro/public/_headers#L4)
- [_headers (dist)](file://frontend-astro/dist/_headers#L4)

### Referrer-Policy
- Purpose: Controls how much referrer information is sent with requests.
- Backend configuration: Set to "strict-origin-when-cross-origin".
- Frontend configuration: Present in static headers.

Practical references:
- Backend assignment: [server.py](file://backend/server.py#L99)
- Frontend header: [_headers (public)](file://frontend-astro/public/_headers#L6), [_headers (dist)](file://frontend-astro/dist/_headers#L6)

**Section sources**
- [server.py](file://backend/server.py#L99)
- [_headers (public)](file://frontend-astro/public/_headers#L6)
- [_headers (dist)](file://frontend-astro/dist/_headers#L6)

### Integration Between Server-Side and Client-Side Configurations
- Backend middleware applies headers to dynamic responses.
- Frontend _headers apply headers to static assets and cache policies.
- When both are present, static server headers take effect at the edge/static layer; dynamic responses are enhanced by the backend middleware.

References:
- Backend middleware: [server.py](file://backend/server.py#L91-L102)
- Frontend headers: [_headers (public)](file://frontend-astro/public/_headers#L1-L21), [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

**Section sources**
- [server.py](file://backend/server.py#L91-L102)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

### Header Precedence Rules
- Static server headers (e.g., _headers) apply to static assets and may override per-route headers.
- Dynamic responses from the backend are modified by SecurityHeadersMiddleware after routing.
- If both static and dynamic layers set the same header, the last writer typically wins. In practice:
  - Static server headers apply to static assets.
  - Backend middleware ensures dynamic responses include the required headers.

References:
- Static headers: [_headers (public)](file://frontend-astro/public/_headers#L1-L21), [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- Dynamic headers: [server.py](file://backend/server.py#L91-L102)

**Section sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [server.py](file://backend/server.py#L91-L102)

### OWASP Security Recommendations Implementation
- The project aligns with OWASP guidelines by:
  - Enforcing X-Content-Type-Options and X-Frame-Options at both static and dynamic layers.
  - Using a conservative Referrer-Policy.
  - Providing comprehensive CSP at the static layer.
  - Including COOP and Permissions-Policy at the static layer.
- Additional server-side headers (e.g., HSTS) are documented in the security guide and can be applied at the platform layer.

References:
- Static headers (CSP, HSTS, COOP, Permissions-Policy): [_headers (public)](file://frontend-astro/public/_headers#L1-L21), [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- Security guidance: [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

**Section sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)

### Response Modification Techniques
- The middleware modifies response headers post-processing, ensuring all routes benefit uniformly.
- Consider adding environment gating (e.g., production-only) to avoid noisy headers in development.

Reference:
- Response header injection: [server.py](file://backend/server.py#L95-L100)

**Section sources**
- [server.py](file://backend/server.py#L95-L100)

### Practical Examples of Security Header Configuration
- Backend middleware configuration: [server.py](file://backend/server.py#L91-L102)
- Frontend static headers (public): [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- Frontend static headers (dist): [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- Platform examples (documentation): [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L83-L133)

**Section sources**
- [server.py](file://backend/server.py#L91-L102)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L83-L133)

### Browser Security Policy Enforcement
- Static CSP and related headers are enforced by the static server for assets.
- Dynamic responses receive additional headers from the backend middleware.
- Use browser devtools Network panel to inspect response headers and confirm presence.

References:
- Static headers: [_headers (public)](file://frontend-astro/public/_headers#L1-L21), [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- Dynamic headers: [server.py](file://backend/server.py#L91-L102)

**Section sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [server.py](file://backend/server.py#L91-L102)

### Compliance with Security Best Practices
- The project includes:
  - CSP at the static layer.
  - X-Content-Type-Options and X-Frame-Options at both static and dynamic layers.
  - Referrer-Policy at both layers.
  - COOP and Permissions-Policy at the static layer.
- Validation and verification steps are documented in the security guide.

References:
- Static headers: [_headers (public)](file://frontend-astro/public/_headers#L1-L21), [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- Security guidance: [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L136-L154)

**Section sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L136-L154)

## Dependency Analysis
- Backend depends on Starlette’s BaseHTTPMiddleware for implementing SecurityHeadersMiddleware.
- Backend routes depend on the shared limiter from app state.
- Testing uses httpx AsyncClient with ASGI transport to validate CORS and endpoint behavior.

```mermaid
graph LR
Req["requirements.txt"] --> FA["fastapi"]
Req --> SU["uvicorn"]
Req --> SL["slowapi"]
Srv["server.py"] --> FA
Srv --> SL
RT["status.py"] --> SL
Test["test_security.py"] --> AC["httpx.AsyncClient"]
Conf["conftest.py"] --> Srv
```

**Diagram sources**
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [server.py](file://backend/server.py#L1-L122)
- [status.py](file://backend/routes/status.py#L1-L64)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [server.py](file://backend/server.py#L1-L122)
- [status.py](file://backend/routes/status.py#L1-L64)
- [test_security.py](file://backend/tests/test_security.py#L1-L38)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)

## Performance Considerations
- Middleware adds negligible overhead as it only writes headers.
- Static headers reduce runtime processing for assets.
- Keep CSP directives minimal and precise to avoid blocking legitimate resources.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing headers on dynamic routes:
  - Confirm SecurityHeadersMiddleware is registered and not overridden by later middleware.
  - Reference: [server.py](file://backend/server.py#L91-L102)
- Conflicting X-Frame-Options values:
  - Static server sets "SAMEORIGIN"; backend sets "DENY". Ensure the intended policy is applied at the right layer.
  - References: [server.py](file://backend/server.py#L98), [_headers (public)](file://frontend-astro/public/_headers#L4)
- Verifying headers:
  - Use browser devtools Network panel to inspect response headers.
  - Run static headers through a scanner to validate CSP and related headers.
  - References: [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L136-L141)

Validation references:
- CORS and endpoint tests: [test_security.py](file://backend/tests/test_security.py#L10-L37)
- Test harness: [conftest.py](file://backend/tests/conftest.py#L36-L39)

**Section sources**
- [server.py](file://backend/server.py#L91-L102)
- [_headers (public)](file://frontend-astro/public/_headers#L4)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L136-L141)
- [test_security.py](file://backend/tests/test_security.py#L10-L37)
- [conftest.py](file://backend/tests/conftest.py#L36-L39)

## Conclusion
The project implements a layered security strategy: static headers for assets and dynamic headers for backend responses. The custom SecurityHeadersMiddleware ensures baseline protections for all responses, while static headers provide strong CSP and policy controls. Together with CORS and rate limiting, this approach aligns with OWASP recommendations and supports robust browser security enforcement.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: Security Header Injection Flow
```mermaid
flowchart TD
Start(["Incoming Request"]) --> CORS["Apply CORS"]
CORS --> MW["SecurityHeadersMiddleware.dispatch()"]
MW --> CallNext["call_next(request)"]
CallNext --> Route["Route Handler"]
Route --> BuildResp["Build Response"]
BuildResp --> Inject["Inject X-Content-Type-Options<br/>Inject X-Frame-Options<br/>Inject Referrer-Policy"]
Inject --> Return(["Return Response"])
```

**Diagram sources**
- [server.py](file://backend/server.py#L94-L100)

### Appendix B: Environment and Configuration Notes
- Environment variables for backend:
  - MONGO_URL, DB_NAME, CORS_ORIGINS are loaded from .env.
  - References: [config.py](file://backend/config.py#L12-L26), [.env.example](file://backend/.env.example#L1-L4)
- Middleware registration:
  - References: [server.py](file://backend/server.py#L91-L102)

**Section sources**
- [config.py](file://backend/config.py#L12-L26)
- [.env.example](file://backend/.env.example#L1-L4)
- [server.py](file://backend/server.py#L91-L102)