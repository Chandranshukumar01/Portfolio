# Monitoring & Observability

<cite>
**Referenced Files in This Document**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)
- [env.js](file://frontend-astro/src/config/env.js)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js)
- [config.py](file://backend/config.py)
- [package.json](file://frontend-astro/package.json)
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
This document describes the monitoring and observability implementation for the portfolio project, focusing on error tracking and performance monitoring across both client and server environments. It explains how Sentry is configured for client and server-side error tracking and performance monitoring, how Web Vitals and long task metrics are collected, and how user experience metrics are surfaced. It also outlines logging configuration, error reporting mechanisms, alerting strategies, and incident response procedures, with practical examples and troubleshooting workflows.

## Project Structure
The monitoring stack spans the frontend Astro application and the backend Python service:
- Frontend:
  - Sentry client-side initialization and Astro integration
  - Web Vitals and long task monitoring via a dedicated hook
  - Error boundaries for graceful error handling and reporting
  - Environment configuration and toast-based UX feedback
- Backend:
  - Logging configuration and database connectivity with structured logs

```mermaid
graph TB
subgraph "Frontend (Astro)"
A["astro.config.mjs<br/>Sentry integration"]
B["sentry.client.config.js<br/>Client-side Sentry init"]
C["usePerformanceMonitoring.js<br/>Web Vitals + long tasks"]
D["ReactErrorBoundary.jsx<br/>Error reporting"]
E["ErrorBoundary.jsx<br/>Astro page fallback"]
F["env.js<br/>Environment variables"]
G["use-toast.js<br/>UX feedback"]
end
subgraph "Backend (Python)"
H["config.py<br/>Logging + DB config"]
end
A --> B
A --> C
C --> G
D --> B
E --> G
F --> B
F --> D
H --> G
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L25)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L1-L149)
- [config.py](file://backend/config.py#L1-L57)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L25)
- [package.json](file://frontend-astro/package.json#L48-L49)

## Core Components
- Sentry client-side configuration:
  - Initializes Sentry with Browser Tracing and Session Replay integrations
  - Sets transaction capture and replay sampling rates
- Sentry Astro integration:
  - Enables client-side only instrumentation for Cloudflare Workers compatibility
- Web Vitals and long task monitoring:
  - Tracks Core Web Vitals (LCP, FCP, CLS, INP, TTFB) and long tasks (>50 ms)
  - Sends sampled metrics to analytics and logs console warnings for poor ratings
- Error boundaries:
  - ReactErrorBoundary captures component errors and lazily loads Sentry for reporting
  - ErrorDisplay provides a friendly fallback UI for Astro page-level errors
- Environment configuration:
  - Centralized environment variable access with required checks
- Toast-based UX feedback:
  - Lightweight toast notifications for user-visible alerts and feedback

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L15-L24)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L1-L149)

## Architecture Overview
The monitoring architecture integrates client-side telemetry and error reporting with server-side logging and database connectivity.

```mermaid
sequenceDiagram
participant User as "User"
participant UI as "React Components"
participant BE as "Backend API"
participant Sentry as "Sentry"
participant DB as "MongoDB"
User->>UI : Interact with app
UI->>UI : Collect Web Vitals + long tasks
UI->>Sentry : Capture transactions + replay onError
UI->>BE : HTTP requests
BE->>DB : Database operations
BE-->>UI : Responses
UI-->>User : Rendered UI
Note over UI,Sentry : Client-side error boundaries report exceptions
Note over BE,DB : Backend logs and DB connectivity verified
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L105-L124)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L14)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L36-L44)
- [config.py](file://backend/config.py#L32-L48)

## Detailed Component Analysis

### Sentry Client-Side Initialization
- Purpose: Initialize Sentry SDK with browser tracing and session replay
- Sampling:
  - Full transaction capture for performance monitoring
  - Controlled replay sampling for privacy and cost
- Environment:
  - Uses a public DSN from environment variables

```mermaid
flowchart TD
Start(["Init Sentry Client"]) --> LoadCfg["Load DSN from env"]
LoadCfg --> Integr["Enable Tracing + Replay"]
Integr --> Sample["Set tracesSampleRate and replay rates"]
Sample --> Ready(["Ready"])
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L14)
- [env.js](file://frontend-astro/src/config/env.js#L1-L8)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)

### Sentry Astro Integration (Server-side Disabled)
- Purpose: Integrate Sentry into the Astro build pipeline
- Configuration:
  - Enabled client-side only to avoid Node.js dependencies in Cloudflare Workers
- Impact: Ensures compatibility and avoids runtime errors in edge environments

```mermaid
flowchart TD
Build(["Astro Build"]) --> Integrate["Apply Sentry Integration"]
Integrate --> Enabled{"enabled.client/server"}
Enabled --> |client=true| Client["Instrument client code"]
Enabled --> |server=false| Skip["Skip server instrumentation"]
Client --> Output(["Build artifacts"])
Skip --> Output
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L15-L24)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L15-L24)

