# Error Tracking & Crash Reporting

<cite>
**Referenced Files in This Document**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx)
- [package.json](file://frontend-astro/package.json)
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [models.py](file://backend/models.py)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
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
This document provides comprehensive guidance for error tracking and crash reporting across the full-stack application, focusing on the Sentry integration implementation. It covers client-side and server-side Sentry configurations, DSN setup, browser tracing and session replay, error capture mechanisms, sampling strategies, categorization, debugging workflows, dashboard and alerting considerations, incident response procedures, common error scenarios, troubleshooting techniques, and performance impact considerations. Practical examples illustrate error reporting, stack trace analysis, and user impact assessment, along with guidelines for extending error tracking capabilities.

## Project Structure
The error tracking implementation spans the frontend Astro application and the backend FastAPI service:
- Frontend Sentry initialization files define client and server-side Sentry configurations.
- React error boundaries capture component rendering errors and forward them to Sentry.
- Backend FastAPI application manages logging, rate limiting, and health checks, complementing frontend error reporting.

```mermaid
graph TB
FE["Frontend Astro App<br/>Sentry Client Init<br/>React Error Boundaries"] --> BE["Backend FastAPI App<br/>Logging & Health Checks"]
subgraph "Frontend"
SClient["sentry.client.config.js"]
SServer["sentry.server.config.js"]
REB["ReactErrorBoundary.jsx"]
EBB["ErrorBoundary.jsx"]
Pkg["package.json"]
end
subgraph "Backend"
Py["server.py"]
Cfg["config.py"]
Mdl["models.py"]
end
SClient --> REB
SServer --> Py
Pkg --> SClient
Pkg --> SServer
Py --> Cfg
Cfg --> Mdl
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)
- [package.json](file://frontend-astro/package.json#L1-L77)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)

## Core Components
- Client-side Sentry configuration initializes browser tracing and session replay with explicit sampling rates.
- Server-side Sentry configuration initializes performance monitoring on the server.
- ReactErrorBoundary captures component rendering errors, logs them, and lazily loads Sentry to report exceptions.
- ErrorBoundary provides a fallback UI for Astro page-level errors.
- Backend FastAPI integrates structured logging and rate limiting, supporting centralized observability and health monitoring.

Key configuration highlights:
- DSN is sourced from the frontend environment variable PUBLIC_SENTRY_DSN.
- Browser tracing sampling is set to 100%.
- Session replay sampling is set to 10% for sessions and 100% for error-triggered replays.
- Server-side traces sampling is set to 100%.

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L36-L44)
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)
- [server.py](file://backend/server.py#L1-L122)

## Architecture Overview
The error tracking architecture combines client-side instrumentation with server-side observability. The frontend captures user sessions, transactions, and exceptions, while the backend provides health checks, rate limiting, and structured logging.

```mermaid
sequenceDiagram
participant User as "User"
participant FE as "Frontend App"
participant RB as "ReactErrorBoundary"
participant SentryFE as "Sentry Client"
participant BE as "FastAPI Backend"
participant SentryBE as "Sentry Server"
participant Logs as "Logs/Alerts"
User->>FE : "Interact with UI"
FE->>RB : "Render component tree"
RB-->>FE : "Caught rendering error"
RB->>SentryFE : "Lazy-load @sentry/react and captureException"
SentryFE-->>Logs : "Report error with context"
User->>BE : "Send API request"
BE->>BE : "Process request with logging"
BE-->>User : "Response"
BE->>SentryBE : "Capture server-side traces"
SentryBE-->>Logs : "Report performance metrics"
```

**Diagram sources**
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L36-L44)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [server.py](file://backend/server.py#L1-L122)

## Detailed Component Analysis

### Client-Side Sentry Configuration
- Purpose: Initialize Sentry on the client with browser tracing and session replay.
- DSN: Loaded from PUBLIC_SENTRY_DSN.
- Sampling:
  - tracesSampleRate: 1.0 (100% of transactions captured).
  - replaysSessionSampleRate: 0.1 (10% of sessions captured).
  - replaysOnErrorSampleRate: 1.0 (100% of sessions when errors occur).
- Integrations: browserTracingIntegration and replayIntegration enabled.

```mermaid
flowchart TD
Start(["Client Init"]) --> LoadDSN["Load PUBLIC_SENTRY_DSN"]
LoadDSN --> Tracing["Enable Browser Tracing"]
Tracing --> Replay["Enable Session Replay"]
Replay --> Sample["Apply Sampling Rates"]
Sample --> Ready(["Ready"])
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)

### Server-Side Sentry Configuration
- Purpose: Initialize Sentry on the server for performance monitoring.
- DSN: Loaded from PUBLIC_SENTRY_DSN.
- Sampling: tracesSampleRate: 1.0 (100% of server-side transactions captured).

```mermaid
flowchart TD
Start(["Server Init"]) --> LoadDSN["Load PUBLIC_SENTRY_DSN"]
LoadDSN --> Tracing["Enable Server Tracing"]
Tracing --> Ready(["Ready"])
```

**Diagram sources**
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

**Section sources**
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

### React Error Boundary
- Purpose: Catch React rendering errors and report them to Sentry.
- Behavior:
  - Logs errors to the console.
  - Lazily loads @sentry/react in production when PUBLIC_SENTRY_DSN is present.
  - Captures exceptions with additional error info via Sentry scope.
  - Provides a user-friendly fallback UI with reset and navigation actions.

```mermaid
sequenceDiagram
participant Comp as "React Component"
participant EB as "ReactErrorBoundary"
participant Scope as "Sentry Scope"
participant Sentry as "@sentry/react"
Comp-->>EB : "Rendering error"
EB->>EB : "Log to console"
EB->>EB : "Check PROD and PUBLIC_SENTRY_DSN"
EB->>Sentry : "Lazy import and captureException"
Sentry->>Scope : "Set extras from errorInfo"
Scope-->>Sentry : "Report exception"
EB-->>Comp : "Render fallback UI"
```

**Diagram sources**
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L27-L44)

