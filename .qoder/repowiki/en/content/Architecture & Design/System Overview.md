# System Overview

<cite>
**Referenced Files in This Document**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [package.json](file://frontend-astro/package.json)
- [index.astro](file://frontend-astro/src/pages/index.astro)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx)
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [status.py](file://backend/routes/status.py)
- [ARCHITECTURE.md](file://docs/ARCHITECTURE.md)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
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
This portfolio project is architected as a performance-first edge application leveraging Islands Architecture. The frontend is powered by Astro 5.x with Cloudflare Pages hosting, while the backend is a FastAPI service. The system emphasizes zero-hydration defaults for static content, with interactive islands hydrated only when necessary. This approach minimizes JavaScript payload, improves Core Web Vitals, and ensures responsive experiences across diverse devices and network conditions.

## Project Structure
The repository is organized into two primary areas:
- Frontend Astro application under frontend-astro, configured for server-first rendering and Cloudflare Pages integration.
- Backend FastAPI service under backend, providing API endpoints and database connectivity.

```mermaid
graph TB
subgraph "Frontend Astro"
A["astro.config.mjs<br/>Adapter: Cloudflare, Integrations: React, Sentry"]
B["package.json<br/>Dependencies: Astro, React 19, Radix UI, GSAP, Tailwind"]
C["src/pages/index.astro<br/>Zero-hydration default with selective client directives"]
D["src/layouts/Layout.astro<br/>Client-side router, smooth scroll, theme guard"]
E["src/hooks/usePerformanceGate.js<br/>Runtime capability gating"]
F["src/utils/taskScheduler.js<br/>INP-friendly task scheduling"]
G["src/components/SuspenseFallback.jsx<br/>Accessible loading states"]
end
subgraph "Backend FastAPI"
H["server.py<br/>Lifespan, CORS, Security Headers, Health Check"]
I["config.py<br/>MongoDB, Redis, Environment Validation"]
J["routes/status.py<br/>Rate-limited endpoints"]
end
subgraph "Docs & CI"
K["docs/ARCHITECTURE.md<br/>High-level design and decisions"]
L["frontend-astro/DEPLOYMENT.md<br/>Cloudflare Pages deployment guide"]
M[".github/workflows/hydration-guard.yml<br/>Hydration guard workflow"]
end
A --> C
A --> D
B --> C
B --> D
C --> E
C --> F
D --> F
H --> I
H --> J
K --> A
K --> H
L --> A
M --> C
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [index.astro](file://frontend-astro/src/pages/index.astro#L86-L93)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L109)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L140)
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx#L1-L64)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)
- [ARCHITECTURE.md](file://docs/ARCHITECTURE.md#L1-L30)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)
- [ARCHITECTURE.md](file://docs/ARCHITECTURE.md#L1-L30)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)

## Core Components
- Astro frontend with Cloudflare Pages adapter, React integration, and Sentry instrumentation.
- Zero-hydration default strategy enforced by selective client directives; interactive islands hydrate only when visible or needed.
- Performance primitives: runtime capability gating, deferred task scheduling, and accessible loading fallbacks.
- FastAPI backend with structured logging, rate limiting, CORS, and security headers; MongoDB connectivity and Redis-backed rate limiting.

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [index.astro](file://frontend-astro/src/pages/index.astro#L86-L93)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L140)
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx#L1-L64)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)

## Architecture Overview
The system follows a performance-first edge architecture:
- Host: Cloudflare Pages (Edge) for global distribution and low-latency delivery.
- Frontend: Astro 5.x server-first rendering with React 19 islands. Interactive components are hydrated only when visible or when capability thresholds are met.
- Backend: FastAPI microservice with rate limiting, CORS, and security headers; MongoDB for persistence and optional Redis for distributed rate limiting.
- Delivery: Static-first with deferred hydration and runtime capability checks to optimize for device capabilities and network conditions.

```mermaid
graph TB
subgraph "Edge Runtime (Cloudflare Pages)"
FP["Frontend Build Output<br/>dist/_worker.js, _headers, _redirects"]
HP["HTML/CSS/Static Assets"]
end
subgraph "Astro Islands"
HI["React 19 Islands<br/>client:load, client:visible"]
PG["usePerformanceGate<br/>capability gating"]
TS["taskScheduler<br/>INP-friendly scheduling"]
end
subgraph "FastAPI Backend"
API["API Routes<br/>/api/status, /health"]
SEC["Security Headers<br/>X-Content-Type-Options, X-Frame-Options"]
RL["Rate Limiting<br/>Redis or in-memory"]
DB["MongoDB<br/>Motor AsyncIO"]
end
FP --> HP
HP --> HI
HI --> PG
HI --> TS
HI --> API
API --> SEC
API --> RL
API --> DB
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [index.astro](file://frontend-astro/src/pages/index.astro#L86-L93)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L140)
- [server.py](file://backend/server.py#L92-L102)
- [config.py](file://backend/config.py#L28-L57)

## Detailed Component Analysis

### Astro Frontend: Islands Architecture and Hydration Strategy
- Zero-hydration default: Static content ships with 0kb of JavaScript. Interactivity is opt-in via client directives.
- Selective hydration: Components like hero animations and visibility-triggered elements hydrate only when needed.
- Client-side router and smooth scroll integration for seamless navigation without full page reloads.
- Capability-aware hydration: Runtime evaluation determines whether to enable heavy animations or defer them based on CPU, memory, and network conditions.

```mermaid
sequenceDiagram
participant U as "User"
participant P as "index.astro"
participant L as "Layout.astro"
participant PG as "usePerformanceGate"
participant TS as "taskScheduler"
U->>P : Load home page
P->>L : Render layout with client : load directives
P->>PG : Evaluate capability thresholds
PG-->>P : meetsThreshold (true/false)
alt meetsThreshold = true
P->>TS : Schedule heavy tasks with idle priority
TS-->>P : Progress updates and responsiveness maintained
else meetsThreshold = false
P-->>U : Defer heavy animations, keep UI responsive
end
L-->>U : Client router active, smooth scroll initialized
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L86-L93)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L42-L106)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L24-L74)

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L86-L93)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L42-L106)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L140)

### Backend: FastAPI Microservice
- Lifespan management for database initialization and teardown.
- Structured logging with JSON formatting for production observability.
- Rate limiting with Redis-backed storage for multi-worker deployments; graceful fallback to in-memory storage.
- CORS and strict security headers for defense-in-depth.
- Health check endpoint with database connectivity verification.

```mermaid
flowchart TD
Start(["Startup"]) --> Config["Load environment and validate required variables"]
Config --> DBConnect["Initialize MongoDB connection pool"]
DBConnect --> Ready["Service Ready"]
Ready --> Request["Incoming Request"]
Request --> RateLimit{"Rate limit exceeded?"}
RateLimit --> |Yes| Deny["Return 429"]
RateLimit --> |No| Process["Process route handler"]
Process --> Response["Return JSON response"]
Response --> Ready
DBConnect --> Error["Log error and exit"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L81)
- [config.py](file://backend/config.py#L28-L57)
- [status.py](file://backend/routes/status.py#L17-L28)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)

### Deployment and CI/CD
- Cloudflare Pages deployment with Astro build configuration and environment variables for third-party integrations.
- Hydration guard workflow using Playwright to enforce zero-hydration defaults and detect regressions across browsers.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant GH as "GitHub Actions"
participant CF as "Cloudflare Pages"
participant QA as "Hydration Guard"
Dev->>GH : Push code
GH->>CF : Build and deploy site
GH->>QA : Run hydration guard checks
QA-->>GH : Report pass/fail
CF-->>Dev : Deployed URL available
```

**Diagram sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

## Dependency Analysis
- Frontend dependencies include Astro, React 19, Radix UI, GSAP, Tailwind, and Sentry. The build integrates Cloudflare and React adapters.
- Backend depends on FastAPI, SlowAPI for rate limiting, Motor for MongoDB, and Starlette for middleware.
- The frontend and backend communicate via REST endpoints under /api, with rate limits and security headers applied.

```mermaid
graph LR
subgraph "Frontend Dependencies"
A1["@astrojs/cloudflare"]
A2["@astrojs/react"]
A3["react, react-dom"]
A4["tailwindcss"]
A5["@sentry/astro, @sentry/react"]
end
subgraph "Backend Dependencies"
B1["fastapi"]
B2["slowapi"]
B3["motor"]
B4["starlette"]
end
A1 --> B1
A2 --> A3
A4 --> A1
A5 --> A1
B2 --> B1
B3 --> B1
B4 --> B1
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L11-L71)
- [server.py](file://backend/server.py#L1-L122)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [server.py](file://backend/server.py#L1-L122)

## Performance Considerations
- Zero-hydration default reduces initial JavaScript payload, improving First Contentful Paint and Time to Interactive.
- Capability gating defers heavy animations on low-end devices or constrained networks, maintaining responsiveness.
- Deferred task scheduling and chunked processing improve Interaction to Next Paint (INP) by yielding to the browser between work.
- Static-first rendering with Cloudflare Pages ensures global caching and minimal latency.
- Accessible loading states and Suspense fallbacks provide clear feedback during hydration and data fetching.

**Section sources**
- [ARCHITECTURE.md](file://docs/ARCHITECTURE.md#L10-L25)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L84-L102)
- [SuspenseFallback.jsx](file://frontend-astro/src/components/SuspenseFallback.jsx#L15-L36)

## Troubleshooting Guide
- Hydration regressions: Use the hydration guard workflow to detect unintended hydration and ensure zero-hydration defaults.
- Backend health: Verify the health endpoint and database connectivity; check logs for rate limiting or connection errors.
- Frontend interactivity: Confirm client directives are correctly placed and that capability gating aligns with intended UX.
- Deployment issues: Validate Cloudflare Pages build settings, environment variables, and third-party keys.

**Section sources**
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)
- [server.py](file://backend/server.py#L104-L122)
- [config.py](file://backend/config.py#L32-L54)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L27-L55)

## Conclusion
This portfolio demonstrates a performance-first edge application combining Astro’s Islands Architecture with a FastAPI backend and Cloudflare Pages hosting. By shipping zero JavaScript for static content and hydrating interactive islands only when appropriate, the system achieves superior Core Web Vitals, responsiveness, and scalability. The backend enforces security and reliability with structured logging, rate limiting, and robust middleware, while the frontend leverages runtime capability checks and deferred task scheduling to deliver an inclusive, high-performance experience.