# FastAPI Application

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [status.py](file://backend/routes/status.py)
- [.env](file://backend/.env)
- [requirements.txt](file://backend/requirements.txt)
- [models.py](file://backend/models.py)
- [conftest.py](file://backend/tests/conftest.py)
- [init_db.py](file://backend/scripts/init_db.py)
- [ARCHITECTURE.md](file://docs/ARCHITECTURE.md)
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
This document explains the FastAPI application’s setup and configuration, focusing on application structure, lifespan management, middleware (including CORS and security headers), logging with structured JSON formatting, rate limiting with SlowAPI and Redis, modular router organization under an /api prefix, environment variable configuration, dependency management, and deployment considerations. It also covers practical examples such as application initialization, exception handling, and health check endpoints.

## Project Structure
The backend FastAPI application is organized around a small but complete structure:
- Application entrypoint and configuration live in server.py.
- Environment variables and database connection logic are centralized in config.py.
- Modular routers are placed under routes/, with status.py exposing health and status endpoints.
- Models define Pydantic data structures used by endpoints.
- Tests use an ASGI client fixture and mock database connections.
- A helper script initializes database indexes.

```mermaid
graph TB
A["server.py<br/>App, lifespan, middleware, routers"] --> B["routes/status.py<br/>Status endpoints"]
A --> C["config.py<br/>Env vars, DB, CORS, Redis"]
B --> D["models.py<br/>Pydantic models"]
E["tests/conftest.py<br/>ASGI test client, DB mocks"] --> A
F["scripts/init_db.py<br/>Indexes for status_checks"] --> C
G[".env<br/>Runtime configuration"] --> C
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)
- [models.py](file://backend/models.py#L1-L24)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [.env](file://backend/.env#L1-L3)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)
- [models.py](file://backend/models.py#L1-L24)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [.env](file://backend/.env#L1-L3)

## Core Components
- Application factory with lifespan: The app is created with a modern lifespan context manager that connects to MongoDB on startup and closes the connection on shutdown.
- Logging configuration: Structured JSON logging is enabled via an environment flag for production, with a custom JSON formatter and configurable log level.
- Rate limiting: SlowAPI is configured with Redis-backed storage in production and in-memory fallback for development. A global rate limiter is attached to app state and exception handlers are registered for rate limit exceptions.
- Middleware stack: CORS is configured securely with allow-listed origins, credentials, and headers. A custom security headers middleware adds defensive headers.
- Modular routing: An API router with /api prefix includes status endpoints.
- Health check: A GET /health endpoint pings the database and returns structured status.

Practical examples:
- Application initialization and lifespan: See [server.py](file://backend/server.py#L56-L69).
- Exception handling for rate limits: See [server.py](file://backend/server.py#L72-L73).
- Health check endpoint: See [server.py](file://backend/server.py#L104-L122).
- Modular router pattern: See [server.py](file://backend/server.py#L75-L80) and [status.py](file://backend/routes/status.py#L8-L15).

**Section sources**
- [server.py](file://backend/server.py#L15-L122)
- [status.py](file://backend/routes/status.py#L1-L49)

## Architecture Overview
The FastAPI application follows a layered architecture:
- Entry layer: server.py defines the ASGI app, lifespan, middleware, and routers.
- Configuration layer: config.py loads environment variables, validates required values, and manages the MongoDB connection pool.
- Domain layer: routes/status.py implements endpoints for status checks and exposes a root endpoint.
- Data layer: models.py defines Pydantic models for request/response validation.
- Infrastructure: tests/conftest.py provides an ASGI test client and DB mocks; scripts/init_db.py creates indexes.

```mermaid
graph TB
subgraph "Entry Layer"
S["server.py"]
end
subgraph "Configuration Layer"
CFG["config.py"]
ENV[".env"]
end
subgraph "Domain Layer"
R["routes/status.py"]
M["models.py"]
end
subgraph "Infrastructure"
T["tests/conftest.py"]
IDB["scripts/init_db.py"]
end
S --> R
S --> CFG
R --> M
CFG --> ENV
T --> S
IDB --> CFG
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L49)
- [models.py](file://backend/models.py#L1-L24)
- [conftest.py](file://backend/tests/conftest.py#L1-L40)
- [init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [.env](file://backend/.env#L1-L3)

## Detailed Component Analysis

### Application Setup and Lifespan Management
- Lifespan context manager coordinates startup and shutdown:
  - On startup: logs “Starting up” and connects to MongoDB.
  - On shutdown: logs “Shutting down” and closes the connection.
- The lifespan is attached to the FastAPI app instance.

```mermaid
sequenceDiagram
participant Uvicorn as "Uvicorn Server"
participant App as "FastAPI App"
participant DB as "Database"
Uvicorn->>App : "Startup"
App->>DB : "connect()"
DB-->>App : "Connected"
App-->>Uvicorn : "Ready"
Uvicorn->>App : "Shutdown"
App->>DB : "close()"
DB-->>App : "Closed"
App-->>Uvicorn : "Exit"
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L69)
- [config.py](file://backend/config.py#L32-L54)

**Section sources**
- [server.py](file://backend/server.py#L56-L69)
- [config.py](file://backend/config.py#L32-L54)

### Logging Configuration with Structured JSON
- Environment-driven logging:
  - LOG_LEVEL controls verbosity.
  - LOG_FORMAT can be set to json for production.
- JSONFormatter serializes logs to structured JSON with timestamp, level, logger name, message, and optional exception.
- BasicConfig applies the selected formatter to stdout.

```mermaid
flowchart TD
Start(["Process Start"]) --> ReadEnv["Read LOG_LEVEL and LOG_FORMAT"]
ReadEnv --> ChooseFmt{"LOG_FORMAT == 'json'?"}
ChooseFmt --> |Yes| UseJSON["Use JSONFormatter"]
ChooseFmt --> |No| UseText["Use Text Formatter"]
UseJSON --> ApplyCfg["Apply basicConfig with handler"]
UseText --> ApplyCfg
ApplyCfg --> Ready(["Logging Ready"])
```

**Diagram sources**
- [server.py](file://backend/server.py#L15-L43)

**Section sources**
- [server.py](file://backend/server.py#L15-L43)

### Rate Limiting with SlowAPI and Redis
- Global rate limiter:
  - If REDIS_URL is present, SlowAPI uses Redis for distributed counters across workers.
  - Otherwise, it falls back to in-memory storage (development).
- Exception handling:
  - RateLimitExceeded is mapped to a standard SlowAPI handler.
- Endpoint-level rate limits:
  - Routes in status.py demonstrate per-endpoint limits using the Limiter decorator.

```mermaid
flowchart TD
A["Startup"] --> B{"REDIS_URL set?"}
B --> |Yes| C["Limiter(storage_uri=REDIS_URL)"]
B --> |No| D["Limiter() in-memory"]
C --> E["Attach to app.state.limiter"]
D --> E
E --> F["Register RateLimitExceeded handler"]
F --> G["Endpoints can apply @limiter.limit(...)"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L45-L74)
- [status.py](file://backend/routes/status.py#L10-L11)

**Section sources**
- [server.py](file://backend/server.py#L45-L74)
- [status.py](file://backend/routes/status.py#L10-L11)

### Middleware Configuration (CORS and Security Headers)
- CORS:
  - Enabled with allow_credentials, allow_origins from environment, and allow_methods/allow_headers.
- Security headers:
  - Custom middleware sets X-Content-Type-Options, X-Frame-Options, and Referrer-Policy.

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App"
participant CORS as "CORSMiddleware"
participant Sec as "SecurityHeadersMiddleware"
Client->>App : "HTTP Request"
App->>CORS : "Validate origin/method/header"
CORS-->>App : "Allowed"
App->>Sec : "Dispatch request"
Sec-->>Client : "Response with security headers"
```

**Diagram sources**
- [server.py](file://backend/server.py#L82-L102)
- [config.py](file://backend/config.py#L20-L26)

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [config.py](file://backend/config.py#L20-L26)

### Modular Router Pattern with /api Prefix
- A dedicated API router is created with prefix="/api".
- The status router is included inside the API router.
- The API router is included in the main app.

```mermaid
graph LR
Main["FastAPI App"] --> API["APIRouter(/api)"]
API --> Status["status.router (/)"]
API --> StatusPost["status.router (/status)"]
API --> StatusGet["status.router (/status)"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L75-L80)
- [status.py](file://backend/routes/status.py#L8-L49)

**Section sources**
- [server.py](file://backend/server.py#L75-L80)
- [status.py](file://backend/routes/status.py#L8-L49)

### Health Check Endpoint
- Endpoint: GET /health
- Behavior:
  - Returns a “starting” status if the DB client is not initialized.
  - Pings the database; returns healthy if successful, unhealthy otherwise.
  - Applies a rate limit to prevent abuse.

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App"
participant DB as "Database"
Client->>App : "GET /health"
App->>DB : "Ping"
alt "DB connected"
DB-->>App : "OK"
App-->>Client : "{status : healthy}"
else "DB not ready or error"
DB-->>App : "Error"
App-->>Client : "{status : unhealthy}"
end
```

**Diagram sources**
- [server.py](file://backend/server.py#L104-L122)
- [config.py](file://backend/config.py#L32-L54)

**Section sources**
- [server.py](file://backend/server.py#L104-L122)
- [config.py](file://backend/config.py#L32-L54)

### Environment Variable Configuration and Dependency Management
- Environment variables loaded via python-dotenv:
  - MONGO_URL, DB_NAME, CORS_ORIGINS.
  - Optional REDIS_URL for SlowAPI storage.
- Dependencies pinned in requirements.txt include FastAPI, uvicorn, motor, python-dotenv, pydantic, bcrypt, slowapi, and others.

```mermaid
flowchart TD
EnvFile[".env"] --> Loader["dotenv.load_dotenv()"]
Loader --> Vars["MONGO_URL, DB_NAME, CORS_ORIGINS, REDIS_URL"]
Vars --> Config["config.py"]
Config --> App["server.py"]
```

**Diagram sources**
- [.env](file://backend/.env#L1-L3)
- [config.py](file://backend/config.py#L7-L26)
- [server.py](file://backend/server.py#L12)

**Section sources**
- [.env](file://backend/.env#L1-L3)
- [config.py](file://backend/config.py#L7-L26)
- [requirements.txt](file://backend/requirements.txt#L1-L22)

### Data Models and Validation
- StatusCheck and StatusCheckCreate define request/response shapes with validation and sanitization.
- Timestamps are managed with timezone-aware UTC values.
- Sanitization removes potentially unsafe characters.

```mermaid
classDiagram
class StatusCheck {
+string id
+string client_name
+datetime timestamp
}
class StatusCheckCreate {
+string client_name
+sanitize_client_name()
}
StatusCheckCreate --> StatusCheck : "creates validated object"
```

**Diagram sources**
- [models.py](file://backend/models.py#L6-L24)

**Section sources**
- [models.py](file://backend/models.py#L6-L24)

### Testing and Test Fixtures
- Tests use an ASGI transport client to hit endpoints without a real server process.
- Database lifecycle is mocked to avoid external dependencies during tests.

```mermaid
sequenceDiagram
participant PyTest as "pytest"
participant Fixture as "conftest.py"
participant App as "FastAPI App"
PyTest->>Fixture : "Setup"
Fixture->>App : "Create ASGI client"
PyTest->>App : "Send requests"
App-->>PyTest : "Responses"
PyTest->>Fixture : "Teardown"
```

**Diagram sources**
- [conftest.py](file://backend/tests/conftest.py#L10-L39)
- [server.py](file://backend/server.py#L1-L14)

**Section sources**
- [conftest.py](file://backend/tests/conftest.py#L10-L39)

### Database Initialization Script
- Creates indexes on the status_checks collection for timestamp sorting and pagination.
- Connects to MongoDB, performs index creation, and closes the connection.

```mermaid
flowchart TD
Start(["Run init_db.py"]) --> Connect["Connect to MongoDB"]
Connect --> CreateIdx["Create timestamp index"]
CreateIdx --> CreateCompound["Create compound index"]
CreateCompound --> Close["Close connection"]
Close --> End(["Done"])
```

**Diagram sources**
- [init_db.py](file://backend/scripts/init_db.py#L16-L40)
- [config.py](file://backend/config.py#L32-L54)

**Section sources**
- [init_db.py](file://backend/scripts/init_db.py#L16-L40)
- [config.py](file://backend/config.py#L32-L54)

## Dependency Analysis
- External libraries:
  - FastAPI and Starlette provide ASGI app and middleware.
  - SlowAPI provides rate limiting with Redis support.
  - Motor handles asynchronous MongoDB operations.
  - python-dotenv loads environment variables from .env.
- Internal dependencies:
  - server.py depends on config.py for DB and CORS configuration.
  - routes/status.py depends on config.py for DB access and on models.py for data validation.
  - tests/conftest.py depends on server.py for the ASGI app.

```mermaid
graph LR
S["server.py"] --> CFG["config.py"]
S --> RT["routes/status.py"]
RT --> M["models.py"]
T["tests/conftest.py"] --> S
IDB["scripts/init_db.py"] --> CFG
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L14)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L7)
- [models.py](file://backend/models.py#L1-L24)
- [conftest.py](file://backend/tests/conftest.py#L10-L11)
- [init_db.py](file://backend/scripts/init_db.py#L11-L11)

**Section sources**
- [server.py](file://backend/server.py#L1-L14)
- [config.py](file://backend/config.py#L1-L57)
- [status.py](file://backend/routes/status.py#L1-L7)
- [models.py](file://backend/models.py#L1-L24)
- [conftest.py](file://backend/tests/conftest.py#L10-L11)
- [init_db.py](file://backend/scripts/init_db.py#L11-L11)

## Performance Considerations
- MongoDB connection pooling:
  - Max pool size, min pool size, idle timeout, and server selection timeout are tuned for concurrency and responsiveness.
- Indexing:
  - Timestamp indexes improve sorting and pagination performance for status checks.
- Logging:
  - Structured JSON logging is suitable for production observability and log aggregation.
- Rate limiting:
  - Redis-backed storage ensures consistent limits across multiple workers.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Missing environment variables:
  - The config module raises a runtime error if required variables are missing. Ensure MONGO_URL, DB_NAME, and CORS_ORIGINS are set.
- Database connectivity:
  - The health endpoint returns a 503 when the DB client is not initialized or when the ping fails. Check MONGO_URL and network access.
- Rate limiting:
  - If REDIS_URL is not set, SlowAPI falls back to in-memory storage. For multi-worker deployments, configure REDIS_URL.
- CORS errors:
  - Confirm that the origin making requests is included in CORS_ORIGINS.

**Section sources**
- [config.py](file://backend/config.py#L12-L17)
- [server.py](file://backend/server.py#L104-L122)
- [server.py](file://backend/server.py#L49-L54)
- [config.py](file://backend/config.py#L20-L26)

## Conclusion
The FastAPI application is structured for reliability and scalability:
- Modern lifespan management ensures proper DB lifecycle handling.
- Structured logging supports production monitoring.
- SlowAPI with Redis enables robust rate limiting across workers.
- Secure middleware and environment-driven configuration improve safety and portability.
- Modular routers and clear separation of concerns simplify maintenance and testing.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Environment Variables Reference
- MONGO_URL: MongoDB connection URI.
- DB_NAME: Target database name.
- CORS_ORIGINS: Comma-separated list of allowed origins.
- REDIS_URL: Optional Redis URI for SlowAPI storage.
- LOG_LEVEL: Logging verbosity (e.g., INFO, WARNING).
- LOG_FORMAT: Set to json for structured JSON logs in production.

**Section sources**
- [.env](file://backend/.env#L1-L3)
- [config.py](file://backend/config.py#L12-L26)
- [server.py](file://backend/server.py#L15-L17)

### Deployment Considerations
- Containerization:
  - Use a Python runtime image and install dependencies from requirements.txt.
- Secrets:
  - Provide environment variables via deployment platform secrets or config maps.
- Database:
  - Ensure MongoDB is reachable and credentials are correct.
- Rate limiting:
  - Provision a Redis instance and set REDIS_URL for production.
- Observability:
  - Enable LOG_FORMAT=json and forward logs to your platform’s logging backend.

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L1-L22)
- [config.py](file://backend/config.py#L24-L26)
- [server.py](file://backend/server.py#L15-L17)
- [ARCHITECTURE.md](file://docs/ARCHITECTURE.md#L27-L29)