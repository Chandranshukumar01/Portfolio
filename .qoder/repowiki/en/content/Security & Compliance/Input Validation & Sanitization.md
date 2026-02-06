# Input Validation & Sanitization

<cite>
**Referenced Files in This Document**
- [models.py](file://backend/models.py)
- [status.py](file://backend/routes/status.py)
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [test_security.py](file://backend/tests/test_security.py)
- [conftest.py](file://backend/tests/conftest.py)
- [init_db.py](file://backend/scripts/init_db.py)
- [requirements.txt](file://backend/requirements.txt)
- [.env](file://backend/.env)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts)
- [contact.astro](file://frontend-astro/src/pages/contact.astro)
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
This document provides a comprehensive guide to input validation and sanitization practices implemented in the backend and integrated with the frontend. It covers Pydantic model validation patterns, MongoDB query safety, FastAPI dependency-driven validation, and robust error handling for invalid inputs. It also explains how frontend CAPTCHA verification complements backend validation and rate limiting, and outlines performance and security considerations for maintaining consistent validation across the application.

## Project Structure
The validation and sanitization logic spans several backend modules and is complemented by frontend security measures:
- Backend FastAPI server and routers orchestrate request handling and rate limiting.
- Pydantic models define typed input schemas and include custom sanitization validators.
- MongoDB queries exclude internal identifiers and enforce safe pagination.
- Tests validate CORS behavior and input validation outcomes.
- Frontend contact route integrates Cloudflare Turnstile verification before invoking backend APIs.

```mermaid
graph TB
subgraph "Backend"
S["FastAPI Server<br/>server.py"]
R["Routes<br/>status.py"]
M["Pydantic Models<br/>models.py"]
C["Config & DB<br/>config.py"]
T["Tests<br/>test_security.py"]
D["DB Init Script<br/>init_db.py"]
end
subgraph "Frontend"
FAPI["Contact API Route<br/>contact.ts"]
FUI["Contact Page<br/>contact.astro"]
end
FAPI --> S
S --> R
R --> M
R --> C
T --> S
D --> C
FUI --> FAPI
```

**Diagram sources**
- [server.py](file://backend/server.py#L68-L102)
- [status.py](file://backend/routes/status.py#L19-L63)
- [models.py](file://backend/models.py#L6-L23)
- [config.py](file://backend/config.py#L28-L56)
- [test_security.py](file://backend/tests/test_security.py#L10-L37)
- [init_db.py](file://backend/scripts/init_db.py#L16-L40)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L85)
- [contact.astro](file://frontend-astro/src/pages/contact.astro#L147-L155)

**Section sources**
- [server.py](file://backend/server.py#L68-L102)
- [status.py](file://backend/routes/status.py#L19-L63)
- [models.py](file://backend/models.py#L6-L23)
- [config.py](file://backend/config.py#L28-L56)
- [test_security.py](file://backend/tests/test_security.py#L10-L37)
- [init_db.py](file://backend/scripts/init_db.py#L16-L40)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L85)
- [contact.astro](file://frontend-astro/src/pages/contact.astro#L147-L155)

## Core Components
- Pydantic models define strict input schemas with built-in constraints and custom sanitization validators.
- FastAPI routes leverage dependency injection to access a shared rate limiter and enforce per-endpoint limits.
- MongoDB queries exclude internal identifiers and cap pagination parameters to prevent abuse.
- Environment-driven configuration enforces required variables and controls CORS policy.
- Frontend contact route performs Cloudflare Turnstile verification prior to sending sensitive data.

Key implementation references:
- Pydantic model with field constraints and a custom validator for sanitization.
- Route-level rate limiting applied via a shared limiter dependency.
- MongoDB query projection excluding internal identifiers and capped pagination.
- Environment validation and CORS configuration.
- Frontend CAPTCHA verification before invoking backend endpoints.

**Section sources**
- [models.py](file://backend/models.py#L6-L23)
- [status.py](file://backend/routes/status.py#L19-L63)
- [config.py](file://backend/config.py#L12-L26)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L34-L48)

## Architecture Overview
The validation pipeline integrates frontend and backend layers:
- Frontend verifies user intent via Cloudflare Turnstile and forwards sanitized inputs.
- Backend validates inputs using Pydantic models and applies rate limiting.
- MongoDB queries are designed to exclude internal metadata and enforce safe pagination.

```mermaid
sequenceDiagram
participant FE as "Frontend Contact Page<br/>contact.astro"
participant APIFE as "Frontend API Route<br/>contact.ts"
participant BE as "FastAPI Server<br/>server.py"
participant ROUTE as "Status Routes<br/>status.py"
participant PYD as "Pydantic Models<br/>models.py"
participant DB as "MongoDB<br/>config.py"
FE->>APIFE : "Submit form with token"
APIFE->>APIFE : "Verify Turnstile token"
APIFE-->>BE : "Forward request to backend"
BE->>ROUTE : "Dispatch to /api/status endpoints"
ROUTE->>PYD : "Validate input payload"
PYD-->>ROUTE : "Validated model instance"
ROUTE->>DB : "Insert document (safe query)"
DB-->>ROUTE : "Insert result"
ROUTE-->>BE : "Response"
BE-->>APIFE : "Response"
APIFE-->>FE : "Success or error"
```

**Diagram sources**
- [contact.astro](file://frontend-astro/src/pages/contact.astro#L147-L155)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L85)
- [server.py](file://backend/server.py#L68-L102)
- [status.py](file://backend/routes/status.py#L19-L63)
- [models.py](file://backend/models.py#L6-L23)
- [config.py](file://backend/config.py#L28-L56)

## Detailed Component Analysis

### Pydantic Model Validation Patterns
- Strict field constraints ensure minimum and maximum lengths and automatic defaults.
- A custom field validator performs targeted sanitization and rejects empty results.
- Extra fields are ignored to prevent unexpected keys from entering the model.

```mermaid
classDiagram
class StatusCheck {
+string id
+string client_name
+datetime timestamp
+model_config
}
class StatusCheckCreate {
+string client_name
+sanitize_client_name(v) string
}
StatusCheckCreate --> StatusCheck : "produces validated instance"
```

**Diagram sources**
- [models.py](file://backend/models.py#L6-L23)

Validation behaviors:
- Enforced length constraints prevent overly long inputs.
- Custom validator removes potentially dangerous characters and trims whitespace.
- Rejection of empty sanitized values ensures meaningful content.

Practical examples:
- Field-level constraints and validator usage are demonstrated in the model definition.
- Tests confirm rejection of empty and excessively long inputs.

**Section sources**
- [models.py](file://backend/models.py#L6-L23)
- [test_security.py](file://backend/tests/test_security.py#L19-L30)

### MongoDB Query Safety and Pagination
- Queries exclude MongoDB’s internal identifier to avoid leaking ObjectId.
- Sorting and pagination are capped to prevent abuse and maintain performance.
- Index creation supports efficient timestamp-based retrieval.

```mermaid
flowchart TD
Start(["Route Entry"]) --> CapParams["Cap limit and skip"]
CapParams --> BuildQuery["Build filter (empty)"]
BuildQuery --> Projection["Exclude _id from projection"]
Projection --> SortLimit["Sort by timestamp desc<br/>Apply skip and limit"]
SortLimit --> ToList["Convert to list"]
ToList --> Return(["Return results"])
```

**Diagram sources**
- [status.py](file://backend/routes/status.py#L46-L63)
- [init_db.py](file://backend/scripts/init_db.py#L22-L32)

Security and performance notes:
- Excluding ObjectId prevents accidental exposure of internal identifiers.
- Capping parameters mitigates resource exhaustion attacks.
- Timestamp indexes improve query performance for paginated reads.

**Section sources**
- [status.py](file://backend/routes/status.py#L46-L63)
- [init_db.py](file://backend/scripts/init_db.py#L22-L32)

### FastAPI Dependency Validation and Rate Limiting
- A shared rate limiter is attached to the application state and injected into routes.
- Per-endpoint limits are enforced programmatically to protect endpoints from abuse.
- CORS is configured securely with allowed origins from environment variables.

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App<br/>server.py"
participant Router as "Status Router<br/>status.py"
participant Lim as "Limiter (Injected)"
Client->>App : "POST /api/status"
App->>Router : "Dispatch"
Router->>Lim : "_check_request_limit()"
Lim-->>Router : "Allowed or raises"
Router-->>App : "Proceed with validation"
App-->>Client : "Response"
```

**Diagram sources**
- [server.py](file://backend/server.py#L49-L73)
- [status.py](file://backend/routes/status.py#L19-L36)

Operational details:
- Rate limiter uses Redis-backed storage when configured; otherwise in-memory storage is used.
- Dependency injection supplies the limiter to each route requiring protection.
- CORS configuration restricts origins and headers to trusted values.

**Section sources**
- [server.py](file://backend/server.py#L49-L89)
- [status.py](file://backend/routes/status.py#L9-L27)
- [config.py](file://backend/config.py#L20-L26)

### Frontend Input Validation and CAPTCHA Integration
- The frontend contact page renders the form and delegates submission to a server-side API route.
- The API route verifies Cloudflare Turnstile token before proceeding with email delivery logic.
- This reduces spam and bot submissions before any backend validation occurs.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "Contact Page<br/>contact.astro"
participant Route as "Frontend API Route<br/>contact.ts"
User->>Page : "Fill form"
Page->>Route : "POST with token"
Route->>Route : "Verify Turnstile"
Route-->>Page : "Forward to backend or error"
```

**Diagram sources**
- [contact.astro](file://frontend-astro/src/pages/contact.astro#L147-L155)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L85)

**Section sources**
- [contact.astro](file://frontend-astro/src/pages/contact.astro#L147-L155)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L17-L85)

## Dependency Analysis
External libraries and environment variables underpin validation and security:
- Pydantic provides model validation and serialization.
- SlowAPI enables rate limiting with configurable storage.
- Motor and environment variables configure MongoDB connectivity.
- Frontend uses Cloudflare Turnstile for anti-bot verification.

```mermaid
graph TB
REQ["requirements.txt"]
ENV[".env"]
PYD["pydantic"]
SLOW["slowapi"]
MOTOR["motor"]
TURN["Cloudflare Turnstile<br/>frontend contact.ts"]
REQ --> PYD
REQ --> SLOW
REQ --> MOTOR
ENV --> MOTOR
TURN --> SLOW
```

**Diagram sources**
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [.env](file://backend/.env#L1-L3)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L22-L48)

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L1-L19)
- [.env](file://backend/.env#L1-L3)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L22-L48)

## Performance Considerations
- Rate limiting reduces load spikes and protects downstream services.
- Capped pagination parameters prevent excessive memory usage and slow queries.
- Indexes on timestamp fields optimize sorting and pagination performance.
- Structured logging aids monitoring and incident response without impacting throughput.

Recommendations:
- Prefer Redis-backed rate limiting in production for multi-worker deployments.
- Monitor slow queries and adjust index coverage as usage patterns evolve.
- Keep validation logic lightweight; offload heavy transformations to background tasks when possible.

**Section sources**
- [server.py](file://backend/server.py#L49-L54)
- [status.py](file://backend/routes/status.py#L54-L56)
- [init_db.py](file://backend/scripts/init_db.py#L22-L32)

## Troubleshooting Guide
Common validation failures and remedies:
- Empty or missing client_name triggers a 422 Unprocessable Entity response due to Pydantic validation.
- Inputs exceeding maximum length are rejected by field constraints.
- Health endpoint returns 503 if the database is unavailable; verify connection settings and credentials.
- CORS preflight requests must match configured origins; confirm environment configuration.

Diagnostic steps:
- Review test coverage for validation scenarios to reproduce and confirm behavior.
- Inspect logs for rate limit exceptions and database connection errors.
- Validate environment variables for required keys and correct formatting.

**Section sources**
- [test_security.py](file://backend/tests/test_security.py#L19-L37)
- [config.py](file://backend/config.py#L12-L17)
- [server.py](file://backend/server.py#L105-L122)
- [conftest.py](file://backend/tests/conftest.py#L14-L34)

## Conclusion
The application employs a layered validation strategy: Pydantic models enforce strong typing and sanitization, FastAPI routes apply rate limiting via dependency injection, MongoDB queries exclude internal identifiers and cap pagination, and environment configuration secures connections. The frontend integrates Cloudflare Turnstile to reduce malicious submissions. Together, these practices enhance correctness, performance, and security while maintaining consistency across the stack.

## Appendices

### Validation Decorators and Custom Functions Reference
- Pydantic field validators for sanitization and constraints.
- Route-level rate limiting via dependency injection.
- Environment variable validation and error signaling.

**Section sources**
- [models.py](file://backend/models.py#L16-L23)
- [status.py](file://backend/routes/status.py#L9-L27)
- [config.py](file://backend/config.py#L12-L17)

### Input Transformation Patterns
- Sanitization removes potentially harmful characters and trims whitespace.
- Model dumping produces clean dictionaries suitable for database insertion.
- Pagination parameters are normalized to safe bounds before query execution.

**Section sources**
- [models.py](file://backend/models.py#L18-L23)
- [status.py](file://backend/routes/status.py#L29-L36)
- [status.py](file://backend/routes/status.py#L54-L56)

### Security Implications and Best Practices
- Reject invalid inputs early with Pydantic to minimize downstream processing.
- Enforce rate limits to mitigate brute-force and DoS attempts.
- Restrict CORS origins and headers to trusted values.
- Avoid exposing internal identifiers in API responses.
- Use environment variables for secrets and configuration.

**Section sources**
- [models.py](file://backend/models.py#L18-L23)
- [server.py](file://backend/server.py#L82-L89)
- [status.py](file://backend/routes/status.py#L58-L61)
- [config.py](file://backend/config.py#L12-L26)