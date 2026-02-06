# API Endpoints

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [status.py](file://backend/routes/status.py)
- [models.py](file://backend/models.py)
- [config.py](file://backend/config.py)
- [conftest.py](file://backend/tests/conftest.py)
- [test_security.py](file://backend/tests/test_security.py)
- [.env](file://backend/.env)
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
9. [Conclusion](#conroduction)
10. [Appendices](#appendices)

## Introduction
This document provides comprehensive API documentation for the backend endpoints focused on status checks and health monitoring. It covers HTTP methods, URL patterns, request/response schemas, authentication, rate limiting, parameter validation, and error handling. It also includes practical usage examples, integration guidance for frontend applications, and performance considerations.

## Project Structure
The backend is built with FastAPI and uses Motor for asynchronous MongoDB access. The application exposes:
- A health check endpoint at the root path for service availability and database connectivity.
- A status check API under the /api prefix with endpoints for creating and retrieving status entries.

```mermaid
graph TB
Client["Client Application"] --> FastAPI["FastAPI App"]
FastAPI --> RouterAPI["API Router (/api)"]
RouterAPI --> StatusRouter["Status Router (/api/status)"]
StatusRouter --> CreateStatus["POST /api/status"]
StatusRouter --> GetStatus["GET /api/status"]
FastAPI --> Health["GET /health"]
FastAPI --> Limiter["Rate Limiter"]
FastAPI --> Security["Security Headers Middleware"]
FastAPI --> CORS["CORS Middleware"]
StatusRouter --> Models["Pydantic Models"]
StatusRouter --> DB["MongoDB via Motor"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L68-L81)
- [status.py](file://backend/routes/status.py#L14-L63)
- [models.py](file://backend/models.py#L6-L24)
- [config.py](file://backend/config.py#L28-L56)

**Section sources**
- [server.py](file://backend/server.py#L68-L102)
- [status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)

## Core Components
- Health Endpoint: Validates service and database connectivity with rate limiting.
- Status Check API: Provides endpoints to create and retrieve status entries with rate limiting and input validation.
- Rate Limiting: Shared limiter configured with Redis support for production deployments.
- Security: CORS and security headers middleware.
- Data Validation: Pydantic models with field validators and sanitization.

**Section sources**
- [server.py](file://backend/server.py#L45-L73)
- [server.py](file://backend/server.py#L104-L122)
- [status.py](file://backend/routes/status.py#L19-L63)
- [models.py](file://backend/models.py#L6-L24)

## Architecture Overview
The application initializes a lifespan manager for startup/shutdown tasks, attaches a shared rate limiter to app state, and mounts routers with a /api prefix. The health endpoint is mounted at the root path and performs a ping command against the MongoDB admin interface. The status endpoints operate on the /api/status route with rate limits enforced per endpoint.

```mermaid
sequenceDiagram
participant C as "Client"
participant A as "FastAPI App"
participant L as "Rate Limiter"
participant S as "Status Router"
participant D as "MongoDB"
C->>A : GET /health
A->>L : Apply rate limit ("100/minute")
A->>D : Ping admin command
D-->>A : Connection status
A-->>C : Health response
C->>A : POST /api/status
A->>L : Apply rate limit ("10/minute")
A->>S : Validate input (Pydantic)
S->>D : Insert status check
D-->>S : Insert result
S-->>A : StatusCheck object
A-->>C : Created response
C->>A : GET /api/status?limit=50&skip=0
A->>L : Apply rate limit ("50/minute")
A->>S : Paginate and cap parameters
S->>D : Query with sort and pagination
D-->>S : Results
S-->>A : List of StatusCheck
A-->>C : Paginated response
```

**Diagram sources**
- [server.py](file://backend/server.py#L104-L122)
- [status.py](file://backend/routes/status.py#L19-L63)
- [models.py](file://backend/models.py#L6-L24)
- [config.py](file://backend/config.py#L28-L56)

## Detailed Component Analysis

### Health Check Endpoint
- Method: GET
- URL Pattern: /
- Purpose: Validates API and database connectivity.
- Rate Limiting: Enforced via decorator with a fixed limit of 100 requests per minute.
- Authentication: No authentication required.
- Response Formats:
  - Healthy: Returns a JSON object indicating healthy status and database connectivity.
  - Unhealthy: Returns a JSON object indicating unhealthy status and database disconnection.
  - Starting: Returns a JSON object indicating the database client is not initialized.
- Error Handling:
  - On database ping failure, logs the error and returns a 503 status with unhealthy details.
  - Graceful handling when the database client is not initialized.

Practical Example:
- curl -i http://localhost:8000/health

**Section sources**
- [server.py](file://backend/server.py#L104-L122)

### Status Check API

#### POST /api/status
- Method: POST
- URL Pattern: /api/status
- Purpose: Creates a new status check entry.
- Rate Limiting: Enforced via dependency with a fixed limit of 10 requests per minute.
- Authentication: No authentication required.
- Request Schema (JSON):
  - client_name: string, required, min length 1, max length 100, sanitized to remove potentially unsafe characters.
- Response Schema (JSON):
  - id: string (UUID)
  - client_name: string
  - timestamp: datetime (UTC)
- Parameter Validation:
  - client_name is validated by Pydantic with length constraints and sanitized via a validator that removes injection characters and trims whitespace.
- Data Serialization:
  - Pydantic models serialize automatically; MongoDB driver handles datetime serialization.
- Error Handling:
  - Validation errors return 422 Unprocessable Entity.
  - Rate limit exceeded returns 429 Too Many Requests via the shared limiter.
  - Database insertion errors propagate to the caller.

Practical Example:
- curl -i -X POST http://localhost:8000/api/status -H "Content-Type: application/json" -d '{"client_name":"Example Client"}'

**Section sources**
- [status.py](file://backend/routes/status.py#L19-L36)
- [models.py](file://backend/models.py#L13-L24)

#### GET /api/status
- Method: GET
- URL Pattern: /api/status
- Purpose: Retrieves status checks with pagination.
- Rate Limiting: Enforced via dependency with a fixed limit of 50 requests per minute.
- Authentication: No authentication required.
- Query Parameters:
  - limit: integer, default 50, max 100
  - skip: integer, default 0, max 10000
- Response Schema (JSON Array):
  - Elements include id, client_name, timestamp.
- Parameter Validation and Sanitization:
  - Limits and skips are capped to prevent abuse.
  - MongoDB projection excludes internal identifiers.
- Data Serialization:
  - Results are sorted by timestamp descending and paginated.
- Error Handling:
  - Validation errors return 422 Unprocessable Entity.
  - Rate limit exceeded returns 429 Too Many Requests via the shared limiter.

Practical Example:
- curl -i "http://localhost:8000/api/status?limit=50&skip=0"

**Section sources**
- [status.py](file://backend/routes/status.py#L39-L63)

### Endpoint Routing Pattern
- Root API Router: Mounted with a /api prefix.
- Status Router: Includes two endpoints under /api/status.
- Health Endpoint: Mounted at the root path.

```mermaid
graph LR
Root["App"] --> Prefix["Router: /api"]
Prefix --> Status["Router: /status"]
Status --> Post["POST /status"]
Status --> Get["GET /status"]
Root --> Health["GET /health"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L75-L81)
- [status.py](file://backend/routes/status.py#L14-L63)

**Section sources**
- [server.py](file://backend/server.py#L75-L81)
- [status.py](file://backend/routes/status.py#L14-L63)

### Rate Limiting Implementation
- Shared Limiter: Attached to app state and reused across endpoints.
- Key Function: Remote address-based keying to differentiate clients.
- Storage:
  - Redis storage in production for multi-worker deployments.
  - In-memory fallback for development.
- Limits:
  - POST /api/status: 10 per minute.
  - GET /api/status: 50 per minute.
  - GET /health: 100 per minute.
- Protection Against Abuse:
  - Fixed-rate enforcement per IP address.
  - Centralized exception handler for rate limit exceeded responses.

```mermaid
flowchart TD
Start(["Incoming Request"]) --> CheckKey["Generate Key (Remote Address)"]
CheckKey --> CheckLimits{"Within Limits?"}
CheckLimits --> |No| Reject["Return 429 Too Many Requests"]
CheckLimits --> |Yes| Process["Process Request"]
Process --> Persist["Persist Data (if applicable)"]
Persist --> Done(["Return Response"])
Reject --> Done
```

**Diagram sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L23-L27)
- [status.py](file://backend/routes/status.py#L44-L52)

**Section sources**
- [server.py](file://backend/server.py#L45-L73)
- [status.py](file://backend/routes/status.py#L23-L27)
- [status.py](file://backend/routes/status.py#L44-L52)

### Data Validation and Serialization
- Pydantic Models:
  - StatusCheck: Defines fields and UTC timestamp generation.
  - StatusCheckCreate: Validates client_name with length constraints and sanitizes input.
- Field Validator:
  - Removes potentially unsafe characters and enforces non-empty sanitized values.
- Serialization:
  - Pydantic model dumping integrates with MongoDB driver serialization.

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
StatusCheckCreate --> StatusCheck : "creates"
```

**Diagram sources**
- [models.py](file://backend/models.py#L6-L24)

**Section sources**
- [models.py](file://backend/models.py#L6-L24)

### Security and Middleware
- CORS: Configured with allowed origins and headers.
- Security Headers: Adds X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.
- Rate Limit Exceeded Handler: Centralized handling for rate limit violations.

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [server.py](file://backend/server.py#L72-L73)

## Dependency Analysis
- External Dependencies:
  - FastAPI, Uvicorn, Motor, Pydantic, SlowAPI, python-dotenv.
- Internal Dependencies:
  - server.py depends on config.py for database and CORS configuration.
  - status.py depends on models.py for data schemas and config.py for database access.
  - Tests depend on server.py and config.py to mock database connections.

```mermaid
graph TB
Server["server.py"] --> Config["config.py"]
Server --> Status["routes/status.py"]
Status --> Models["models.py"]
Tests["tests/*"] --> Server
Tests --> Config
Requirements["requirements.txt"] --> Server
Requirements --> Status
Requirements --> Models
```

**Diagram sources**
- [server.py](file://backend/server.py#L12-L13)
- [status.py](file://backend/routes/status.py#L1-L6)
- [models.py](file://backend/models.py#L1-L5)
- [requirements.txt](file://backend/requirements.txt#L1-L22)

**Section sources**
- [server.py](file://backend/server.py#L12-L13)
- [status.py](file://backend/routes/status.py#L1-L6)
- [models.py](file://backend/models.py#L1-L5)
- [requirements.txt](file://backend/requirements.txt#L1-L22)

## Performance Considerations
- Database Connection Pooling: MongoDB client configured with connection pool sizes suitable for concurrent requests.
- Pagination: GET /api/status caps limit and skip to prevent excessive loads.
- Rate Limiting: Prevents resource exhaustion and ensures fair usage across clients.
- Logging: Structured JSON logging in production environments for observability.
- Redis Storage: Prefer Redis-backed rate limiting for multi-worker deployments to maintain consistent limits.

**Section sources**
- [config.py](file://backend/config.py#L32-L48)
- [status.py](file://backend/routes/status.py#L54-L56)
- [server.py](file://backend/server.py#L15-L43)
- [server.py](file://backend/server.py#L49-L54)

## Troubleshooting Guide
- Health Endpoint Issues:
  - If the database client is uninitialized, the health endpoint returns a starting status. Ensure the application lifecycle connects to the database during startup.
  - Database ping failures result in an unhealthy status; verify network connectivity and credentials.
- Rate Limit Exceeded:
  - Clients receive 429 responses when exceeding limits. Adjust client-side retry logic and reduce request frequency.
- Input Validation Errors:
  - Empty or overly long client_name values cause 422 responses. Ensure client_name meets length constraints and does not contain invalid characters.
- CORS Errors:
  - Verify allowed origins in environment configuration match the requesting origin.

**Section sources**
- [server.py](file://backend/server.py#L104-L122)
- [status.py](file://backend/routes/status.py#L25-L27)
- [status.py](file://backend/routes/status.py#L51-L52)
- [models.py](file://backend/models.py#L16-L23)
- [conftest.py](file://backend/tests/conftest.py#L14-L34)
- [test_security.py](file://backend/tests/test_security.py#L10-L37)

## Conclusion
The backend provides robust status check and health monitoring endpoints with strong validation, rate limiting, and security measures. The design supports scalable deployment with Redis-backed rate limiting and structured logging. Frontend applications can integrate seamlessly using the documented endpoints and schemas.

## Appendices

### Environment Variables
- MONGO_URL: MongoDB connection string.
- DB_NAME: Database name.
- CORS_ORIGINS: Comma-separated list of allowed origins.
- REDIS_URL: Optional Redis URL for rate limiting storage.

**Section sources**
- [.env](file://backend/.env#L1-L3)
- [config.py](file://backend/config.py#L20-L26)

### Testing Notes
- Tests mock database connections to avoid external dependencies during CI runs.
- Health endpoint tests tolerate 200 or 503 responses depending on DB initialization state.

**Section sources**
- [conftest.py](file://backend/tests/conftest.py#L14-L34)
- [test_security.py](file://backend/tests/test_security.py#L32-L37)