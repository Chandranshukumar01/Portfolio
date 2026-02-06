# Getting Started

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [frontend-astro/package.json](file://frontend-astro/package.json)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [frontend-astro/src/config/env.js](file://frontend-astro/src/config/env.js)
- [frontend-astro/public/_headers](file://frontend-astro/public/_headers)
- [backend/requirements.txt](file://backend/requirements.txt)
- [backend/.env](file://backend/.env)
- [backend/config.py](file://backend/config.py)
- [backend/server.py](file://backend/server.py)
- [backend/routes/status.py](file://backend/routes/status.py)
- [backend/scripts/init_db.py](file://backend/scripts/init_db.py)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml)
- [docs/QUICK_START_VERIFICATION.md](file://docs/QUICK_START_VERIFICATION.md)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Local Setup](#local-setup)
4. [Development Workflow](#development-workflow)
5. [Environment Configuration](#environment-configuration)
6. [Backend API Setup](#backend-api-setup)
7. [Hydration Guard Testing](#hydration-guard-testing)
8. [Verification Steps](#verification-steps)
9. [Troubleshooting](#troubleshooting)
10. [Conclusion](#conclusion)

## Introduction
This guide helps you set up and run the portfolio project locally, covering both the frontend (Astro + React) and backend (FastAPI + Uvicorn). It includes prerequisites, step-by-step installation, development workflow, environment setup, backend API configuration, hydration guard testing with Playwright, and verification steps to ensure a smooth local development experience.

## Prerequisites
Before installing, ensure your machine meets the following requirements:
- Node.js 16+ for the frontend
- Python 3.9+ for the backend
- npm or yarn for package management

These requirements are documented in the project's quick start section.

**Section sources**
- [README.md](file://README.md#L156-L161)

## Local Setup
Follow these steps to install and run the project locally:

### 1) Clone the repository
Clone the repository and navigate into the project directory.

### 2) Install frontend dependencies
Navigate to the frontend directory and install dependencies. The frontend uses Astro with React integration.

- Use npm or yarn to install dependencies.

### 3) Start the frontend development server
Start the Astro development server to serve the frontend locally.

The frontend will be available at http://localhost:4321 by default (Astro’s default port). If you need to change the port, configure it in the Astro configuration.

Notes:
- The frontend is an Astro project configured for SSR output and Cloudflare Workers deployment.
- React is integrated via the Astro React integration.

**Section sources**
- [README.md](file://README.md#L162-L178)
- [frontend-astro/package.json](file://frontend-astro/package.json#L5-L10)
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L14)

## Development Workflow
This section outlines the typical development workflow for local development:

- Run the frontend development server to iterate on UI and components.
- Use the provided scripts for building, previewing, and running tests.
- For backend development, install Python dependencies and start the FastAPI server with Uvicorn.

Key frontend scripts:
- dev: Start the Astro development server
- build: Build the project for production
- preview: Preview the production build locally

Backend scripts (once configured):
- Install dependencies from requirements.txt
- Start the FastAPI server with Uvicorn

**Section sources**
- [frontend-astro/package.json](file://frontend-astro/package.json#L5-L10)
- [README.md](file://README.md#L194-L208)

## Environment Configuration
Configure environment variables for both frontend and backend to ensure proper operation.

### Frontend environment variables
- EmailJS configuration requires variables prefixed with PUBLIC_ to be available on the client.
- Additional environment flags include MODE, DEV, and PROD.

Ensure these variables are set in your environment so the frontend can initialize properly.

**Section sources**
- [frontend-astro/src/config/env.js](file://frontend-astro/src/config/env.js#L10-L23)

### Backend environment variables
The backend expects the following environment variables to be present in the .env file:
- MONGO_URL: MongoDB connection string
- DB_NAME: Database name
- CORS_ORIGINS: Comma-separated list of allowed origins (default includes frontend ports)

These variables are loaded by the backend configuration module and validated at startup.

**Section sources**
- [backend/.env](file://backend/.env#L1-L3)
- [backend/config.py](file://backend/config.py#L12-L27)

## Backend API Setup
Set up and run the backend API using FastAPI and Uvicorn.

### 1) Install Python dependencies
Install the required Python packages from requirements.txt.

### 2) Configure environment variables
Ensure the .env file contains the required variables (MONGO_URL, DB_NAME, CORS_ORIGINS).

### 3) Initialize the database (optional)
Run the database initialization script to set up indexes and initial data for the status_checks collection.

### 4) Start the FastAPI server
Start the server with Uvicorn. The server exposes:
- Health check endpoint at /health
- API endpoints under /api (e.g., /api/status)

Security and middleware:
- CORS is configured with credentials allowed and specific methods/headers.
- Security headers middleware adds standard security headers.
- Rate limiting is applied using SlowAPI.

**Section sources**
- [backend/requirements.txt](file://backend/requirements.txt#L1-L22)
- [backend/.env](file://backend/.env#L1-L3)
- [backend/config.py](file://backend/config.py#L12-L57)
- [backend/server.py](file://backend/server.py#L45-L102)
- [backend/routes/status.py](file://backend/routes/status.py#L13-L49)
- [backend/scripts/init_db.py](file://backend/scripts/init_db.py#L16-L41)

## Hydration Guard Testing
The project includes automated hydration guard testing using Playwright to detect hydration mismatches that could impact Core Web Vitals.

### Prerequisites
- Build the frontend project first so prerendered HTML is generated.
- Install Playwright browsers once.

### Run hydration guard tests
Execute the hydration guard test script to run console checks across multiple browsers.

### CI context
The GitHub Actions workflow demonstrates how hydration guard tests are executed in CI with multiple browsers.

**Section sources**
- [README.md](file://README.md#L179-L193)
- [.github/workflows/hydration-guard.yml](file://.github/workflows/hydration-guard.yml#L34-L35)

## Verification Steps
Perform these verification steps to ensure your local setup is working correctly:

### 1) Build and start the frontend
- Build the project and start the development server.
- Confirm the server starts without errors and is accessible at the expected port.

### 2) Visual checks
- Homepage: Verify animations work and cursor effects are active.
- Technical/Business/Integrated routes: Confirm project cards and metrics display correctly.

### 3) Run tests
- Execute the test suite to confirm test infrastructure is functional.

### 4) Lighthouse audit
- Open the site in Chrome and run a Lighthouse audit.
- Aim for high performance scores and perfect accessibility, best practices, and SEO scores.

**Section sources**
- [docs/QUICK_START_VERIFICATION.md](file://docs/QUICK_START_VERIFICATION.md#L8-L89)

## Troubleshooting
Common issues and resolutions during local setup:

- Port conflicts
  - The frontend runs on Astro’s default port. If it conflicts with another service, adjust the port in the Astro configuration.

- Missing environment variables
  - Ensure all required environment variables are set in the .env file for the backend and PUBLIC_* variables for the frontend.

- Database connectivity
  - Verify MongoDB is running and accessible at the configured MONGO_URL.
  - Confirm the DB_NAME exists and the initialization script ran successfully.

- CORS errors
  - Ensure CORS_ORIGINS includes the frontend origin(s) used during development.

- Playwright browser dependencies
  - Install browser dependencies once using the Playwright installation command before running tests.

- Node.js version compatibility
  - Use Node.js 16+ as specified in the prerequisites.

**Section sources**
- [frontend-astro/astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L14)
- [backend/.env](file://backend/.env#L1-L3)
- [backend/config.py](file://backend/config.py#L12-L27)
- [README.md](file://README.md#L156-L161)

## Conclusion
You now have the fundamentals to set up and run the portfolio project locally. Follow the installation steps, configure environment variables, start both frontend and backend servers, and use the verification steps to confirm everything is working. For deeper customization, explore the Astro configuration, backend routes, and testing setup.