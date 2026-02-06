# Data Integration

<cite>
**Referenced Files in This Document**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)
- [env.js](file://frontend-astro/src/config/env.js)
- [status.py](file://backend/routes/status.py)
- [models.py](file://backend/models.py)
- [config.py](file://backend/config.py)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [.env](file://backend/.env)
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
This document explains the portfolio’s data integration patterns and API strategies. It covers frontend-backend communication, the status check API, contact form integration with Cloudflare Turnstile and EmailJS, performance data exchange, hydration guards, and conditional data loading based on device capabilities. It also documents validation, transformations, security, and strategies for extending the system with new endpoints or external services.

## Project Structure
The data integration spans two primary areas:
- Frontend (Astro): Client-side forms, environment configuration, performance hooks, and SSR-safe utilities.
- Backend (FastAPI): Status check persistence, rate limiting, and database connectivity.

```mermaid
graph TB
subgraph "Frontend (Astro)"
CF["ContactForm.jsx"]
API["/api/contact (server route)"]
PM["usePerformanceMonitoring.js"]
PG["usePerformanceGate.js"]
AP["useAnimationPreference.js"]
RS["useIsReactSnap.js"]
SS["ssrSafe.js"]
ENV["env.js"]
end
subgraph "Backend (FastAPI)"
ST["status.py router"]
MD["models.py"]
CFG["config.py"]
DB[("MongoDB")]
end
CF --> API
API --> ENV
CF --> PM
CF --> PG
CF --> AP
CF --> RS
CF --> SS
API --> ST
ST --> MD
ST --> CFG
ST --> DB
```

**Diagram sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)

## Core Components
- Contact form submission pipeline with CAPTCHA verification and email delivery.
- Status check API with rate limiting and MongoDB persistence.
- Performance monitoring and gating hooks for conditional rendering and analytics.
- Environment configuration for client-side EmailJS and server-side secrets.
- SSR-safe utilities and hooks for device capability detection and animation preferences.

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

## Architecture Overview
The data integration architecture separates concerns:
- Frontend validates user input and renders feedback.
- A server route performs CAPTCHA verification and secure email dispatch.
- The backend exposes a status check API with rate limiting and persistence.
- Hooks conditionally render heavy features based on device capabilities and user preferences.
- Environment variables configure service credentials securely.

```mermaid
sequenceDiagram
participant U as "User"
participant CF as "ContactForm.jsx"
participant API as "/api/contact (server route)"
participant TS as "Cloudflare Turnstile"
participant EJ as "EmailJS REST API"
participant AN as "Analytics (optional)"
U->>CF : "Fill form and click Send"
CF->>API : "POST /api/contact {token, formData}"
API->>TS : "Verify token"
TS-->>API : "Verification result"
API->>EJ : "Send email (private key)"
EJ-->>API : "Delivery result"
API-->>CF : "Success/Failure"
CF->>AN : "Optional telemetry (sampling)"
CF-->>U : "Toast and UI feedback"
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L30-L67)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L86)

## Detailed Component Analysis

### Contact Form Integration
- Client-side form collects user input and renders feedback.
- Uses a CAPTCHA widget and requires a token before submission.
- Submits to a server route that verifies the token and sends the email via EmailJS using server-side credentials.

Key behaviors:
- Validation: Required fields enforced by the form; CAPTCHA token mandatory.
- Transformation: Payload constructed client-side; server adds metadata and forwards to EmailJS.
- Security: EmailJS private key remains server-side; client only uses public keys.

```mermaid
flowchart TD
Start(["User submits form"]) --> CheckToken["Check CAPTCHA token present"]
CheckToken --> |Missing| ToastError["Show error toast"]
CheckToken --> |Present| CallAPI["Call /api/contact"]
CallAPI --> VerifyTS["Verify token with Cloudflare"]
VerifyTS --> |Fail| Return403["Return 403 Forbidden"]
VerifyTS --> |Pass| SendEmail["Send via EmailJS REST API"]
SendEmail --> EmailOK{"Email sent?"}
EmailOK --> |Yes| Success["Return success"]
EmailOK --> |No| Return502["Return 502 Bad Gateway"]
Success --> End(["UI updates"])
Return403 --> End
Return502 --> End
ToastError --> End
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L30-L67)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L86)

**Section sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)

### Status Check API
- Exposes endpoints to create and list status checks.
- Applies rate limits per endpoint and caps pagination parameters.
- Validates and sanitizes input using Pydantic models.
- Persists entries to MongoDB.

```mermaid
sequenceDiagram
participant C as "Client"
participant R as "FastAPI Router (status.py)"
participant L as "Rate Limiter"
participant M as "Pydantic Model"
participant D as "MongoDB"
C->>R : "POST /status {client_name}"
R->>L : "Check rate limit (10/min)"
L-->>R : "Allowed/Denied"
R->>M : "Validate and sanitize input"
M-->>R : "Validated model"
R->>D : "Insert status check"
D-->>R : "Inserted ID"
R-->>C : "StatusCheck object"
C->>R : "GET /status?limit&skip"
R->>L : "Check rate limit (50/min)"
L-->>R : "Allowed/Denied"
R->>D : "Find with pagination"
D-->>R : "List of StatusChecks"
R-->>C : "Paginated list"
```