### Web Vitals and Long Task Monitoring Hook
- Purpose: Track Core Web Vitals and detect long tasks blocking the main thread
- Metrics:
  - LCP, FCP, CLS, INP, TTFB
  - Long tasks > 50 ms
- Sampling:
  - Web Vitals sent with configurable sample rate
  - Long task events sent with 10% sampling
- Console and analytics:
  - Console color-coded logs per rating
  - Optional analytics capture via PostHog-like integration

```mermaid
flowchart TD
Start(["usePerformanceMonitoring"]) --> LoadWebVitals["Lazy-load web-vitals"]
LoadWebVitals --> Observe["Subscribe to metrics"]
Observe --> Log["Log to console + optional analytics"]
Log --> Rating{"Poor rating?"}
Rating --> |Yes| Warn["Console warning"]
Rating --> |No| Continue["Continue monitoring"]
Start --> LongTaskObs["Setup longtask observer"]
LongTaskObs --> Detect["Detect long tasks (>50ms)"]
Detect --> SampleLT{"Sample event?"}
SampleLT --> |Yes| LTAnalytics["Send to analytics"]
SampleLT --> |No| SkipLT["Skip"]
LTAnalytics --> End(["Cleanup on unmount"])
SkipLT --> End
Warn --> End
Continue --> End
```

**Diagram sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L105-L124)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)

### Performance Gate for Capability-Based Rendering
- Purpose: Evaluate device capability and user preferences to gate advanced features
- Metrics evaluated:
  - CPU cores, memory, network effective type, WebGL availability
  - Reduced motion preference and Save-Data hints
- Behavior:
  - Returns a boolean indicating whether to enable animations/features
  - Supports forced capability overrides via URL parameter for testing

