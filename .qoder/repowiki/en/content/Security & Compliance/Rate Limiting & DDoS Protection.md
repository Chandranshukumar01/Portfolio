# Rate Limiting & DDoS Protection

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [routes/status.py](file://backend/routes/status.py)
- [models.py](file://backend/models.py)
- [tests/test_security.py](file://backend/tests/test_security.py)
- [.env](file://backend/.env)
- [.env.example](file://backend/.env.example)
- [requirements.txt](file://backend/requirements.txt)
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
This document explains the rate limiting and DDoS protection system implemented in the backend. It covers SlowAPI integration, Redis-backed rate limiting configuration, in-memory fallback mechanisms, enforcement patterns, IP-based limiting, exception handling for exceeded limits, practical configuration examples, custom scenarios, monitoring approaches, health check endpoint rate limiting, production deployment considerations with Redis, scaling across multiple workers, bypass prevention, accommodating legitimate traffic, and performance impact considerations.

## Project Structure
The rate limiting system spans a small set of focused modules:
- Application bootstrap and middleware registration
- Global rate limiter configuration (Redis or in-memory)
- Endpoint-specific rate limiting decorators and manual checks
- Health check endpoint with enforced limits
- Environment configuration for Redis and database connectivity

```mermaid
graph TB
subgraph "Backend"
S["server.py<br/>App bootstrap, limiter config, middleware, routes"]
C["config.py<br/>Environment and DB config"]
R["routes/status.py<br/>Rate-limited endpoints"]
M["models.py<br/>Data models"]
E[".env<br/>.env.example<br/>Environment variables"]
RT["requirements.txt<br/>Dependencies incl. slowapi"]
end
S --> C
S --> R
R --> M
S --> E
S --> RT
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [routes/status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [.env](file://backend/.env#L1-L3)
- [.env.example](file://backend/.env.example#L1-L4)
- [requirements.txt](file://backend/requirements.txt#L1-L22)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [routes/status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [.env](file://backend/.env#L1-L3)
- [.env.example](file://backend/.env.example#L1-L4)
- [requirements.txt](file://backend/requirements.txt#L1-L22)

## Core Components
- Global rate limiter initialized at startup with SlowAPI:
  - Uses IP-based keys via the remote address extractor
  - Configured with Redis storage when available; otherwise falls back to in-memory
  - Exposes a shared limiter instance in app state for route-level usage
- Health check endpoint with enforced rate limits
- Manual rate limit checks in selected routes for fine-grained control
- Security headers middleware for additional DDoS resilience

Key implementation references:
- Limiter creation and fallback: [server.py](file://backend/server.py#L49-L54)
- Shared limiter attached to app state: [server.py](file://backend/server.py#L71-L73)
- Health endpoint with decorator: [server.py](file://backend/server.py#L104-L107)
- Manual rate limit checks in routes: [routes/status.py](file://backend/routes/status.py#L26-L27), [routes/status.py](file://backend/routes/status.py#L51-L52)
- IP-based key function: [server.py](file://backend/server.py#L5)
- Exception handler for exceeded limits: [server.py](file://backend/server.py#L72-L73)

**Section sources**
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L71-L73)
- [server.py](file://backend/server.py#L104-L107)
- [routes/status.py](file://backend/routes/status.py#L26-L27)
- [routes/status.py](file://backend/routes/status.py#L51-L52)
- [server.py](file://backend/server.py#L5)
- [server.py](file://backend/server.py#L72-L73)

## Architecture Overview
The rate limiting architecture integrates SlowAPI at two levels:
- Global middleware-like behavior via decorators on endpoints
- Programmatic checks inside route handlers for custom logic
- Centralized configuration supports Redis-backed storage for multi-worker environments

```mermaid
graph TB
Client["Client"]
App["FastAPI App<br/>server.py"]
Limiter["SlowAPI Limiter<br/>IP-based keys"]
Redis["Redis Storage<br/>(optional)"]
Memory["In-Memory Storage<br/>(fallback)"]
Router["Routes<br/>routes/status.py"]
Health["Health Endpoint<br/>/health"]
Client --> App
App --> Limiter
Limiter --> Redis
Limiter --> Memory
App --> Router
App --> Health
Router --> Limiter
Health --> Limiter
```

**Diagram sources**
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L71-L73)
- [server.py](file://backend/server.py#L104-L107)
- [routes/status.py](file://backend/routes/status.py#L1-L64)

## Detailed Component Analysis

### Global Rate Limiter Initialization and Fallback
- The limiter is created during app startup using the remote address key function
- If a Redis URL is present in environment configuration, the limiter uses Redis storage for cross-worker coordination
- Without Redis, the limiter falls back to in-memory storage, suitable for single-worker development or testing
- The limiter instance is attached to app state so routes can access it via dependency injection

```mermaid
sequenceDiagram
participant Boot as "Startup<br/>server.py"
participant Env as "Env Config<br/>config.py"
participant Lim as "SlowAPI Limiter"
participant Redis as "Redis"
participant App as "FastAPI App"
Boot->>Env : Load REDIS_URL
Env-->>Boot : REDIS_URL or None
Boot->>Lim : Initialize with key_func=get_remote_address
alt REDIS_URL present
Lim->>Redis : Connect storage_uri=REDIS_URL
Redis-->>Lim : Ready
else No REDIS_URL
Lim-->>Boot : In-memory storage
end
Boot->>App : Attach limiter to app.state.limiter
```

**Diagram sources**
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L71-L73)
- [config.py](file://backend/config.py#L24-L26)

**Section sources**
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L71-L73)
- [config.py](file://backend/config.py#L24-L26)

### Health Check Endpoint Rate Limiting
- The health endpoint is decorated with a fixed rate limit to protect it from abuse while remaining accessible for monitoring
- On successful database ping, returns healthy status; on failure, returns unhealthy with appropriate status code

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App"
participant Lim as "SlowAPI Limiter"
participant DB as "MongoDB"
Client->>App : GET /health
App->>Lim : Enforce "100/minute"
alt Allowed
App->>DB : ping()
DB-->>App : OK/FAIL
App-->>Client : 200 healthy or 503 unhealthy
else Exceeded
App-->>Client : 429 Too Many Requests
end
```

**Diagram sources**
- [server.py](file://backend/server.py#L104-L107)
- [server.py](file://backend/server.py#L108-L122)

**Section sources**
- [server.py](file://backend/server.py#L104-L107)
- [server.py](file://backend/server.py#L108-L122)

### Route-Level Rate Limiting Patterns
Two complementary patterns are used:
- Decorator-based limits on endpoints
- Manual checks inside route handlers for dynamic or custom logic

```mermaid
sequenceDiagram
participant Client as "Client"
participant Router as "Router<br/>routes/status.py"
participant Lim as "SlowAPI Limiter"
participant DB as "MongoDB"
Client->>Router : POST /api/status
Router->>Lim : _check_request_limit("10/minute")
alt Allowed
Router->>DB : insert_one(...)
DB-->>Router : Ack
Router-->>Client : 201 Created
else Exceeded
Router-->>Client : 429 Too Many Requests
end
```

**Diagram sources**
- [routes/status.py](file://backend/routes/status.py#L19-L36)
- [routes/status.py](file://backend/routes/status.py#L26-L27)

**Section sources**
- [routes/status.py](file://backend/routes/status.py#L19-L36)
- [routes/status.py](file://backend/routes/status.py#L26-L27)

### Manual Rate Limit Checks for Pagination
- The GET /api/status endpoint applies a separate, higher rate limit and enforces safe pagination caps to prevent abuse

```mermaid
flowchart TD
Start(["Request Received"]) --> Check["Manual _check_request_limit('50/minute')"]
Check --> Allowed{"Allowed?"}
Allowed --> |No| Block["Return 429 Too Many Requests"]
Allowed --> |Yes| Cap["Cap limit/skip to safe values"]
Cap --> Query["Query DB with pagination"]
Query --> Return["Return paginated results"]
```

**Diagram sources**
- [routes/status.py](file://backend/routes/status.py#L39-L63)

**Section sources**
- [routes/status.py](file://backend/routes/status.py#L39-L63)

### IP-Based Rate Limiting and Key Functions
- The limiter uses the remote address as the key function, ensuring per-IP rate limiting
- This provides effective mitigation against single-client flooding and DDoS amplification

**Section sources**
- [server.py](file://backend/server.py#L5)
- [server.py](file://backend/server.py#L49-L54)

### Exception Handling for Exceeded Limits
- A dedicated exception handler converts rate limit violations into standardized responses
- This ensures consistent behavior when limits are exceeded

**Section sources**
- [server.py](file://backend/server.py#L72-L73)

### Security Headers Middleware
- Adds defensive headers to responses to reduce attack surface and improve resilience against certain web attacks

**Section sources**
- [server.py](file://backend/server.py#L94-L101)

## Dependency Analysis
The rate limiting system depends on:
- SlowAPI for rate limiting logic and storage abstraction
- Optional Redis for distributed storage across workers
- Environment configuration for enabling Redis-backed storage
- Route handlers for applying limits and handling exceptions

```mermaid
graph LR
Req["requirements.txt<br/>slowapi"] --> App["server.py"]
Env["config.py<br/>REDIS_URL"] --> App
App --> Lim["SlowAPI Limiter"]
Lim --> Redis["Redis (optional)"]
Lim --> Mem["In-Memory (fallback)"]
App --> Routes["routes/status.py"]
Routes --> Lim
App --> Health["/health"]
Health --> Lim
```

**Diagram sources**
- [requirements.txt](file://backend/requirements.txt#L21-L21)
- [config.py](file://backend/config.py#L24-L26)
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L71-L73)
- [routes/status.py](file://backend/routes/status.py#L1-L64)

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L21-L21)
- [config.py](file://backend/config.py#L24-L26)
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L71-L73)
- [routes/status.py](file://backend/routes/status.py#L1-L64)

## Performance Considerations
- Redis-backed storage scales across workers and reduces redundant in-memory counters, lowering memory pressure and improving accuracy under load
- In-memory fallback is lightweight but does not coordinate across workers; use Redis in production
- Decorator-based limits are efficient and applied early in the request lifecycle
- Manual checks allow precise control but require careful placement to avoid overhead on hot paths
- Health endpoint limits protect monitoring endpoints from being overwhelmed by scrapers or probes

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies:
- Missing Redis URL in environment:
  - Symptom: Limiter falls back to in-memory storage
  - Action: Set REDIS_URL in environment for production multi-worker deployments
  - Reference: [config.py](file://backend/config.py#L24-L26), [server.py](file://backend/server.py#L49-L54)
- Rate limit exceeded responses:
  - Symptom: 429 responses from endpoints
  - Action: Adjust limits per route or increase allowance; verify client IP attribution
  - References: [server.py](file://backend/server.py#L72-L73), [routes/status.py](file://backend/routes/status.py#L26-L27), [routes/status.py](file://backend/routes/status.py#L51-L52)
- Health endpoint returns 503:
  - Symptom: Database not initialized or ping fails
  - Action: Ensure database connectivity and initialization order
  - Reference: [server.py](file://backend/server.py#L108-L122)
- Testing coverage:
  - Health endpoint availability verified in tests
  - Reference: [tests/test_security.py](file://backend/tests/test_security.py#L33-L37)

**Section sources**
- [config.py](file://backend/config.py#L24-L26)
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L72-L73)
- [routes/status.py](file://backend/routes/status.py#L26-L27)
- [routes/status.py](file://backend/routes/status.py#L51-L52)
- [server.py](file://backend/server.py#L108-L122)
- [tests/test_security.py](file://backend/tests/test_security.py#L33-L37)

## Conclusion
The system leverages SlowAPI to provide robust, IP-based rate limiting with flexible enforcement patterns. Redis-backed storage enables reliable scaling across multiple workers, while in-memory fallback simplifies development and single-worker deployments. Decorator-based and manual checks offer comprehensive coverage for both simple and complex scenarios. Health endpoint limits protect monitoring infrastructure, and security headers add an additional protective layer. Proper environment configuration and thoughtful limit tuning ensure both protection and accommodation of legitimate traffic.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Configuration

- Enable Redis-backed rate limiting:
  - Set REDIS_URL in environment configuration
  - Reference: [config.py](file://backend/config.py#L24-L26), [server.py](file://backend/server.py#L49-L54)
- Decorator-based rate limit on a route:
  - Example: Apply a fixed limit to an endpoint
  - Reference: [server.py](file://backend/server.py#L104-L107)
- Manual rate limit check in a route:
  - Example: Insert a manual check with a custom limit
  - References: [routes/status.py](file://backend/routes/status.py#L26-L27), [routes/status.py](file://backend/routes/status.py#L51-L52)
- Safe pagination with rate limiting:
  - Example: Cap limit/skip and enforce a higher rate limit
  - Reference: [routes/status.py](file://backend/routes/status.py#L51-L52), [routes/status.py](file://backend/routes/status.py#L54-L56)
- Health endpoint protection:
  - Example: Enforce a strict limit on the health endpoint
  - Reference: [server.py](file://backend/server.py#L104-L107)

**Section sources**
- [config.py](file://backend/config.py#L24-L26)
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L104-L107)
- [routes/status.py](file://backend/routes/status.py#L26-L27)
- [routes/status.py](file://backend/routes/status.py#L51-L52)
- [routes/status.py](file://backend/routes/status.py#L54-L56)

### Monitoring Rate Limiting Effectiveness
- Observe 429 responses from endpoints to gauge hit rates
- Track logs for rate limit exceeded events
- Monitor health endpoint responses under load to validate protections
- Validate that legitimate traffic remains within configured allowances

[No sources needed since this section provides general guidance]

### Production Deployment Considerations
- Use Redis-backed storage for multi-worker deployments to ensure coordinated rate limiting
- Tune limits per endpoint based on expected traffic patterns and infrastructure capacity
- Ensure environment variables are properly set and validated
- Keep security headers enabled and review logs for anomalies

**Section sources**
- [config.py](file://backend/config.py#L24-L26)
- [server.py](file://backend/server.py#L49-L54)
- [server.py](file://backend/server.py#L94-L101)

### Scaling Across Multiple Workers
- Redis storage coordinates rate counters across workers
- In-memory fallback is unsuitable for multi-worker setups
- Ensure Redis connectivity and persistence for accurate enforcement

**Section sources**
- [config.py](file://backend/config.py#L24-L26)
- [server.py](file://backend/server.py#L49-L54)

### Preventing Rate Limit Bypass and Accommodating Legitimate Traffic
- Use IP-based keys to tie limits to clients; verify reverse proxy and CDN configurations if applicable
- Provide generous allowances for known good actors (e.g., internal monitoring, admin endpoints)
- Regularly review logs and adjust limits to balance protection and usability

[No sources needed since this section provides general guidance]