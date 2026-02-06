# Architecture & Design

<cite>
**Referenced Files in This Document**
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [public/_headers](file://frontend-astro/public/_headers)
- [dist/_headers](file://frontend-astro/dist/_headers)
- [dist/_redirects](file://frontend-astro/dist/_redirects)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json)
- [src/pages/api/contact.ts](file://frontend-astro/src/pages/api/contact.ts)
- [src/sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [src/sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [routes/status.py](file://backend/routes/status.py)
- [backend/.env](file://backend/.env)
- [backend/requirements.txt](file://backend/requirements.txt)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/test.yml](file://.github/workflows/test.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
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
This document describes the architecture and design of the portfolio project’s full-stack system. It combines an Astro-powered frontend with a FastAPI backend, emphasizing performance-first principles, edge computing via Cloudflare Pages, and robust observability and security controls. The frontend leverages Astro Islands for interactive components, while the backend provides a minimal API surface with rate limiting, structured logging, and security headers. The system integrates Cloudflare’s edge runtime for serverless compute, uses Sentry for performance and error monitoring, and enforces strong CSP and caching policies through Cloudflare headers and redirects.

## Project Structure
The repository is organized into two primary areas:
- frontend-astro: Astro-based static site with serverless edge integration, React integration, and Sentry instrumentation.
- backend: FastAPI microservice with MongoDB connectivity, rate limiting, and security middleware.

```mermaid
graph TB
subgraph "Frontend (Astro)"
A_pkg["package.json"]
A_cfg["astro.config.mjs"]
A_pub_hdr["public/_headers"]
A_dist_hdr["dist/_headers"]
A_dist_red["dist/_redirects"]
A_dist_rt["dist/_routes.json"]
A_api["src/pages/api/contact.ts"]
A_sentry_c["src/sentry.client.config.js"]
A_sentry_s["src/sentry.server.config.js"]
end
subgraph "Backend (FastAPI)"
B_srv["server.py"]
B_cfg["config.py"]
B_rt["routes/status.py"]
B_env[".env"]
B_req["requirements.txt"]
end
subgraph "CI/CD"
C_lh[".github/workflows/lighthouse-ci.yml"]
C_sec[".github/workflows/security.yml"]
C_tst[".github/workflows/test.yml"]
C_hyd[".github/workflows/hydration-guard.yml"]
end
A_pkg --> A_cfg
A_cfg --> A_api
A_cfg --> A_sentry_c
A_cfg --> A_sentry_s
A_pub_hdr --> A_dist_hdr
A_dist_red --> A_dist_rt
A_api --> B_srv
B_srv --> B_cfg
B_cfg --> B_rt
B_env --> B_cfg
B_req --> B_srv
C_lh --> A_cfg
C_sec --> B_srv
C_tst --> B_srv
C_hyd --> A_cfg
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [dist/_headers](file://frontend-astro/dist/_headers#L1-L21)
- [dist/_redirects](file://frontend-astro/dist/_redirects#L1-L5)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json#L1-L18)
- [src/pages/api/contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [src/sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [src/sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [routes/status.py](file://backend/routes/status.py#L1-L49)
- [backend/.env](file://backend/.env#L1-L3)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/test.yml](file://.github/workflows/test.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [dist/_headers](file://frontend-astro/dist/_headers#L1-L21)
- [dist/_redirects](file://frontend-astro/dist/_redirects#L1-L5)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json#L1-L18)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [routes/status.py](file://backend/routes/status.py#L1-L49)
- [backend/.env](file://backend/.env#L1-L3)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)

## Core Components
- Astro Frontend
  - Edge adapter: Cloudflare Pages integration for serverless SSR and ISR-like behavior.
  - React integration: Enables Astro Islands for interactive components.
  - Sentry instrumentation: Client and server-side monitoring with sampling configuration.
  - Security headers: CSP, HSTS, X-Frame-Options, and permissions policies applied via Cloudflare headers.
  - Build-time assets: Immutable caching via long-lived cache-control headers and route exclusions for static assets.
- FastAPI Backend
  - Minimal API surface with a dedicated /api prefix and health endpoint.
  - Rate limiting: Global and per-route limits using SlowAPI with Redis-backed storage in production.
  - Security middleware: CORS and custom security headers middleware.
  - Structured logging: JSON formatter for production logs.
  - Data persistence: MongoDB via Motor with connection pooling and lifecycle management.
- CI/CD and Observability
  - Lighthouse CI for automated performance audits.
  - Security scanning workflows.
  - Hydration guard workflow to prevent client-side hydration regressions.

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [dist/_headers](file://frontend-astro/dist/_headers#L1-L21)
- [server.py](file://backend/server.py#L45-L102)
- [config.py](file://backend/config.py#L28-L57)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)

## Architecture Overview
The system follows a performance-first, edge-native design:
- Frontend: Static site with Astro Islands and Cloudflare Pages edge runtime. React components are hydrated only where needed, minimizing bundle sizes and improving First Contentful Paint.
- Backend: Stateless FastAPI service with rate limiting and security middleware, connecting to MongoDB for persistence.
- Integrations: Cloudflare Turnstile for bot protection, EmailJS for outbound emails, Sentry for performance and error monitoring, and PostHog/Tailwind assets via CSP.

```mermaid
graph TB
Browser["Browser"]
CF["Cloudflare Pages Edge Runtime"]
Astro["Astro Frontend<br/>Islands + SSR"]
SentryFE["Sentry Client"]
SentryBE["Sentry Server"]
API["FastAPI Backend<br/>/api routes"]
RL["Rate Limiter<br/>SlowAPI + Redis"]
Sec["Security Headers Middleware"]
Mongo["MongoDB"]
Browser --> CF
CF --> Astro
Astro --> SentryFE
Astro --> API
Astro --> CF
API --> RL
API --> Sec
API --> Mongo
API --> SentryBE
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [src/pages/api/contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [server.py](file://backend/server.py#L45-L102)
- [config.py](file://backend/config.py#L28-L57)

## Detailed Component Analysis

### Frontend: Astro Islands and Edge Computing
- Edge adapter and SSR: The Astro configuration selects the Cloudflare adapter and server output mode, enabling edge SSR and ISR-like behavior.
- React integration: Enables Astro Islands for interactive components, allowing selective hydration.
- Sentry instrumentation: Client-side and server-side Sentry configurations capture performance and errors.
- Asset delivery: Long-term caching for static assets and route exclusions for admin and favicon resources.

```mermaid
sequenceDiagram
participant U as "User"
participant CF as "Cloudflare Edge"
participant AST as "Astro SSR"
participant API as "Contact API"
participant CAP as "Cloudflare Turnstile"
participant EMAIL as "EmailJS Endpoint"
U->>CF : "Submit contact form"
CF->>AST : "Render page with islands"
AST->>API : "POST /api/contact"
API->>CAP : "Verify token"
CAP-->>API : "Verification result"
API->>EMAIL : "Send email (REST)"
EMAIL-->>API : "Delivery status"
API-->>AST : "Response"
AST-->>U : "Success feedback"
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [src/pages/api/contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L59)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [src/pages/api/contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [dist/_headers](file://frontend-astro/dist/_headers#L1-L21)
- [dist/_redirects](file://frontend-astro/dist/_redirects#L1-L5)
- [dist/_routes.json](file://frontend-astro/dist/_routes.json#L1-L18)
- [src/sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [src/sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

### Backend: FastAPI Service
- Lifecycle and middleware: Startup/shutdown hooks manage MongoDB connections; CORS and security headers middleware enforce safe defaults.
- Rate limiting: Global limiter with Redis-backed storage in production; per-route decorators for granular limits.
- API surface: Health check endpoint and status checks CRUD under /api prefix.
- Logging: Structured JSON logging for production environments.

```mermaid
flowchart TD
Start(["Startup"]) --> ConnectDB["Connect to MongoDB"]
ConnectDB --> Ready(["App Ready"])
Ready --> Request["Incoming Request"]
Request --> LimitCheck{"Rate Limited?"}
LimitCheck --> |Yes| Deny["429 Rate Limit Exceeded"]
LimitCheck --> |No| Handle["Route Handler"]
Handle --> DB["MongoDB Operation"]
DB --> Resp["Return Response"]
Resp --> End(["Shutdown on Signal"])
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L89)
- [config.py](file://backend/config.py#L32-L54)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [routes/status.py](file://backend/routes/status.py#L1-L49)
- [backend/.env](file://backend/.env#L1-L3)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)

### Security and Compliance Controls
- Content Security Policy: Restricts sources for scripts, styles, fonts, images, and frames; includes Cloudflare Turnstile and analytics domains.
- Transport Security: HSTS with preload and includeSubDomains.
- Frame Options: Enforced via X-Frame-Options and CSP frame-ancestors.
- Permissions Policy: Explicitly disables geolocation, microphone, and camera.
- Access Control: CORS configured with allowed origins and headers; security headers middleware adds additional protections.

```mermaid
flowchart TD
Req["Incoming Request"] --> CSP["Apply CSP"]
CSP --> HSTS["Apply HSTS"]
HSTS --> XFO["Apply X-Frame-Options"]
XFO --> NOP["Apply Permissions-Policy"]
NOP --> CORS["Apply CORS"]
CORS --> SEC["Apply Security Headers"]
SEC --> Next["Proceed to Handler"]
```

**Diagram sources**
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [dist/_headers](file://frontend-astro/dist/_headers#L1-L21)
- [server.py](file://backend/server.py#L82-L102)

**Section sources**
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [dist/_headers](file://frontend-astro/dist/_headers#L1-L21)
- [server.py](file://backend/server.py#L82-L102)

### Observability and Monitoring
- Frontend: Sentry client captures browser performance and errors; server-side Sentry initialization for edge contexts.
- Backend: Structured logging with JSON formatter; rate limiting exceptions surfaced via custom handler.
- CI/CD: Automated Lighthouse audits, security scans, and hydration guard checks to maintain quality and performance.

```mermaid
graph LR
FE["Astro Frontend"] -- "Sentry Events" --> MON["Monitoring"]
BE["FastAPI Backend"] -- "Structured Logs" --> MON
MON --> OBS["Dashboards / Alerts"]
```

**Diagram sources**
- [src/sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [src/sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L15-L43)

**Section sources**
- [src/sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [src/sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L15-L43)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)

## Dependency Analysis
- Frontend dependencies include Astro, React, Radix UI, Tailwind, GSAP, Framer Motion, Sentry, and Cloudflare adapter. These enable interactive islands, animations, and edge deployment.
- Backend dependencies include FastAPI, Uvicorn, Motor, Pydantic, bcrypt, JWT, pandas/numpy, requests, pytest, black/isort/flake8, and SlowAPI. These support API development, rate limiting, data processing, and testing.

```mermaid
graph TB
subgraph "Frontend Dependencies"
F1["@astrojs/cloudflare"]
F2["@astrojs/react"]
F3["@sentry/astro"]
F4["react, react-dom"]
F5["tailwindcss"]
end
subgraph "Backend Dependencies"
B1["fastapi"]
B2["uvicorn"]
B3["motor"]
B4["slowapi"]
B5["pyjwt, bcrypt"]
end
F1 --> B1
F2 --> F4
F3 --> B1
B3 --> B1
B4 --> B1
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L11-L71)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L71)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)

## Performance Considerations
- Edge-first delivery: Cloudflare Pages serves static and SSR content globally with low latency.
- Selective hydration: Astro Islands hydrate only interactive regions, reducing JavaScript payload.
- Asset caching: Long cache TTLs for immutable assets; route exclusions ensure admin and favicon bypass edge cache appropriately.
- Rate limiting: Prevents abuse and protects backend resources; Redis-backed storage supports horizontal scaling.
- Logging and monitoring: Structured logs and Sentry tracing help identify bottlenecks and regressions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Health checks: Use the /health endpoint to verify API and database connectivity; monitor rate-limiting responses.
- Environment configuration: Ensure required environment variables are present for MongoDB, CORS, and optional Redis.
- Sentry configuration: Verify DSN values and sampling rates for client and server-side monitoring.
- CSP violations: Review Cloudflare headers and adjust CSP directives if external assets or analytics are blocked.
- CI failures: Investigate Lighthouse, security, and hydration guard logs to resolve performance or hydration regressions.

**Section sources**
- [server.py](file://backend/server.py#L104-L122)
- [config.py](file://backend/config.py#L12-L26)
- [src/sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [src/sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [public/_headers](file://frontend-astro/public/_headers#L1-L21)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)

## Conclusion
The portfolio project employs a modern, performance-focused architecture that leverages Astro Islands and Cloudflare Pages for edge-native delivery, paired with a lean FastAPI backend secured by rate limiting, CORS, and security headers. Observability is embedded via Sentry, while CI/CD ensures ongoing quality and performance. This design balances developer productivity with strong security and scalability characteristics suitable for production-grade applications.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Deployment Topology
- Frontend: Deployed to Cloudflare Pages with SSR and edge routing; static assets cached with immutable headers; redirects serve SPA fallback.
- Backend: Hosted behind Cloudflare as a serverless API; MongoDB connection managed via Motor with connection pooling; rate limiting enforced centrally.

```mermaid
graph TB
subgraph "Edge"
P["Cloudflare Pages"]
R["Routes (_routes.json)"]
H["Headers (_headers)"]
Red["Redirects (_redirects)"]
end
subgraph "Origin"
S["FastAPI Service"]
DB["MongoDB"]
end
P --> R
P --> H
P --> Red
P --> S
S --> DB
```

**Diagram sources**
- [dist/_routes.json](file://frontend-astro/dist/_routes.json#L1-L18)
- [dist/_headers](file://frontend-astro/dist/_headers#L1-L21)
- [dist/_redirects](file://frontend-astro/dist/_redirects#L1-L5)
- [server.py](file://backend/server.py#L1-L122)

### Technology Stack and Compatibility Notes
- Frontend: Astro 5.x, React 19.x, TypeScript, Tailwind CSS v4, Sentry Astro SDK, Cloudflare adapter.
- Backend: FastAPI, Uvicorn, Motor (MongoDB), Pydantic, bcrypt, PyJWT, SlowAPI, pandas/numpy, requests, pytest.
- CI/CD: GitHub Actions workflows for Lighthouse, security, tests, and hydration guard.

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L71)
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [.github/workflows/lighthouse-ci.yml](file://.github/workflows/lighthouse-ci.yml)
- [.github/workflows/security.yml](file://.github/workflows/security.yml)
- [.github/workflows/test.yml](file://.github/workflows/test.yml)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)