```mermaid
flowchart TD
Start(["usePerformanceGate"]) --> SSRCheck{"SSR or ReactSnap?"}
SSRCheck --> |Yes| Immediate["Return defaults"]
SSRCheck --> |No| Compute["Compute system metrics"]
Compute --> Force{"Force capability?"}
Force --> |low| Disable["Disable features"]
Force --> |high| Enable["Enable features"]
Force --> |none| Thresholds["Evaluate thresholds"]
Thresholds --> Pass{"Meets thresholds?"}
Pass --> |Yes| Enable
Pass --> |No| Disable
Enable --> Result["Return state"]
Disable --> Result
Immediate --> Result
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)

**Section sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

### Error Boundaries and Reporting
- ReactErrorBoundary:
  - Catches component errors and logs to console
  - Lazily loads Sentry in production to minimize bundle impact
  - Captures exception with extras and sends to Sentry
- ErrorDisplay:
  - Provides a friendly fallback UI for Astro page-level errors
  - Offers quick actions to reload or navigate home

```mermaid
sequenceDiagram
participant Comp as "React Component"
participant EB as "ReactErrorBoundary"
participant S as "Sentry"
Comp->>EB : Render children
EB->>EB : Catch error
EB->>EB : Log to console
alt Production + DSN present
EB->>S : Lazy load @sentry/react
EB->>S : Capture exception with extras
else Dev or no DSN
EB->>EB : No Sentry report
end
EB-->>Comp : Render fallback UI
```

**Diagram sources**
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L27-L44)

**Section sources**
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)

### Logging and Environment Configuration
- Environment variables:
  - Centralized getter with required flag support
  - Public variables prefixed for client visibility
- Backend logging:
  - Structured logging for database connectivity and operational events
  - Connection pooling and server selection timeouts for reliability

```mermaid
flowchart TD
Start(["Load Env"]) --> GetVar["getEnv(key, required)"]
GetVar --> Check{"Required missing?"}
Check --> |Yes| Warn["Console warning"]
Check --> |No| ReturnVal["Return value"]
Warn --> ReturnVal
ReturnVal --> Export["Expose env config"]
Start2(["Backend Init"]) --> Logger["Initialize logger"]
Logger --> DBConn["Connect to MongoDB"]
DBConn --> Ping["Ping admin command"]
Ping --> Status{"Success?"}
Status --> |Yes| Info["Log success"]
Status --> |No| Error["Log error and raise"]
```

**Diagram sources**
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [config.py](file://backend/config.py#L10-L48)

**Section sources**
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [config.py](file://backend/config.py#L1-L57)

### UX Feedback Collection
- Toast notifications:
  - Lightweight, single-toast limit with auto-dismiss
  - Support for updating and dismissing toasts
  - Used to surface user-visible alerts and feedback

**Section sources**
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L1-L149)

## Dependency Analysis
- Frontend dependencies relevant to monitoring:
  - Sentry Astro and React SDKs for error tracking and performance
  - web-vitals for Core Web Vitals metrics
  - Analytics libraries for sampling-based metric capture
- Backend dependencies:
  - Motor for MongoDB connectivity with robust connection settings

```mermaid
graph LR
Pkg["package.json"] --> SentryAstro["@sentry/astro"]
Pkg --> SentryReact["@sentry/react"]
Pkg --> WebVitals["web-vitals"]
Pkg --> PostHog["posthog (via analytics capture)"]
Backend["config.py"] --> Motor["motor.motor_asyncio"]
Backend --> Logging["logging"]
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L48-L49)
- [package.json](file://frontend-astro/package.json#L10-L71)
- [config.py](file://backend/config.py#L1-L5)

**Section sources**
- [package.json](file://frontend-astro/package.json#L10-L71)
- [config.py](file://backend/config.py#L1-L5)

## Performance Considerations
- Sampling strategies:
  - Full transaction capture for performance visibility
  - Lower replay sampling to balance privacy and cost
  - Web Vitals and long task events are sampled to reduce noise
- Feature gating:
  - Use performance gates to disable heavy animations on constrained devices
- Build-time insights:
  - Rollup visualizer generates bundle statistics for optimization

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L10-L13)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L30-L39)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L65-L71)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L33-L36)

## Troubleshooting Guide
- Missing Sentry DSN:
  - Symptoms: No client-side error or performance reporting
  - Action: Ensure the public DSN is set in environment variables and loaded by the client configuration
- Sentry not initialized in server builds:
  - Explanation: Server-side instrumentation is disabled for Cloudflare Workers compatibility
  - Action: Keep server-side disabled; rely on client-side reporting
- Poor Web Vitals:
  - Actions:
    - Investigate long tasks (>50 ms) reported by the monitoring hook
    - Optimize rendering and resource loading
    - Use performance gates to disable heavy features on low-end devices
- Database connectivity issues:
  - Symptoms: Errors during ping or connection attempts
  - Actions:
    - Verify environment variables for MongoDB URL and database name
    - Check network connectivity and timeouts
    - Review backend logs for detailed error messages

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L5)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L18-L23)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L58-L72)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L33-L51)
- [config.py](file://backend/config.py#L12-L17)
- [config.py](file://backend/config.py#L42-L48)

## Conclusion
The portfolio’s monitoring and observability stack combines client-side Sentry instrumentation, Web Vitals and long task monitoring, capability-based rendering, and robust backend logging. Together, these components provide comprehensive visibility into user experience, error occurrences, and performance bottlenecks, enabling targeted optimization and reliable incident response.

## Appendices

### Practical Examples and Workflows
- Enabling performance monitoring in development:
  - Use the hook’s options to log metrics and optionally enable in production
  - Validate sampling rates and analytics capture
- Investigating slow interactions:
  - Inspect long task reports and adjust rendering strategies
  - Use performance gates to confirm device capability impacts
- Reporting errors:
  - Ensure the React error boundary is present and Sentry is lazily loaded in production
  - Confirm environment variables are set for DSN and analytics

**Section sources**
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L97)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L140-L146)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L36-L44)
- [env.js](file://frontend-astro/src/config/env.js#L1-L8)