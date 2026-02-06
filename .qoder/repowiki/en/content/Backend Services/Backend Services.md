# Backend Services

<cite>
**Referenced Files in This Document**
- [server.py](file://backend/server.py)
- [config.py](file://backend/config.py)
- [models.py](file://backend/models.py)
- [routes/status.py](file://backend/routes/status.py)
- [.env](file://backend/.env)
- [scripts/init_db.py](file://backend/scripts/init_db.py)
- [tests/conftest.py](file://backend/tests/conftest.py)
- [tests/test_security.py](file://backend/tests/test_security.py)
- [requirements.txt](file://backend/requirements.txt)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md)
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
This document describes the backend services built with FastAPI. It covers application structure, middleware configuration, security implementation (CORS and rate limiting), API endpoint design, request/response handling, error management, database integration with MongoDB using Pydantic models, connection management, query optimization, authentication considerations, input validation, data serialization patterns, practical API usage examples, deployment configuration, environment management, monitoring setup, security considerations, performance optimization, and scalability planning.

## Project Structure
The backend is organized around a FastAPI application with modular routing, environment-driven configuration, and Pydantic models for data validation and serialization. Database connectivity is handled via Motor (async MongoDB driver), and rate limiting is enforced using SlowAPI. Tests are written with pytest and HTTPX against an ASGI client.

```mermaid
graph TB
subgraph "FastAPI Application"
A["server.py<br/>App factory, lifespan, middleware, routers"]
B["routes/status.py<br/>API endpoints"]
C["models.py<br/>Pydantic models"]
D["config.py<br/>Environment + DB client"]
E[".env<br/>Runtime configuration"]
F["scripts/init_db.py<br/>Indexes and setup"]
end
subgraph "Testing"
T1["tests/conftest.py<br/>Fixtures and DB mocks"]
T2["tests/test_security.py<br/>CORS + validation + health"]
end
A --> B
A --> D
B --> C
D --> E
F --> D
T1 --> A
T2 --> A
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [routes/status.py](file://backend/routes/status.py#L1-L49)
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L1-L57)
- [.env](file://backend/.env#L1-L3)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [routes/status.py](file://backend/routes/status.py#L1-L49)
- [.env](file://backend/.env#L1-L3)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

## Core Components
- FastAPI application with lifespan for startup/shutdown hooks
- Router-based endpoint organization under /api
- Structured logging with JSON formatter for production
- CORS middleware with allow-listed origins
- Security headers middleware (X-Content-Type-Options, X-Frame-Options, Referrer-Policy)
- Rate limiting via SlowAPI with Redis-backed storage option
- MongoDB integration via Motor with connection pooling and index setup
- Pydantic models for request validation and response serialization
- Health check endpoint with database connectivity verification

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [routes/status.py](file://backend/routes/status.py#L1-L49)

## Architecture Overview
The backend follows a layered architecture:
- Application layer: FastAPI app, routers, and endpoints
- Middleware layer: Logging, CORS, security headers, rate limiting
- Domain layer: Pydantic models for data representation
- Persistence layer: Motor client managing async MongoDB operations
- Configuration layer: Environment variables and DB connection management

```mermaid
graph TB
Client["Client (Frontend)"] --> API["FastAPI App (/api/*)"]
API --> MW1["Logging Middleware"]
API --> MW2["CORS Middleware"]
API --> MW3["Security Headers Middleware"]
API --> RL["Rate Limiter (SlowAPI)"]
API --> Router["Routes (status)"]
Router --> Models["Pydantic Models"]
Router --> DB["Motor Client (MongoDB)"]
DB --> Mongo["MongoDB"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L68-L102)
- [routes/status.py](file://backend/routes/status.py#L1-L49)
- [config.py](file://backend/config.py#L28-L56)

## Detailed Component Analysis

### Application Factory and Lifecycle
- Lifespan manager connects to MongoDB on startup and closes the connection on shutdown
- JSON logging formatter is applied conditionally based on LOG_LEVEL and LOG_FORMAT environment variables
- Health endpoint validates database availability

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App"
participant DB as "MongoDB"
participant RL as "Rate Limiter"
Client->>App : GET /health
App->>RL : Apply rate limit
RL-->>App : Allowed
App->>DB : ping
DB-->>App : OK/Err
App-->>Client : 200/503 with status
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L66)
- [server.py](file://backend/server.py#L104-L122)

**Section sources**
- [server.py](file://backend/server.py#L15-L43)
- [server.py](file://backend/server.py#L56-L66)
- [server.py](file://backend/server.py#L104-L122)

### Middleware Configuration
- CORS: Credentials allowed, specific methods and headers permitted, origins from environment
- Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy injected on every response
- Rate limiting: Global and per-endpoint limits; Redis-backed in production, in-memory fallback

```mermaid
flowchart TD
Start(["Incoming Request"]) --> CORS["CORS Check"]
CORS --> |Allowed| Sec["Security Headers Inject"]
CORS --> |Blocked| Deny["403/No Access"]
Sec --> RL["Apply Rate Limit"]
RL --> |Exceeded| TooMany["429 Rate Limited"]
RL --> |OK| Route["Dispatch to Endpoint"]
Route --> End(["Response"])
```

**Diagram sources**
- [server.py](file://backend/server.py#L82-L102)
- [server.py](file://backend/server.py#L45-L54)

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [server.py](file://backend/server.py#L45-L54)

### API Endpoint Design and Request/Response Handling
Endpoints are grouped under /api with a dedicated router. Responses leverage Pydantic’s automatic serialization and validation.

```mermaid
sequenceDiagram
participant FE as "Frontend"
participant API as "FastAPI Router"
participant Model as "Pydantic Model"
participant DB as "MongoDB Collection"
FE->>API : POST /api/status
API->>Model : Validate input (StatusCheckCreate)
Model-->>API : Validated model instance
API->>DB : Insert document
DB-->>API : Acknowledgement
API-->>FE : 200 with StatusCheck JSON
```

**Diagram sources**
- [routes/status.py](file://backend/routes/status.py#L17-L28)
- [models.py](file://backend/models.py#L13-L24)

**Section sources**
- [routes/status.py](file://backend/routes/status.py#L13-L47)
- [models.py](file://backend/models.py#L6-L24)

### Error Management Strategies
- Health endpoint returns structured JSON with status and database connectivity
- Rate limit exceptions are handled centrally with a dedicated handler
- Validation errors (Pydantic) produce 422 responses automatically
- CORS preflight OPTIONS requests validated in tests

```mermaid
flowchart TD
A["Request Received"] --> B{"Validation OK?"}
B --> |No| E422["422 Unprocessable Entity"]
B --> |Yes| C{"Rate Limit OK?"}
C --> |No| E429["429 Too Many Requests"]
C --> |Yes| D["Business Logic"]
D --> F{"DB OK?"}
F --> |No| E503["503 Service Unavailable"]
F --> |Yes| OK["200/201 Response"]
```

**Diagram sources**
- [server.py](file://backend/server.py#L104-L122)
- [server.py](file://backend/server.py#L72-L73)
- [routes/status.py](file://backend/routes/status.py#L17-L28)

**Section sources**
- [server.py](file://backend/server.py#L104-L122)
- [server.py](file://backend/server.py#L72-L73)
- [routes/status.py](file://backend/routes/status.py#L17-L28)

### Database Integration with MongoDB and Pydantic
- AsyncIOMotorClient configured with connection pooling and timeouts
- Index creation script sets ascending and descending timestamp indexes for efficient sorting and pagination
- Pydantic models define shape, constraints, and serialization behavior; extra fields ignored for MongoDB _id compatibility

```mermaid
classDiagram
class Database {
+client AsyncIOMotorClient
+db
+connect()
+close()
}
class StatusCheck {
+id : string
+client_name : string
+timestamp : datetime
}
class StatusCheckCreate {
+client_name : string
+sanitize_client_name()
}
Database --> StatusCheck : "insert_one()"
StatusCheckCreate --> StatusCheck : "model_dump() -> insert"
```

**Diagram sources**
- [config.py](file://backend/config.py#L28-L56)
- [models.py](file://backend/models.py#L6-L24)
- [routes/status.py](file://backend/routes/status.py#L17-L28)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L22-L32)

**Section sources**
- [config.py](file://backend/config.py#L28-L56)
- [models.py](file://backend/models.py#L6-L24)
- [routes/status.py](file://backend/routes/status.py#L17-L47)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L16-L40)

### Authentication Methods and Authorization
- No authentication middleware is present in the current implementation
- Authorization patterns are not implemented; endpoints operate without requiring credentials
- Recommendations for future enhancement include JWT/OIDC integration and RBAC

[No sources needed since this section provides general guidance]

### Input Validation and Data Serialization Patterns
- Pydantic models enforce field presence, length, and custom sanitization
- Automatic serialization/deserialization with model_dump() and response_model annotations
- Extra fields ignored to align with MongoDB document structure

**Section sources**
- [models.py](file://backend/models.py#L13-L24)
- [routes/status.py](file://backend/routes/status.py#L17-L47)

### Practical API Usage Examples
- Root endpoint: GET /api/
- Create status check: POST /api/status with JSON payload containing client_name
- List status checks: GET /api/status with optional query parameters limit and skip
- Health check: GET /health (rate-limited)

Example request/response shapes are defined by Pydantic models and returned as JSON.

**Section sources**
- [routes/status.py](file://backend/routes/status.py#L13-L47)
- [models.py](file://backend/models.py#L6-L24)
- [server.py](file://backend/server.py#L104-L122)

### Integration Patterns with the Frontend
- Frontend communicates with /api endpoints
- CORS is configured to allow trusted origins from environment variables
- Testing verifies CORS preflight behavior and input validation

**Section sources**
- [server.py](file://backend/server.py#L82-L89)
- [tests/test_security.py](file://backend/tests/test_security.py#L10-L17)
- [.env](file://backend/.env#L1-L3)

## Dependency Analysis
External dependencies include FastAPI, Uvicorn, Motor, Pydantic, python-dotenv, bcrypt, PyJWT, passlib, slowapi, and testing libraries.

```mermaid
graph LR
A["FastAPI"] --- B["Uvicorn"]
A --- C["SlowAPI"]
A --- D["Pydantic"]
A --- E["Starlette (CORS, BaseHTTPMiddleware)"]
A --- F["Motor (AsyncIOMotorClient)"]
F --- G["MongoDB"]
D --- H["Python-dotenv"]
A --- I["python-multipart"]
```

**Diagram sources**
- [requirements.txt](file://backend/requirements.txt#L1-L22)

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L1-L22)

## Performance Considerations
- Connection pooling: Motor client configured with maxPoolSize and minPoolSize
- Indexing: Timestamp indexes created for efficient sorting and pagination
- Pagination caps: Enforced at the application level to prevent abuse
- Logging: Structured JSON logging suitable for production observability
- Rate limiting: Redis-backed for multi-worker deployments; in-memory fallback otherwise

**Section sources**
- [config.py](file://backend/config.py#L32-L48)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L22-L32)
- [routes/status.py](file://backend/routes/status.py#L38-L40)
- [server.py](file://backend/server.py#L15-L43)
- [server.py](file://backend/server.py#L49-L54)

## Troubleshooting Guide
Common issues and remedies:
- Missing environment variables: The configuration enforces required keys and raises runtime errors if missing
- Database connectivity failures: Health endpoint reports 503 when ping fails; verify MONGO_URL and DB_NAME
- CORS preflight failures: Confirm Origin header matches CORS_ORIGINS
- Rate limit exceeded: Reduce request frequency or adjust limits; ensure Redis is configured for production
- Validation errors: Ensure client_name is present and within length constraints

**Section sources**
- [config.py](file://backend/config.py#L12-L17)
- [server.py](file://backend/server.py#L104-L122)
- [tests/test_security.py](file://backend/tests/test_security.py#L10-L37)

## Conclusion
The backend provides a solid foundation with FastAPI, robust middleware, secure defaults, and scalable database integration. It emphasizes correctness through Pydantic validation, structured logging, and rate limiting. Future enhancements should focus on authentication, authorization, and comprehensive monitoring.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Deployment Configuration and Environment Management
- Environment variables are loaded from .env and validated at startup
- CORS origins are configurable via environment
- Health endpoint supports operational checks
- Production-grade logging with JSON formatter

**Section sources**
- [.env](file://backend/.env#L1-L3)
- [config.py](file://backend/config.py#L7-L17)
- [server.py](file://backend/server.py#L15-L43)
- [server.py](file://backend/server.py#L82-L89)

### Monitoring Setup
- Health endpoint provides readiness/liveness signals
- Structured JSON logs support centralized log aggregation
- Consider adding metrics endpoints and tracing for deeper observability

**Section sources**
- [server.py](file://backend/server.py#L104-L122)
- [server.py](file://backend/server.py#L19-L30)

### Security Considerations
- CORS and security headers are configured at the application level
- Additional server-level security headers are documented for production
- Rate limiting protects against abuse
- Input validation prevents injection-like scenarios

**Section sources**
- [server.py](file://backend/server.py#L82-L102)
- [SECURITY_HEADERS.md](file://docs/SECURITY_HEADERS.md#L1-L154)
- [models.py](file://backend/models.py#L16-L23)

### Scalability Planning
- Use Redis-backed rate limiting for multi-worker deployments
- Maintain capped pagination parameters to protect queries
- Monitor database performance and adjust indexes as usage grows

**Section sources**
- [server.py](file://backend/server.py#L49-L54)
- [routes/status.py](file://backend/routes/status.py#L38-L40)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L22-L32)