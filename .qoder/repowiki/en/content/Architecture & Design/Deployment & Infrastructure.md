# Deployment & Infrastructure

<cite>
**Referenced Files in This Document**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md)
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts)
- [_headers (public)](file://frontend-astro/public/_headers)
- [_headers (dist)](file://frontend-astro/dist/_headers)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)
- [env.js](file://frontend-astro/src/config/env.js)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [status.py](file://backend/routes/status.py)
- [requirements.txt](file://backend/requirements.txt)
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
This document describes the deployment architecture and infrastructure design for a modern, edge-first portfolio application. The frontend is built with Astro using a server-first approach and Cloudflare Pages for edge delivery. The backend is a Python FastAPI service hosted separately and integrated with the frontend via API endpoints. The design emphasizes distributed computing, robust security, and observability, with edge functions handling contact form submissions and CAPTCHA verification, while the frontend manages interactive islands and user experiences.

## Project Structure
The repository is organized into two primary areas:
- Frontend (Astro): Static site generation with server-side rendering and edge runtime integration for APIs and security.
- Backend (FastAPI): A modular API service with rate limiting, security headers, and MongoDB connectivity.

Key infrastructure touchpoints:
- Cloudflare Pages for static hosting and edge functions.
- Cloudflare Workers for serverless compute at the edge.
- Cloudflare R2 for optional asset storage.
- EmailJS for contact form email delivery.
- Sentry for client and server-side monitoring.
- GitHub Actions for CI quality gates.

```mermaid
graph TB
subgraph "Frontend (Astro)"
A["Astro App<br/>Server-first output"]
B["Edge API: /api/contact<br/>Cloudflare Runtime"]
C["Frontend Islands<br/>Interactive UI"]
end
subgraph "Backend (FastAPI)"
D["FastAPI App"]
E["MongoDB"]
F["Redis (Rate Limiting)"]
end
subgraph "Infrastructure"
G["Cloudflare Pages"]
H["Cloudflare Workers"]
I["Cloudflare R2"]
J["Cloudflare Turnstile"]
K["EmailJS"]
L["Sentry"]
end
A --> B
A --> C
B --> J
B --> K
C --> B
D --> E
D --> F
G --> A
H --> B
I -. optional .- A
L --> A
L --> D
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)
- [package.json](file://frontend-astro/package.json#L1-L60)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)

## Core Components
- Edge API: A Cloudflare Pages/Workers-based route (/api/contact) that validates Cloudflare Turnstile tokens and securely sends emails via EmailJS using server-side secrets.
- Frontend Islands: Interactive React components embedded in Astro pages, including the ContactForm island that coordinates client-side CAPTCHA verification and server-side submission.
- Backend API: A FastAPI service providing health checks, rate-limited endpoints, and MongoDB-backed persistence, with CORS and security headers.
- Observability: Sentry client and server configurations for performance monitoring and error tracking.
- CI Quality Gates: GitHub Actions workflow validating hydration and cross-browser compatibility.

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [server.py](file://backend/server.py#L1-L122)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

## Architecture Overview
The system follows a server-first, edge-centric architecture:
- Static assets and HTML are served from Cloudflare Pages.
- Edge functions handle dynamic requests (e.g., contact form) with minimal latency.
- The frontend interacts with the edge API for sensitive operations (CAPTCHA verification and email sending).
- The backend FastAPI service provides additional endpoints and data persistence, reachable via CORS from the frontend origin.

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "Frontend Island<br/>ContactForm.jsx"
participant EP as "Edge API<br/>/api/contact"
participant CF as "Cloudflare Turnstile"
participant ES as "EmailJS"
U->>UI : Fill form and complete Turnstile
UI->>EP : POST /api/contact {token, name, email, subject, message}
EP->>CF : Verify token
CF-->>EP : Outcome
EP->>ES : Send email (REST API with private key)
ES-->>EP : Delivery result
EP-->>UI : JSON {success or error}
UI-->>U : Show success/error toast
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L30-L67)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L86)

## Detailed Component Analysis

### Edge API: /api/contact
Responsibilities:
- Accepts JSON payload with Turnstile token and contact details.
- Verifies the token against Cloudflare’s Turnstile endpoint using a secret stored in Cloudflare runtime secrets.
- Optionally sends email via EmailJS REST API using server-side private credentials.
- Returns structured JSON responses indicating success or failure.

Security and reliability:
- Uses Cloudflare runtime environment for secret management.
- Validates presence of required secrets before proceeding.
- Applies explicit error handling and returns appropriate HTTP statuses.

```mermaid
flowchart TD
Start(["POST /api/contact"]) --> Read["Read JSON payload"]
Read --> HasSecret{"Secret available?"}
HasSecret --> |No| Err500["Return 500 Server Misconfiguration"]
HasSecret --> |Yes| Verify["POST to Turnstile /siteverify"]
Verify --> Pass{"Outcome.success?"}
Pass --> |No| Err403["Return 403 Verification failed"]
Pass --> |Yes| SendEmail{"Private key present?"}
SendEmail --> |No| OkSkip["Return 200 Verified (Email skipped)"]
SendEmail --> |Yes| Email["POST to EmailJS REST API"]
Email --> EmailOK{"Email response ok?"}
EmailOK --> |No| Err502["Return 502 Email error"]
EmailOK --> |Yes| Ok["Return 200 Success"]
```

**Diagram sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L86)

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L27-L40)

### Frontend Island: ContactForm.jsx
Responsibilities:
- Collects user input and manages local state.
- Integrates Cloudflare Turnstile client-side verification.
- Submits data to the edge API for CAPTCHA verification and email dispatch.
- Provides user feedback via toast notifications.

Interaction with backend:
- Calls /api/contact with the Turnstile token and form data.
- Uses client-side EmailJS only after server-side verification succeeds (when applicable).

```mermaid
sequenceDiagram
participant F as "ContactForm.jsx"
participant S as "Edge API<br/>/api/contact"
participant E as "EmailJS"
F->>F : User fills form
F->>F : Turnstile.onVerify(token)
F->>S : fetch('/api/contact', {token,...})
S-->>F : {success or error}
alt Success
F->>E : Optional client-side sendForm(...)
E-->>F : Delivery result
else Failure
F-->>F : Show error toast
end
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L30-L67)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L86)

**Section sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)

### Backend API: FastAPI Service
Responsibilities:
- Provides health checks and paginated status endpoints.
- Implements rate limiting using SlowAPI with Redis-backed storage in production.
- Enforces CORS and security headers (X-Content-Type-Options, X-Frame-Options, Referrer-Policy).
- Manages MongoDB connections with connection pooling and lifecycle hooks.

```mermaid
flowchart TD
A["Startup<br/>lifespan()"] --> B["Connect to MongoDB"]
B --> C["Serve endpoints"]
C --> D{"Request"}
D --> E["Apply rate limits"]
E --> F["Handle /api/status*"]
F --> G["Return JSON"]
D --> H["Health check"]
H --> I["Ping MongoDB"]
I --> J{"Connected?"}
J --> |Yes| K["200 Healthy"]
J --> |No| L["503 Unhealthy"]
G --> M["Shutdown<br/>lifespan()"]
K --> M
L --> M
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L122)
- [status.py](file://backend/routes/status.py#L14-L64)
- [config.py](file://backend/config.py#L28-L57)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [status.py](file://backend/routes/status.py#L1-L64)
- [config.py](file://backend/config.py#L1-L57)

### Observability: Sentry Integration
- Client-side Sentry captures browser tracing and replays for user sessions.
- Server-side Sentry captures backend traces.
- Both configured via Astro integration with environment-driven DSN.

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L17-L24)

### CI Quality Gates: Hydration Guard
- Runs Playwright tests across multiple browsers to guard against hydration regressions.
- Uploads artifacts for reporting and auditing.

**Section sources**
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L1-L54)

## Dependency Analysis
Frontend-to-backend relationships:
- The frontend island calls the edge API endpoint for contact submissions.
- The edge API depends on Cloudflare Turnstile and EmailJS for security and messaging.
- The backend FastAPI service depends on MongoDB and optionally Redis for rate limiting.

```mermaid
graph LR
CF["ContactForm.jsx"] --> API["Edge API /api/contact"]
API --> TURN["Cloudflare Turnstile"]
API --> EJS["EmailJS"]
FE["Astro App"] --> API
BE["FastAPI"] --> DB["MongoDB"]
BE --> RL["Redis (optional)"]
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L42-L55)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L34-L75)
- [server.py](file://backend/server.py#L49-L54)
- [config.py](file://backend/config.py#L24-L26)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L51)
- [requirements.txt](file://backend/requirements.txt#L1-L19)

## Performance Considerations
Edge delivery and caching:
- Cloudflare Pages serves static assets with long-lived immutable cache headers for JS/CSS/images.
- Strict-Transport-Security and other security headers are applied globally.
- Edge functions minimize cold starts by keeping runtime dependencies minimal and avoiding unnecessary SSR for static content.

Frontend hydration and interactivity:
- Astro server-first output reduces initial bundle sizes and improves First Contentful Paint.
- Interactive islands encapsulate heavy components (e.g., 3D scenes) to avoid full-page reloads.

Backend performance:
- MongoDB connection pooling and lifecycle management reduce overhead.
- Rate limiting prevents abuse and stabilizes throughput under load.

Scalability:
- Cloudflare’s edge network distributes compute and storage globally.
- Backend can horizontally scale workers behind a reverse proxy or managed platform, with Redis centralizing rate-limit state.

**Section sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)
- [server.py](file://backend/server.py#L32-L43)
- [config.py](file://backend/config.py#L32-L48)

## Troubleshooting Guide
Common deployment issues and resolutions:
- Missing Cloudflare environment variables for EmailJS and Turnstile:
  - Ensure all required variables are set in Cloudflare Pages settings and update the frontend ContactForm site key for production.
- Edge API returns 500 due to missing secrets:
  - Confirm TURNSTILE_SECRET_KEY and EmailJS private key are configured in Cloudflare runtime secrets.
- EmailJS failures:
  - Verify serviceId, templateId, and public key are present; check EmailJS REST API response codes.
- CORS or security header mismatches:
  - Confirm frontend origin matches backend CORS configuration and that security headers are applied consistently.
- Hydration regressions:
  - Run the hydration guard workflow to detect cross-browser hydration issues.

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L27-L40)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L26-L32)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L115-L120)
- [server.py](file://backend/server.py#L82-L102)

## Conclusion
This deployment architecture leverages Cloudflare Pages and Workers for low-latency, secure edge delivery, while the frontend employs Astro’s server-first model and interactive islands. The backend FastAPI service provides robust, rate-limited endpoints backed by MongoDB and optional Redis. Together, these components deliver a scalable, observable, and highly performant portfolio application with strong security and global reach.

## Appendices

### Deployment Pipeline and Build Optimization
- Build command and output directory are configured for Astro on Cloudflare Pages.
- Rollup plugin visualizer generates build statistics for optimization insights.
- TypeScript configuration ensures strict type checking and React JSX support.

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L16-L26)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L31-L37)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)

### CDN Configuration and SSL/TLS
- Global security headers include CSP, HSTS, XFO, XCTO, Referrer-Policy, COOP, and Permissions-Policy.
- Long-term caching for static assets improves performance and reduces bandwidth.

**Section sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

### Relationship Between Frontend Hydration and Backend Endpoints
- The frontend hydrates islands without full-page reloads, enabling smooth navigation.
- Backend endpoints (/api/status*) are reachable via CORS and protected by rate limiting.

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [status.py](file://backend/routes/status.py#L14-L64)