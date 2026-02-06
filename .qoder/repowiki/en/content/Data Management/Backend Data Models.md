# Backend Data Models

<cite>
**Referenced Files in This Document**
- [models.py](file://backend/models.py)
- [config.py](file://backend/config.py)
- [server.py](file://backend/server.py)
- [routes/status.py](file://backend/routes/status.py)
- [scripts/init_db.py](file://backend/scripts/init_db.py)
- [.env](file://backend/.env)
- [requirements.txt](file://backend/requirements.txt)
- [tests/conftest.py](file://backend/tests/conftest.py)
- [tests/test_security.py](file://backend/tests/test_security.py)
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
This document focuses on the backend data models and MongoDB integration for the portfolio project. It explains the Pydantic models used for validation and serialization, the MongoDB configuration and connection lifecycle, and the database interaction patterns. It also covers data model relationships, field definitions, validation rules, and practical examples of CRUD operations and querying. Finally, it documents security considerations, connection pooling, error handling, and guidelines for extending the data models and maintaining consistency across the stack.

## Project Structure
The backend is organized around a small set of cohesive modules:
- Data models: Pydantic models for validation and serialization
- Configuration: MongoDB connection management and environment loading
- Server: FastAPI application bootstrap, middleware, and routing
- Routes: API endpoints for status checks
- Scripts: Database initialization and indexing
- Tests: Environment fixtures and security validation tests

```mermaid
graph TB
subgraph "Backend"
M["models.py<br/>Pydantic models"]
C["config.py<br/>MongoDB config & connection"]
S["server.py<br/>FastAPI app & middleware"]
R["routes/status.py<br/>Status endpoints"]
INIT["scripts/init_db.py<br/>Indexes & setup"]
ENV[".env<br/>Environment variables"]
REQ["requirements.txt<br/>Dependencies"]
T1["tests/conftest.py<br/>Test fixtures"]
T2["tests/test_security.py<br/>Validation & CORS tests"]
end
S --> R
S --> C
R --> M
R --> C
INIT --> C
S --> ENV
C --> ENV
REQ --> S
REQ --> C
REQ --> R
T1 --> S
T2 --> S
```

**Diagram sources**
- [server.py](file://backend/server.py#L1-L122)
- [routes/status.py](file://backend/routes/status.py#L1-L64)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [.env](file://backend/.env#L1-L3)
- [requirements.txt](file://backend/requirements.txt#L1-L22)
- [tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [routes/status.py](file://backend/routes/status.py#L1-L64)
- [config.py](file://backend/config.py#L1-L57)
- [models.py](file://backend/models.py#L1-L24)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L1-L44)
- [.env](file://backend/.env#L1-L3)
- [requirements.txt](file://backend/requirements.txt#L1-L22)
- [tests/conftest.py](file://backend/tests/conftest.py#L1-L40)
- [tests/test_security.py](file://backend/tests/test_security.py#L1-L38)

## Core Components
- Pydantic models define the shape, validation, and serialization rules for data exchanged with the database and API.
- MongoDB configuration encapsulates connection creation, pooling, and health checks.
- FastAPI server manages lifecycle events, middleware, routing, and rate limiting.
- Routes implement CRUD-like operations against the status_checks collection.
- Initialization script sets up indexes for efficient querying.

Key responsibilities:
- Validation: Pydantic models enforce field constraints and sanitize inputs.
- Persistence: Motor (async MongoDB driver) persists and retrieves documents.
- API: FastAPI serializes Pydantic models to JSON responses.
- Security: CORS, rate limiting, and security headers protect the service.
- Observability: Structured logging and health checks support monitoring.

**Section sources**
- [models.py](file://backend/models.py#L1-L24)
- [config.py](file://backend/config.py#L28-L57)
- [server.py](file://backend/server.py#L1-L122)
- [routes/status.py](file://backend/routes/status.py#L1-L64)
- [scripts/init_db.py](file://backend/scripts/init_db.py#L16-L41)

## Architecture Overview
The backend follows a layered architecture:
- Application layer: FastAPI app and routers
- Domain layer: Pydantic models for data contracts
- Persistence layer: Motor client and MongoDB collection operations
- Infrastructure: Environment configuration, logging, and middleware

```mermaid
graph TB
Client["Client"]
FA["FastAPI App<br/>server.py"]
Router["Status Router<br/>routes/status.py"]
Model["Pydantic Models<br/>models.py"]
DBLayer["Database Layer<br/>config.py"]
Mongo["MongoDB"]
Client --> FA
FA --> Router
Router --> Model
Router --> DBLayer
DBLayer --> Mongo
```

**Diagram sources**
- [server.py](file://backend/server.py#L68-L81)
- [routes/status.py](file://backend/routes/status.py#L1-L64)
- [models.py](file://backend/models.py#L6-L24)
- [config.py](file://backend/config.py#L28-L57)

## Detailed Component Analysis

### Pydantic Models: StatusCheck and StatusCheckCreate
The models define the data contract for status checks:
- StatusCheck: Represents persisted records with automatic defaults for id and timestamp, and ignores extra fields (e.g., MongoDB’s _id).
- StatusCheckCreate: Validates incoming requests with length constraints and applies sanitization to remove potentially harmful characters.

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
StatusCheckCreate --> StatusCheck : "creates validated instances"
```

**Diagram sources**
- [models.py](file://backend/models.py#L6-L24)

Validation and sanitization rules:
- client_name is required and limited to 1–100 characters.
- Sanitization removes characters commonly used in injection attempts and trims whitespace.
- Empty results after sanitization are rejected.

Serialization behavior:
- Extra fields (e.g., MongoDB’s _id) are ignored during serialization to prevent leakage.

Practical usage:
- Requests are validated by StatusCheckCreate before being converted to StatusCheck for insertion.
- Responses are serialized via FastAPI’s response_model, ensuring consistent JSON output.

**Section sources**
- [models.py](file://backend/models.py#L6-L24)

### MongoDB Configuration and Connection Management
The Database class encapsulates:
- Environment-driven connection parameters (URL, database name).
- Connection pooling with configurable pool sizes and idle timeouts.
- Health verification via MongoDB admin ping.
- Lifecycle hooks for startup and shutdown.

```mermaid
classDiagram
class Database {
-AsyncIOMotorClient client
-Database db
+connect() async
+close() async
}
class Config {
+string MONGO_URL
+string DB_NAME
+string[] CORS_ORIGINS
+string REDIS_URL
}
Database --> Config : "reads"
```

**Diagram sources**
- [config.py](file://backend/config.py#L28-L57)
- [.env](file://backend/.env#L1-L3)

Connection pooling and timeouts:
- Pool sizes and idle time are tuned for concurrent workloads.
- Selection timeout controls responsiveness under network latency.

Health checks:
- Admin ping verifies connectivity during startup and in the health endpoint.

**Section sources**
- [config.py](file://backend/config.py#L28-L57)
- [.env](file://backend/.env#L1-L3)

### Server Bootstrap, Middleware, and Routing
The server initializes:
- Logging with structured JSON formatting in production.
- Rate limiting with optional Redis-backed storage for multi-worker deployments.
- Lifespan manager to connect and disconnect the database cleanly.
- CORS middleware with strict origin allowlists.
- Security headers middleware applying OWASP-recommended headers.
- Health endpoint returning database connectivity status.

```mermaid
sequenceDiagram
participant Client as "Client"
participant App as "FastAPI App"
participant Router as "Status Router"
participant DB as "Database"
participant Mongo as "MongoDB"
Client->>App : "POST /api/status"
App->>Router : "Dispatch to create_status_check"
Router->>DB : "Insert document"
DB->>Mongo : "insert_one(document)"
Mongo-->>DB : "acknowledged"
DB-->>Router : "success"
Router-->>App : "StatusCheck"
App-->>Client : "JSON response"
```

**Diagram sources**
- [server.py](file://backend/server.py#L56-L81)
- [routes/status.py](file://backend/routes/status.py#L19-L36)
- [config.py](file://backend/config.py#L32-L48)

**Section sources**
- [server.py](file://backend/server.py#L1-L122)
- [routes/status.py](file://backend/routes/status.py#L1-L64)

### Routes: CRUD Operations and Querying
Endpoints:
- POST /api/status: Creates a new status check entry with rate limiting and validation.
- GET /api/status: Retrieves paginated status checks sorted by timestamp descending, with limits and skip caps.

```mermaid
flowchart TD
Start(["GET /api/status"]) --> Cap["Cap limit <= 100<br/>and skip <= 10000"]
Cap --> Query["Find {} excluding _id<br/>Sort by timestamp desc<br/>Apply skip and limit"]
Query --> List["Return list of StatusCheck"]
List --> End(["Done"])
```

**Diagram sources**
- [routes/status.py](file://backend/routes/status.py#L39-L63)

Data flow:
- Inputs are validated by StatusCheckCreate.
- Documents are inserted using Motor’s insert_one.
- Queries exclude MongoDB’s _id and sort by timestamp descending.

**Section sources**
- [routes/status.py](file://backend/routes/status.py#L19-L63)

### Database Initialization Script
The initialization script:
- Connects to the database.
- Creates ascending and descending indexes on the timestamp field for efficient sorting and pagination.
- Logs completion or errors and closes the connection.

```mermaid
flowchart TD
InitStart(["init_database"]) --> Connect["Connect to DB"]
Connect --> CreateIndex1["Create index on timestamp"]
CreateIndex1 --> CreateIndex2["Create compound index on timestamp desc"]
CreateIndex2 --> Log["Log success"]
Log --> Close["Close connection"]
Close --> InitEnd(["Done"])
```

**Diagram sources**
- [scripts/init_db.py](file://backend/scripts/init_db.py#L16-L41)

**Section sources**
- [scripts/init_db.py](file://backend/scripts/init_db.py#L16-L41)

## Dependency Analysis
External dependencies relevant to data models and persistence:
- pydantic: Data validation and serialization
- motor: Async MongoDB driver
- python-dotenv: Environment variable loading
- slowapi: Rate limiting

```mermaid
graph LR
PY["pydantic"] --> MOD["models.py"]
MOT["motor"] --> CFG["config.py"]
DOT["python-dotenv"] --> CFG
SLOW["slowapi"] --> SRV["server.py"]
SRV --> RT["routes/status.py"]
RT --> MOD
RT --> CFG
```

**Diagram sources**
- [requirements.txt](file://backend/requirements.txt#L1-L22)
- [models.py](file://backend/models.py#L1-L5)
- [config.py](file://backend/config.py#L1-L8)
- [server.py](file://backend/server.py#L45-L73)
- [routes/status.py](file://backend/routes/status.py#L1-L6)

**Section sources**
- [requirements.txt](file://backend/requirements.txt#L1-L22)
- [models.py](file://backend/models.py#L1-L5)
- [config.py](file://backend/config.py#L1-L8)
- [server.py](file://backend/server.py#L45-L73)
- [routes/status.py](file://backend/routes/status.py#L1-L6)

## Performance Considerations
- Connection pooling: Tune maxPoolSize and minPoolSize for expected concurrency; adjust maxIdleTimeMS and serverSelectionTimeoutMS for latency characteristics.
- Indexing: The initialization script creates indexes on timestamp to optimize sorting and pagination.
- Pagination caps: Enforce upper bounds on limit and skip to prevent resource exhaustion.
- Serialization: Pydantic’s model_dump ensures minimal payload and avoids extra fields.
- Rate limiting: Use Redis-backed storage in production for multi-worker deployments to maintain consistent limits.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing environment variables: Ensure MONGO_URL, DB_NAME, and CORS_ORIGINS are set in .env.
- Connection failures: Verify MongoDB availability and credentials; check logs for error messages during ping.
- Health endpoint returns unhealthy: Confirm database connectivity and that the admin ping succeeds.
- Validation errors on input: client_name must be 1–100 characters after sanitization; sanitization removes specific characters and trims whitespace.
- CORS preflight failures: Confirm Origin is included in CORS_ORIGINS and that preflight OPTIONS requests succeed.

Operational checks:
- Use the health endpoint to verify database connectivity.
- Review structured logs for exceptions and error traces.
- Run the initialization script to confirm indexes exist.

**Section sources**
- [.env](file://backend/.env#L1-L3)
- [config.py](file://backend/config.py#L13-L17)
- [config.py](file://backend/config.py#L43-L48)
- [server.py](file://backend/server.py#L104-L122)
- [routes/status.py](file://backend/routes/status.py#L46-L56)
- [tests/test_security.py](file://backend/tests/test_security.py#L10-L37)

## Conclusion
The backend employs a clean separation of concerns: Pydantic models define strong data contracts, Motor provides robust async persistence, and FastAPI orchestrates routing, middleware, and lifecycle management. The design emphasizes validation, security, and observability while enabling straightforward extension for new collections and fields.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples

- Create a status check entry
  - Endpoint: POST /api/status
  - Input: StatusCheckCreate (validated and sanitized)
  - Behavior: Insert into status_checks collection; return StatusCheck
  - Reference: [routes/status.py](file://backend/routes/status.py#L19-L36)

- Retrieve status checks with pagination
  - Endpoint: GET /api/status
  - Parameters: limit (default 50, cap 100), skip (default 0, cap 10000)
  - Behavior: Sort by timestamp descending, exclude _id, apply skip and limit
  - Reference: [routes/status.py](file://backend/routes/status.py#L39-L63)

- Initialize database indexes
  - Script: scripts/init_db.py
  - Behavior: Create indexes on timestamp for efficient queries
  - Reference: [scripts/init_db.py](file://backend/scripts/init_db.py#L22-L32)

- Environment configuration
  - Variables: MONGO_URL, DB_NAME, CORS_ORIGINS
  - Reference: [.env](file://backend/.env#L1-L3)

- Connection lifecycle
  - Startup: Connect in lifespan manager
  - Shutdown: Close connection in lifespan manager
  - Reference: [server.py](file://backend/server.py#L56-L67), [config.py](file://backend/config.py#L32-L54)

### Guidelines for Extending Data Models and Collections

- Adding a new collection
  - Define Pydantic models for the new entity (validation, serialization).
  - Add a route module under routes/ for CRUD operations.
  - Initialize indexes in scripts/init_db.py for performance.
  - Update environment variables if needed (.env).
  - Reference: [models.py](file://backend/models.py#L6-L24), [routes/status.py](file://backend/routes/status.py#L1-L64), [scripts/init_db.py](file://backend/scripts/init_db.py#L16-L41), [.env](file://backend/.env#L1-L3)

- Maintaining data consistency
  - Keep validation rules aligned across models and routes.
  - Use response_model consistently to serialize outputs.
  - Apply pagination caps and rate limits to protect resources.
  - Reference: [routes/status.py](file://backend/routes/status.py#L46-L56), [server.py](file://backend/server.py#L45-L73)

- Frontend-backend alignment
  - Align field names and types between frontend DTOs and Pydantic models.
  - Use API responses as the single source of truth for data shapes.
  - Reference: [models.py](file://backend/models.py#L6-L24), [routes/status.py](file://backend/routes/status.py#L19-L36)