**Diagram sources**
- [status.py](file://backend/routes/status.py#L19-L63)
- [models.py](file://backend/models.py#L6-L24)

**Section sources**
- [status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)
- [.env](file://backend/.env#L1-L3)

### Hydration Guard and Conditional Data Loading
- Hydration guard determines whether to render resource-intensive features based on device capabilities and user preferences.
- Uses system metrics (CPU cores, memory, network type) and flags (reduced motion, Save Data mode).
- SSR-safe utilities prevent hydration mismatches and ensure consistent initial state.

```mermaid
flowchart TD
Init(["Initialize gate state"]) --> SSRCheck{"SSR or ReactSnap?"}
SSRCheck --> |Yes| DoneDefault["Set defaults and mark done"]
SSRCheck --> |No| LoadMetrics["Load system metrics"]
LoadMetrics --> Evaluate["Evaluate thresholds"]
Evaluate --> Meets{"Meets threshold?"}
Meets --> |Yes| RenderHeavy["Render heavy features"]
Meets --> |No| RenderLite["Render lite features"]
DoneDefault --> End(["Done"])
RenderHeavy --> End
RenderLite --> End
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

### Performance Monitoring and Telemetry
- Tracks Core Web Vitals (LCP, FCP, CLS, INP, TTFB) and logs warnings for poor ratings.
- Observes long tasks (>50ms) and optionally reports to analytics with sampling.
- Configurable console logging and production enablement flags.

```mermaid
flowchart TD
Start(["Hook initialized"]) --> LoadWebVitals["Dynamically import web-vitals"]
LoadWebVitals --> Subscribe["Subscribe to metrics"]
Subscribe --> Log["Log metrics to console"]
Log --> Sample{"Sampling threshold met?"}
Sample --> |Yes| Analytics["Send to analytics"]
Sample --> |No| Skip["Skip sending"]
Analytics --> End(["Telemetry complete"])
Skip --> End
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L147)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

## Dependency Analysis
- Frontend-to-backend dependencies:
  - Contact form → server route → EmailJS REST API.
  - Status page → FastAPI router → Pydantic models → MongoDB.
- Internal frontend dependencies:
  - Contact form depends on environment configuration, CAPTCHA, and analytics.
  - Hydration guard integrates with animation preference and SSR utilities.
- Backend dependencies:
  - Router depends on rate limiter, models, and database configuration.

```mermaid
graph LR
CF["ContactForm.jsx"] --> API["/api/contact"]
API --> EJ["EmailJS REST API"]
CF --> PM["usePerformanceMonitoring.js"]
CF --> PG["usePerformanceGate.js"]
CF --> AP["useAnimationPreference.js"]
CF --> RS["useIsReactSnap.js"]
CF --> SS["ssrSafe.js"]
API --> ST["status.py"]
ST --> MD["models.py"]
ST --> CFG["config.py"]
ST --> DB[("MongoDB")]
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L87)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

## Performance Considerations
- Conditional rendering: Use the hydration guard to avoid rendering heavy features on constrained devices.
- Sampling telemetry: Limit analytics events to reduce overhead.
- Network-aware decisions: Respect Save Data mode and network type to adjust behavior.
- SSR safety: Prefer SSR-safe utilities to prevent hydration mismatches and improve reliability.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing environment variables:
  - Server-side secrets for EmailJS and Turnstile must be configured.
  - Client-side EmailJS public identifiers must be prefixed appropriately for the framework.
- CAPTCHA failures:
  - Ensure the token is present and valid before attempting email delivery.
- Email delivery errors:
  - Confirm EmailJS service/template/public keys and private key availability on the server.
- Rate limiting:
  - Backend enforces strict limits; tune client retry behavior and reduce frequency.
- Hydration mismatches:
  - Use SSR-safe utilities and hydration guard to ensure consistent initial state.

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L26-L48)
- [env.js](file://frontend-astro/src/config/env.js#L10-L23)
- [status.py](file://backend/routes/status.py#L25-L52)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

## Conclusion
The portfolio’s data integration combines robust frontend-backend communication with strong security and performance safeguards. The contact form pipeline ensures bot protection and secure email delivery, while the status check API provides validated, rate-limited persistence. Hydration guards and performance hooks enable adaptive rendering and telemetry, ensuring a responsive experience across devices.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### API Consumption Examples
- Contact form submission:
  - Endpoint: POST /api/contact
  - Request payload: token, name, email, subject, message
  - Response: success indicator and optional message
- Status checks:
  - Create: POST /status with client_name
  - Retrieve: GET /status with optional limit and skip

**Section sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L40-L46)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L86)
- [status.py](file://backend/routes/status.py#L19-L63)

### Data Validation and Transformations
- Frontend:
  - Form validation for required fields and CAPTCHA presence.
  - Environment-driven configuration for EmailJS.
- Backend:
  - Pydantic models enforce field constraints and sanitize input.
  - MongoDB insertion with automatic timestamping.

**Section sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L13-L28)
- [env.js](file://frontend-astro/src/config/env.js#L10-L23)
- [models.py](file://backend/models.py#L6-L24)
- [status.py](file://backend/routes/status.py#L19-L36)

### Security Considerations
- Secrets management:
  - Server-side private keys and secrets remain on the server.
  - Client-side public keys are exposed only to the browser.
- Rate limiting:
  - Enforced per endpoint to prevent abuse.
- Input sanitization:
  - Backend removes potentially malicious characters and trims whitespace.

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L22-L32)
- [status.py](file://backend/routes/status.py#L25-L52)
- [models.py](file://backend/models.py#L16-L23)

### Extending Data Integration
- Adding a new API endpoint:
  - Define a new route in the backend router, add Pydantic models, and integrate with the database.
  - Apply rate limiting and cap pagination parameters.
- Integrating a new external service:
  - Keep sensitive credentials server-side.
  - Use environment configuration to expose only necessary public keys to the client.
  - Implement error handling and fallbacks for service outages.
- Real-time updates:
  - Polling: Implement periodic fetches with exponential backoff.
  - WebSockets: Add a WebSocket route and handle connection lifecycle carefully.
  - Analytics: Continue using sampling to avoid telemetry overload.

[No sources needed since this section provides general guidance]