**Section sources**
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)

### Astro Page-Level Error Boundary
- Purpose: Provide a fallback UI for Astro page-level errors.
- Behavior: Displays a friendly message, shows error details in development, and offers reset and navigation actions.

```mermaid
flowchart TD
Start(["Page Render"]) --> Error{"Error Occurred?"}
Error --> |No| Continue["Render Content"]
Error --> |Yes| Fallback["Show Error UI"]
Fallback --> Reset["Try Again / Back to Home"]
Reset --> Continue
```

**Diagram sources**
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L10-L53)

**Section sources**
- [ErrorBoundary.jsx](file://frontend-astro/src/components/ErrorBoundary.jsx#L1-L56)

### Backend Logging and Health Checks
- Purpose: Provide structured logging and health monitoring for the backend.
- Logging:
  - Supports JSON formatting for production.
  - Configurable log level via environment variables.
- Health Check:
  - Endpoint returns healthy/unhealthy status based on database connectivity.
  - Includes rate limiting to mitigate abuse.
- Security Headers:
  - Adds security-related headers to responses.

```mermaid
flowchart TD
Start(["Startup"]) --> ConnectDB["Connect to MongoDB"]
ConnectDB --> Health["Expose /health endpoint"]
Health --> Limit["Apply rate limiting"]
Limit --> Headers["Add security headers"]
Headers --> Ready(["Ready"])
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L122)
- [config.py](file://backend/config.py#L28-L57)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)

## Dependency Analysis
- Frontend dependencies include @sentry/astro and @sentry/react for client-side and React error reporting.
- Backend relies on FastAPI, logging, and optional Redis-backed rate limiting.
- Environment variables drive DSN and feature toggles for Sentry.

```mermaid
graph LR
Pkg["package.json"] --> FE["@sentry/astro"]
Pkg --> FR["@sentry/react"]
FE --> SClient["sentry.client.config.js"]
FR --> REB["ReactErrorBoundary.jsx"]
SClient --> REB
SServer["sentry.server.config.js"] --> BE["server.py"]
BE --> Cfg["config.py"]
Cfg --> Mdl["models.py"]
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L1-L117)
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)

## Performance Considerations
- Sampling rates:
  - tracesSampleRate at 1.0 ensures full transaction coverage but increases payload volume.
  - replaysSessionSampleRate at 0.1 reduces replay overhead; replaysOnErrorSampleRate at 1.0 guarantees replay capture on error.
- Lazy loading Sentry in ReactErrorBoundary minimizes initial bundle size.
- Backend rate limiting prevents resource exhaustion and indirectly reduces error noise.
- Structured logging in JSON format improves parsing and reduces overhead in production environments.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- DSN not set:
  - Verify PUBLIC_SENTRY_DSN is present in the frontend environment.
  - Confirm both client and server configs reference the same DSN.
- No errors reported:
  - Ensure ReactErrorBoundary is wrapping component trees.
  - Confirm production builds and PUBLIC_SENTRY_DSN presence for lazy Sentry loading.
- Excessive replay capture:
  - Lower replaysSessionSampleRate to reduce bandwidth and storage costs.
- Backend health issues:
  - Review /health endpoint responses and database connectivity logs.
  - Adjust rate limiting configuration and monitor logs for exceptions.

**Section sources**
- [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L36-L44)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L3-L13)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L3-L6)
- [server.py](file://backend/server.py#L104-L122)

## Conclusion
The Sentry integration provides robust client-side error capture, browser tracing, and session replay alongside server-side performance monitoring. Combined with React and Astro error boundaries, structured backend logging, and rate limiting, the system delivers comprehensive observability. Proper configuration of sampling rates, DSN setup, and environment variables ensures reliable crash reporting and actionable insights for incident response.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Workflows
- Error reporting:
  - Component rendering errors are captured by ReactErrorBoundary and reported to Sentry with contextual error info.
  - Example path: [ReactErrorBoundary.jsx](file://frontend-astro/src/components/ReactErrorBoundary.jsx#L27-L44)
- Stack trace analysis:
  - Use Sentry UI to inspect stack traces and breadcrumbs captured by browser tracing and replay.
  - Example paths: [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L5-L13)
- User impact assessment:
  - Monitor replays for error-triggered sessions to understand user actions leading to failures.
  - Example paths: [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L11-L13)
- Backend error visibility:
  - Inspect structured logs for exceptions and health check failures.
  - Example paths: [server.py](file://backend/server.py#L19-L42), [server.py](file://backend/server.py#L114-L121)

### Dashboard Setup, Alerting, and Incident Response
- Dashboard setup:
  - Configure Sentry projects for frontend and backend.
  - Enable browser tracing and session replay dashboards.
- Alerting rules:
  - Create alerts for error volume spikes, session replay triggers, and backend health degradation.
- Incident response:
  - Use Sentry issue streams to triage and assign incidents.
  - Correlate frontend replays with backend logs for root cause analysis.

[No sources needed since this section provides general guidance]