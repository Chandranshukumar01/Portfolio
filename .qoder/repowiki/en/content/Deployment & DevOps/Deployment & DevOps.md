# Deployment & DevOps

<cite>
**Referenced Files in This Document**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md)
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [_headers](file://frontend-astro/public/_headers)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [.env](file://backend/.env)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs)
- [tsconfig.json](file://frontend-astro/tsconfig.json)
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
This document provides a comprehensive guide to deploying and operating the portfolio application in production. It focuses on Cloudflare Pages integration, edge computing benefits, CDN configuration strategies, CI/CD pipeline guidance, build and asset optimization, environment management, monitoring, infrastructure requirements, scaling, disaster recovery, and operational best practices. The frontend is built with Astro and optimized for Cloudflare Workers & Pages, while the backend is a FastAPI service designed for production-grade resilience and observability.

## Project Structure
The deployment and DevOps surface spans two primary areas:
- Frontend (Astro): Cloudflare Pages-ready with SSR output, Sentry integration, and static headers for security and caching.
- Backend (FastAPI): Production-ready with structured logging, rate limiting, security headers, and health checks.

```mermaid
graph TB
subgraph "Frontend (Astro)"
A_pkg["package.json<br/>scripts and deps"]
A_cfg["astro.config.mjs<br/>adapter and integrations"]
A_hdr["_headers<br/>security and caching"]
A_sentry_c["sentry.client.config.js"]
A_sentry_s["sentry.server.config.js"]
end
subgraph "Backend (FastAPI)"
B_srv["server.py<br/>app, middleware, health"]
B_cfg["config.py<br/>env and DB"]
B_env[".env<br/>runtime vars"]
end
A_pkg --> A_cfg
A_cfg --> A_hdr
A_cfg --> A_sentry_c
A_cfg --> A_sentry_s
B_srv --> B_cfg
B_cfg --> B_env
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [_headers](file://frontend-astro/public/_headers#L1-L21)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [.env](file://backend/.env#L1-L3)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [_headers](file://frontend-astro/public/_headers#L1-L21)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://backend/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [.env](file://backend/.env#L1-L3)

## Core Components
- Cloudflare Pages deployment: The frontend is configured for SSR output and Cloudflare Workers via the Astro Cloudflare adapter. Build commands and output directories are aligned with Pages expectations.
- Security and caching headers: Static headers enforce CSP, HSTS, frame options, referrer policy, COOP, and long-lived immutable caches for static assets.
- Monitoring and observability: Sentry client and server configurations capture performance and errors; the backend emits structured logs and exposes a health endpoint.
- Backend resilience: Rate limiting, CORS, security headers, and database lifecycle management support production reliability.

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [_headers](file://frontend-astro/public/_headers#L1-L21)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)

## Architecture Overview
The production architecture leverages Cloudflare’s edge network for the frontend and a dedicated backend service for APIs and data operations. The frontend is built with SSR output and deployed via Cloudflare Pages. The backend runs behind Cloudflare’s edge and is exposed through Pages’ routing and proxy capabilities.

```mermaid
graph TB
Client["Browser / Users"]
CF_Pages["Cloudflare Pages<br/>SSR + Edge Routing"]
Astro_App["Astro App (SSR)<br/>Cloudflare Adapter"]
Sentry["Sentry (Client + Server)"]
Backend["FastAPI Backend"]
DB["MongoDB"]
Redis["Redis (Rate Limiting)"]
Client --> CF_Pages
CF_Pages --> Astro_App
Astro_App --> Sentry
Astro_App --> CF_Pages
CF_Pages --> Backend
Backend --> DB
Backend --> Redis
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L25)
- [server.py](file://backend/server.py#L68-L102)
- [config.py](file://backend/config.py#L28-L57)

## Detailed Component Analysis

### Cloudflare Pages Integration and Edge Computing
- SSR output and adapter: The Astro configuration targets server output and uses the Cloudflare adapter, enabling SSR and edge-compatible rendering.
- Build and preview scripts: Standard Astro scripts are used for local development and production builds.
- Environment variables: Critical variables for EmailJS and Cloudflare Turnstile must be configured in Cloudflare Pages settings.
- Optional R2 storage: Large assets can be offloaded to R2 and served via public URLs.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant CF as "Cloudflare Pages"
participant Astro as "Astro SSR"
participant Env as "Env Vars"
Dev->>CF : Push repo and trigger build
CF->>Astro : Run build command
Astro->>Env : Read runtime variables
Astro-->>CF : Emit dist artifacts
CF-->>Dev : Deploy preview URL
```

**Diagram sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L16-L26)
- [package.json](file://frontend-astro/package.json#L5-L10)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L14)

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [package.json](file://frontend-astro/package.json#L5-L10)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L14)

### CDN Configuration Strategies and Security Headers
- Static headers: The _headers file defines CSP, HSTS, XFO, XCTO, referrer policy, COOP, and permissions policy.
- Immutable caching: Long-lived cache-control headers for static assets reduce origin requests and improve performance.
- Asset categorization: Separate rules for static, JS, CSS, and image assets ensure optimal caching and security.

```mermaid
flowchart TD
Start(["Incoming Request"]) --> Match["Match Path Pattern"]
Match --> Static["Static Assets<br/>Cache-Control: immutable"]
Match --> Root["Root Paths<br/>Security Headers"]
Static --> Serve["Serve from Edge Cache"]
Root --> Serve
Serve --> End(["Response Sent"])
```

**Diagram sources**
- [_headers](file://frontend-astro/public/_headers#L1-L21)

**Section sources**
- [_headers](file://frontend-astro/public/_headers#L1-L21)

### Monitoring and Observability
- Sentry client-side: Browser tracing and replay integrations capture user sessions and errors.
- Sentry server-side: Server-side configuration captures backend transactions.
- Backend logging: Structured JSON logging supports centralized log aggregation and analysis.
- Health endpoint: Exposes database connectivity and service status.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Astro as "Astro App"
participant Sentry as "Sentry"
participant Backend as "FastAPI"
Browser->>Astro : Load page
Astro->>Sentry : Initialize client SDK
Astro->>Backend : API request
Backend-->>Sentry : Capture traces/errors
Backend-->>Astro : Response
Astro-->>Browser : Rendered page
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L104-L122)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L15-L43)
- [server.py](file://backend/server.py#L104-L122)

### Backend Resilience and Operational Controls
- Rate limiting: Configurable via Redis for multi-worker deployments; falls back to in-memory storage otherwise.
- CORS and security headers: Middleware enforces secure defaults.
- Database lifecycle: Connection pooling and graceful startup/shutdown.
- Health checks: Database ping and status reporting.

```mermaid
flowchart TD
A["Startup"] --> B["Connect to MongoDB"]
B --> C{"Connected?"}
C --> |Yes| D["Ready"]
C --> |No| E["Error and exit"]
D --> F["Shutdown"]
F --> G["Close DB"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L67)
- [config.py](file://backend/config.py#L32-L54)

**Section sources**
- [server.py](file://backend/server.py#L45-L102)
- [config.py](file://backend/config.py#L28-L57)

### Build Process Optimization and Asset Optimization
- SSR and adapter: Server output with Cloudflare adapter enables efficient edge rendering.
- Tailwind integration: Vite-based Tailwind configuration ensures efficient CSS generation.
- Rollup visualizer: Build statistics emitted for analysis and optimization.
- TypeScript configuration: Strict compiler options and path aliases for maintainability.

```mermaid
flowchart TD
Dev["Developer"] --> NPM["npm run build"]
NPM --> AstroCfg["Astro SSR Build"]
AstroCfg --> Dist["dist artifacts"]
Dist --> CF["Cloudflare Pages Deploy"]
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L5-L10)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L14)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)

**Section sources**
- [package.json](file://frontend-astro/package.json#L5-L10)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [tailwind.config.mjs](file://frontend-astro/tailwind.config.mjs#L1-L10)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)

### Environment Management
- Frontend variables: EmailJS credentials and Turnstile secret must be set in Cloudflare Pages settings.
- Backend variables: MongoDB URL, database name, and CORS origins are loaded from environment; Redis URL is optional for distributed rate limiting.
- Local development: Example .env file demonstrates typical local values.

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L27-L39)
- [config.py](file://backend/config.py#L12-L27)
- [.env](file://backend/.env#L1-L3)

### CI/CD Pipeline Guidance
While the repository snapshot does not include GitHub Actions workflow files, the following guidance aligns with the existing build and configuration:
- Trigger on push to main branch.
- Install dependencies and run tests/linting/security checks.
- Build the Astro project and upload artifacts.
- Deploy to Cloudflare Pages using configured environment variables.
- Optional: Run Lighthouse CI and hydration guard checks post-deploy.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The frontend and backend components exhibit low coupling and clear separation of concerns:
- Frontend depends on Astro, Cloudflare adapter, Sentry, and UI libraries.
- Backend depends on FastAPI, SlowAPI for rate limiting, Motor for MongoDB, and environment configuration.

```mermaid
graph LR
Astro["@astrojs/cloudflare"] --> CF["Cloudflare Workers"]
Sentry["@sentry/astro"] --> Mon["Monitoring"]
FastAPI["fastapi"] --> API["API Layer"]
SlowAPI["slowapi"] --> RL["Rate Limiting"]
Motor["motor"] --> DB["MongoDB"]
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L11-L72)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L7-L25)
- [server.py](file://backend/server.py#L1-L12)
- [config.py](file://backend/config.py#L1-L4)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L72)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L7-L25)
- [server.py](file://backend/server.py#L1-L12)
- [config.py](file://backend/config.py#L1-L4)

## Performance Considerations
- Edge rendering: SSR output reduces initial load time and improves SEO.
- Static headers: CSP and immutable caching minimize origin requests and improve latency.
- Asset optimization: Tailwind and build-time bundling reduce payload sizes.
- Logging and monitoring: Structured logs and Sentry enable proactive performance tuning.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing environment variables: Ensure EmailJS and Turnstile secrets are configured in Cloudflare Pages settings; verify backend .env values for local runs.
- Database connectivity: Confirm MongoDB URL and credentials; check connection pooling and timeouts.
- Rate limiting: Use Redis URL for production to avoid in-memory limitations.
- Health endpoint failures: Investigate database pings and connection errors; review logs for exceptions.
- Sentry not capturing data: Verify DSN values and sampling rates in client/server configs.

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L27-L39)
- [config.py](file://backend/config.py#L12-L27)
- [server.py](file://backend/server.py#L45-L54)
- [server.py](file://backend/server.py#L104-L122)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Conclusion
The portfolio application is production-ready with a robust Cloudflare Pages deployment, strong security posture via static headers, and resilient backend services. By following the outlined environment management, monitoring, and operational practices, teams can maintain high availability, performance, and security across environments.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Deployment Checklist
- Configure Cloudflare Pages with the correct framework preset, build command, and output directory.
- Set environment variables for EmailJS and Turnstile in Cloudflare Pages settings.
- Verify static headers and caching policies for optimal performance.
- Confirm backend environment variables and database connectivity.
- Validate health endpoint and monitoring integrations.

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L16-L39)
- [_headers](file://frontend-astro/public/_headers#L1-L21)
- [server.py](file://backend/server.py#L104-L122)