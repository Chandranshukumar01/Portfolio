# Data Management

<cite>
**Referenced Files in This Document**
- [mock.ts](file://frontend-astro/src/data/mock.ts)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)
- [utils.js](file://frontend-astro/src/lib/utils.js)
- [models.py](file://backend/models.py)
- [config.py](file://backend/config.py)
- [server.py](file://backend/server.py)
- [status.py](file://backend/routes/status.py)
- [init_db.py](file://backend/scripts/init_db.py)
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
This document covers the data management layer of the portfolio application, focusing on frontend mock data architecture, state management patterns, backend data models and persistence, and operational strategies for data loading, caching, and synchronization. It also provides guidance for extending the data layer and maintaining consistency across frontend and backend.

## Project Structure
The data management spans two primary areas:
- Frontend (Astro + React): Mock data definitions, UI state helpers, and runtime utilities for performance and user feedback.
- Backend (FastAPI + MongoDB): Data models, connection management, rate-limited endpoints, and database initialization.

```mermaid
graph TB
subgraph "Frontend (Astro)"
FE_MOCK["Mock Data<br/>frontend-astro/src/data/mock.ts"]
FE_TOAST["Toast State<br/>frontend-astro/src/hooks/use-toast.js"]
FE_PERF["Performance Gate Hook<br/>frontend-astro/src/hooks/usePerformanceGate.js"]
FE_SCHED["Task Scheduler<br/>frontend-astro/src/utils/taskScheduler.js"]
FE_UTILS["Utility Functions<br/>frontend-astro/src/lib/utils.js"]
FE_API_CONTACT["Contact API Route<br/>frontend-astro/src/pages/api/contact.ts"]
end
subgraph "Backend (FastAPI)"
BE_MODELS["Pydantic Models<br/>backend/models.py"]
BE_CONFIG["DB Config & Connection<br/>backend/config.py"]
BE_SERVER["App & Middleware<br/>backend/server.py"]
BE_ROUTE_STATUS["Status Routes<br/>backend/routes/status.py"]
BE_INIT_DB["DB Init Script<br/>backend/scripts/init_db.py"]
end
FE_MOCK --> FE_TOAST
FE_MOCK --> FE_PERF
FE_MOCK --> FE_SCHED
FE_API_CONTACT --> BE_ROUTE_STATUS
BE_MODELS --> BE_ROUTE_STATUS
BE_CONFIG --> BE_ROUTE_STATUS
BE_SERVER --> BE_ROUTE_STATUS
BE_ROUTE_STATUS --> BE_INIT_DB
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L1-L149)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L140)
- [utils.js](file://frontend-astro/src/lib/utils.js#L1-L7)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)
- [server.py](file://backend/server.py#L1-L122)
- [status.py](file://backend/routes/status.py#L1-L49)
- [init_db.py](file://backend/scripts/init_db.py#L1-L44)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)
- [server.py](file://backend/server.py#L1-L122)
- [status.py](file://backend/routes/status.py#L1-L49)
- [init_db.py](file://backend/scripts/init_db.py#L1-L44)

## Core Components
- Frontend mock data: Strongly typed data structures for personal info, projects, skills, testimonials, education, experience, and pathway descriptions. These define content organization patterns and serve as the primary data source during development and static rendering.
- Backend data models: Pydantic models with validation and sanitization for incoming requests and outgoing responses, ensuring consistent schema enforcement.
- Database configuration: Asynchronous MongoDB connection with connection pooling, health checks, and graceful shutdown.
- API endpoints: Rate-limited endpoints for status checks with pagination and capped limits to prevent abuse.
- Frontend state utilities: Toast notifications, performance gating, and task scheduling utilities to optimize UX and responsiveness.

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L28-L56)
- [status.py](file://backend/routes/status.py#L17-L47)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L1-L149)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L140)

## Architecture Overview
The frontend consumes mock data locally and exposes API routes for contact verification. The backend provides a FastAPI application with MongoDB integration, rate limiting, and security headers. The contact route validates a Cloudflare Turnstile token and returns a success response, enabling client-side email submission.

```mermaid
sequenceDiagram
participant Client as "Client Browser"
participant FrontAPI as "Frontend API Route<br/>contact.ts"
participant CF as "Cloudflare Turnstile"
participant Backend as "FastAPI Server<br/>server.py"
Client->>FrontAPI : "POST /api/contact {token, formData}"
FrontAPI->>CF : "POST siteverify with secret, response, remoteip"
CF-->>FrontAPI : "Verification result"
alt "Verification success"
FrontAPI-->>Client : "{success : true, message : 'Verified'}"
else "Verification failure"
FrontAPI-->>Client : "{error : 'Invalid CAPTCHA'} (403)"
else "Server misconfigured"
FrontAPI-->>Client : "{error : 'Server misconfiguration'} (500)"
end
Note over Client,Backend : "Contact submission continues client-side after verification"
```

**Diagram sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L59)
- [server.py](file://backend/server.py#L104-L122)

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [server.py](file://backend/server.py#L104-L122)

## Detailed Component Analysis

### Frontend Mock Data Architecture
- Purpose: Provide strongly typed, static content for personal information, projects, skills, testimonials, education, experience, and pathway descriptions.
- Organization patterns:
  - Interfaces define shapes for each domain (e.g., Project, Metrics, SkillSet).
  - Constants export pre-defined arrays and objects for immediate consumption.
  - Union types enforce categorical constraints (e.g., project type).
- Content loading strategy: Imported directly into components at build/runtime; suitable for static sites and islands.

```mermaid
flowchart TD
Start(["Import Mock Data"]) --> DefineInterfaces["Define TypeScript Interfaces"]
DefineInterfaces --> ExportConstants["Export Constants Arrays/Objects"]
ExportConstants --> Components["Components Import and Render"]
Components --> StaticBuild["Static Build & Islands"]
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)

### Backend Data Models and Validation
- Pydantic models:
  - StatusCheck: Enforces presence and length constraints for client_name, auto-generates id and timestamp, ignores extra fields.
  - StatusCheckCreate: Sanitizes client_name by removing potentially malicious characters and trimming whitespace.
- Validation patterns:
  - Field validators for sanitization and constraints.
  - Automatic serialization/deserialization with model_dump().
- Persistence: Insert into MongoDB collection via Motor driver; retrieval with capped pagination and sorting by timestamp.

```mermaid
classDiagram
class StatusCheck {
+string id
+string client_name
+datetime timestamp
}
class StatusCheckCreate {
+string client_name
+sanitize_client_name(v) string
}
StatusCheck <|-- StatusCheckCreate : "inherits constraints"
```

**Diagram sources**
- [models.py](file://backend/models.py#L6-L24)

**Section sources**
- [models.py](file://backend/models.py#L1-L24)
- [status.py](file://backend/routes/status.py#L17-L47)

### Database Connection Management
- Connection pooling: Configured with maxPoolSize, minPoolSize, maxIdleTimeMS, and serverSelectionTimeoutMS.
- Lifecycle: Managed via lifespan context manager (startup connects, shutdown closes).
- Health checks: Dedicated /health endpoint pings MongoDB; returns healthy/unhealthy status.
- Security: CORS configured securely; OWASP-aligned security headers middleware applied.

```mermaid
sequenceDiagram
participant App as "FastAPI App"
participant DB as "Database Manager"
participant Mongo as "MongoDB"
App->>DB : "connect()"
DB->>Mongo : "AsyncIOMotorClient with pool settings"
Mongo-->>DB : "Connection OK"
DB-->>App : "Ready"
App->>Mongo : "admin.command('ping')"
Mongo-->>App : "Pong"
App-->>App : "Startup complete"
App->>DB : "close()"
DB->>Mongo : "Close client"
Mongo-->>DB : "Closed"
```

**Diagram sources**
- [config.py](file://backend/config.py#L32-L54)
- [server.py](file://backend/server.py#L56-L67)
- [server.py](file://backend/server.py#L104-L122)

**Section sources**
- [config.py](file://backend/config.py#L28-L56)
- [server.py](file://backend/server.py#L56-L67)
- [server.py](file://backend/server.py#L104-L122)

### API Endpoints and Data Fetching
- Endpoints:
  - GET /api/ (root)
  - POST /api/status (creates a status check with rate limit)
  - GET /api/status (lists status checks with pagination and caps)
- Rate limiting: Configured with Redis storage in production; in-memory fallback otherwise.
- Pagination: Limits and skips are capped to prevent abuse; sorted by timestamp descending.

```mermaid
sequenceDiagram
participant Client as "Client"
participant API as "FastAPI Router<br/>status.py"
participant DB as "MongoDB Collection"
participant Limiter as "Rate Limiter"
Client->>API : "POST /api/status {client_name}"
API->>Limiter : "Check quota"
Limiter-->>API : "Allowed"
API->>DB : "InsertOne(doc)"
DB-->>API : "Inserted ID"
API-->>Client : "StatusCheck JSON"
Client->>API : "GET /api/status?limit=50&skip=0"
API->>Limiter : "Check quota"
Limiter-->>API : "Allowed"
API->>DB : "find().sort(timestamp,-1).skip(limit).limit"
DB-->>API : "List[StatusCheck]"
API-->>Client : "Paginated list"
```

**Diagram sources**
- [status.py](file://backend/routes/status.py#L13-L47)
- [server.py](file://backend/server.py#L49-L54)

**Section sources**
- [status.py](file://backend/routes/status.py#L1-L49)
- [server.py](file://backend/server.py#L49-L54)

### Frontend State Utilities and Cross-Island Communication
- Toast notifications: Lightweight state management for ephemeral UI messages with add/update/dismiss/remove actions.
- Performance gate: Evaluates device capabilities and user preferences to enable/disable animations and heavy features.
- Task scheduler: Provides scheduling primitives to avoid main-thread blocking and improve INP.

```mermaid
flowchart TD
Start(["UI Action"]) --> ToastAdd["Add Toast"]
ToastAdd --> ToastList["Render Toast List"]
ToastList --> AutoDismiss{"Auto-disappear?"}
AutoDismiss --> |Yes| Dismiss["Dismiss Toast"]
AutoDismiss --> |No| UserDismiss["User Dismiss"]
UserDismiss --> Remove["Remove Toast"]
Dismiss --> Remove
Remove --> End(["State Updated"])
```

**Diagram sources**
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L33-L84)

**Section sources**
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L1-L149)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L140)

### Content Management Approach and Data Validation Patterns
- Frontend:
  - Strong typing ensures schema correctness at compile time.
  - Utility functions consolidate class merging and Tailwind composition.
- Backend:
  - Pydantic validation enforces field constraints and sanitizes inputs.
  - Structured logging and JSON formatting for observability.

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [utils.js](file://frontend-astro/src/lib/utils.js#L1-L7)
- [models.py](file://backend/models.py#L16-L23)
- [server.py](file://backend/server.py#L19-L42)

### Persistence Mechanisms and Indexing
- MongoDB persistence:
  - Insert operations handled via Motor insert_one.
  - Retrieval with capped pagination and descending timestamp sort.
- Indexing:
  - Timestamp index created for efficient sorting and pagination.
  - Background indexing to minimize impact on write throughput.

**Section sources**
- [status.py](file://backend/routes/status.py#L27-L47)
- [init_db.py](file://backend/scripts/init_db.py#L22-L32)

### Data Lifecycle Management
- Creation: Pydantic models validate and normalize data before insertion.
- Retrieval: Paginated queries with capped parameters to protect resources.
- Cleanup: Graceful shutdown closes database connections; frontend state clears timeouts and listeners.

**Section sources**
- [models.py](file://backend/models.py#L6-L24)
- [status.py](file://backend/routes/status.py#L30-L47)
- [config.py](file://backend/config.py#L50-L54)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L17-L31)

### Integration Patterns with External APIs
- Cloudflare Turnstile integration in the contact route verifies user intent server-side before proceeding with client-side email submission.
- Rate limiting protects endpoints from abuse; Redis-backed storage recommended for multi-worker deployments.

**Section sources**
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L53)
- [server.py](file://backend/server.py#L49-L54)

## Dependency Analysis
- Frontend dependencies relevant to data management:
  - nanostores and @nanostores/react for lightweight stores.
  - zod for runtime validation patterns (complementary to Pydantic).
- Backend dependencies:
  - motor.motor_asyncio for async MongoDB connectivity.
  - slowapi for rate limiting.
  - pydantic for data modeling and validation.

```mermaid
graph LR
subgraph "Frontend"
ZOD["zod"]
NANOSTORES["nanostores"]
NANO_REACT["@nanostores/react"]
end
subgraph "Backend"
MOTOR["motor.motor_asyncio"]
PYDANTIC["pydantic"]
SLOWAPI["slowapi"]
end
ZOD --> PYDANTIC
NANOSTORES --> NANO_REACT
MOTOR --> PYDANTIC
SLOWAPI --> PYDANTIC
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L60-L71)
- [models.py](file://backend/models.py#L1-L5)
- [config.py](file://backend/config.py#L1-L4)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L76)
- [models.py](file://backend/models.py#L1-L5)
- [config.py](file://backend/config.py#L1-L4)

## Performance Considerations
- Frontend:
  - Use task scheduling utilities to break long tasks and yield to the browser for improved INP.
  - Apply performance gating to disable heavy animations on constrained devices.
  - Keep mock data minimal and lazy-load non-critical assets.
- Backend:
  - Use capped pagination and indexes to optimize read performance.
  - Configure connection pooling and health checks to maintain availability.
  - Prefer Redis-backed rate limiting in production for multi-worker scaling.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing environment variables:
  - Ensure required variables are present in the backend .env file; the configuration raises explicit errors if missing.
- Database connectivity:
  - Confirm MongoDB URL and DB name; health check endpoint reports connection status.
- Rate limiting:
  - Verify Redis URL for multi-worker deployments; otherwise, in-memory storage is used.
- Toast state issues:
  - Confirm listeners and timeouts are properly registered and cleared.

**Section sources**
- [config.py](file://backend/config.py#L13-L17)
- [config.py](file://backend/config.py#L43-L48)
- [server.py](file://backend/server.py#L104-L122)
- [server.py](file://backend/server.py#L49-L54)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L17-L31)

## Conclusion
The portfolio’s data management combines robust frontend mock data with strong backend validation and MongoDB persistence. The system emphasizes performance, security, and scalability through rate limiting, connection pooling, and thoughtful UI state management. Extending the data layer involves adding Pydantic models, endpoints, and indexes, while keeping frontend state updates declarative and performant.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Patterns
- Data fetching and caching:
  - Frontend: Import mock data directly into components for static rendering.
  - Backend: Use capped pagination and indexes for efficient retrieval.
- State synchronization:
  - Frontend toast state updates are centralized; UI components subscribe to state changes.
- Cross-island communication:
  - Use shared state utilities and event-like dispatch patterns to coordinate between islands.

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [status.py](file://backend/routes/status.py#L30-L47)
- [use-toast.js](file://frontend-astro/src/hooks/use-toast.js#L86-L95)