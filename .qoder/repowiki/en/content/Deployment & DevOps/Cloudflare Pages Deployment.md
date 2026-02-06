# Cloudflare Pages Deployment

<cite>
**Referenced Files in This Document**
- [package.json](file://frontend-astro/package.json)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md)
- [env.js](file://frontend-astro/src/config/env.js)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)
- [_headers (public)](file://frontend-astro/public/_headers)
- [_headers (dist)](file://frontend-astro/dist/_headers)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js)
- [.env (backend)](file://backend/.env)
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
This document provides a production-focused Cloudflare Pages deployment guide for the Astro-based frontend. It covers prerequisites, repository setup, build configuration, environment variables for EmailJS and Turnstile CAPTCHA, optional R2 storage integration for large 3D assets, CDN optimization strategies, verification steps, performance monitoring, edge computing benefits, SSL/TLS certificate management, rollback procedures, and production maintenance workflows.

## Project Structure
The deployment targets the Astro project under frontend-astro. Key elements include:
- Astro configuration with the Cloudflare adapter and Sentry integration
- Client-side environment configuration and runtime usage
- Serverless API route for Turnstile verification and EmailJS integration
- Public and generated headers for security and caching policies
- Optional R2 storage guidance for large 3D assets

```mermaid
graph TB
subgraph "Frontend (Astro)"
Pkg["package.json"]
Cfg["astro.config.mjs"]
Env["src/config/env.js"]
API["src/pages/api/contact.ts"]
Form["src/components/ContactForm.jsx"]
PubHdr["public/_headers"]
DistHdr["dist/_headers"]
end
subgraph "Cloudflare Pages"
Build["Build Command"]
Out["Output Directory"]
EnvVars["Environment Variables"]
Edge["Edge Runtime"]
end
Pkg --> Cfg
Cfg --> Build
Build --> Out
EnvVars --> Env
Env --> Form
Env --> API
PubHdr --> DistHdr
DistHdr --> Edge
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L1-L60)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L1-L130)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

**Section sources**
- [package.json](file://frontend-astro/package.json#L1-L77)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L1-L39)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L1-L55)

## Core Components
- Astro configuration with Cloudflare adapter and Sentry integration
- Environment variable loader for EmailJS and app mode flags
- Serverless contact API route with Turnstile verification
- Client-side contact form with EmailJS submission
- Security and caching headers for CDN delivery
- Optional R2 storage guidance for large 3D assets

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L59)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L12-L127)
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

## Architecture Overview
The deployment leverages Cloudflare Pages’ serverless edge runtime and static asset delivery. The build produces a server output targeting the Cloudflare adapter. The contact form performs client-side CAPTCHA verification and server-side Turnstile verification before sending emails via EmailJS.

```mermaid
sequenceDiagram
participant U as "User"
participant F as "ContactForm.jsx"
participant API as "/api/contact (contact.ts)"
participant T as "Cloudflare Turnstile"
participant E as "EmailJS"
U->>F : "Fill form and click Send"
F->>F : "Validate token presence"
F->>API : "POST /api/contact with token and form data"
API->>T : "POST siteverify with secret key"
T-->>API : "Verification result"
API-->>F : "200 Verified or 403 Error"
F->>E : "Send email via EmailJS (client)"
E-->>F : "Success"
F-->>U : "Show success message"
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L30-L67)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L53)

## Detailed Component Analysis

### Astro Build and Adapter Configuration
- Framework preset: Astro
- Build command: npm run build
- Output directory: dist
- Adapter: @astrojs/cloudflare
- Integrations: React, Sentry (client-only in Workers)
- Vite plugins: TailwindCSS, Rollup visualizer

```mermaid
flowchart TD
Start(["Astro Build"]) --> Opts["output: server<br/>adapter: cloudflare"]
Opts --> Integr["integrations: react, sentry(client)"]
Integr --> Vite["vite.plugins: tailwindcss, visualizer"]
Vite --> Dist["dist output for Pages"]
```

**Diagram sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)

**Section sources**
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L39)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L16-L26)

### Environment Variables and Configuration
- Required client-side EmailJS variables prefixed with PUBLIC_
- Turnstile secret key stored securely in Cloudflare environment variables
- App mode flags (development/production) exposed via import.meta.env

```mermaid
classDiagram
class EnvLoader {
+getEnv(key, required) string
+emailJs : object
+nodeEnv : string
+isDev : boolean
+isProd : boolean
}
class ContactForm {
+handleSubmit()
+onVerify(token)
}
class ContactAPI {
+POST(request, locals) Response
}
EnvLoader <.. ContactForm : "reads env"
EnvLoader <.. ContactAPI : "reads TURNSTILE_SECRET_KEY"
```

**Diagram sources**
- [env.js](file://frontend-astro/src/config/env.js#L1-L26)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L12-L127)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L21)

**Section sources**
- [env.js](file://frontend-astro/src/config/env.js#L10-L23)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L27-L40)

### Turnstile CAPTCHA and EmailJS Integration
- Frontend uses react-turnstile with a configurable site key
- Backend verifies tokens against Cloudflare’s Turnstile endpoint
- EmailJS SDK is used client-side after successful verification
- Dummy site key is used in development; update for production

```mermaid
sequenceDiagram
participant C as "Client"
participant T as "Turnstile Widget"
participant S as "Server (/api/contact)"
participant CF as "Cloudflare Turnstile API"
C->>T : "Render widget"
T-->>C : "onVerify(token)"
C->>S : "POST /api/contact {token, formData}"
S->>CF : "Verify token"
CF-->>S : "success : true/false"
S-->>C : "200 OK or 403"
C->>C : "Submit EmailJS if verified"
```

**Diagram sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L115-L124)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L28-L42)

**Section sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx#L115-L124)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L14-L53)
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L38-L39)

### R2 Storage Integration for Large Assets
- Move large 3D models out of the repository to reduce bundle size
- Store models in a Cloudflare R2 bucket and serve via public URLs
- Update model loading logic to fetch from R2

```mermaid
flowchart TD
A["Large 3D Models"] --> B["Upload to R2 Bucket"]
B --> C["Expose Public URL"]
C --> D["Update Scene Loader"]
D --> E["Serve from Edge CDN"]
```

**Diagram sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L41-L47)

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L41-L47)

### Security Headers and CDN Optimization
- CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, COOP, Permissions-Policy
- Long-lived immutable cache for static assets
- Headers applied at both public and generated dist levels

```mermaid
flowchart TD
H["public/_headers"] --> G["Generated dist/_headers"]
G --> CDN["Cloudflare Edge CDN"]
CDN --> Users["Global Users"]
```

**Diagram sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

**Section sources**
- [_headers (public)](file://frontend-astro/public/_headers#L1-L21)
- [_headers (dist)](file://frontend-astro/dist/_headers#L1-L21)

### Analytics and Monitoring
- Sentry client and server configurations for performance and error monitoring
- Client-side Sentry initialized with browser tracing and replay integrations
- Server-side Sentry configured for transaction tracing

```mermaid
graph LR
Client["Browser"] -- "Sentry Tracing/Replay" --> SentryClient["Sentry Client Config"]
Server["Cloudflare Worker"] -- "Sentry Tracing" --> SentryServer["Sentry Server Config"]
```

**Diagram sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

**Section sources**
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L1-L15)
- [sentry.server.config.js](file://frontend-astro/src/sentry.server.config.js#L1-L7)

## Dependency Analysis
- Build-time dependencies include Astro, Cloudflare adapter, React integration, Sentry, and TailwindCSS
- Client-side runtime dependencies include EmailJS and react-turnstile
- Backend environment variables are consumed by the serverless API route

```mermaid
graph TB
P["package.json"] --> A["@astrojs/cloudflare"]
P --> R["@astrojs/react"]
P --> S["@sentry/astro"]
P --> E["@emailjs/browser"]
P --> T["react-turnstile"]
P --> V["TailwindCSS"]
API["contact.ts"] --> ENV["TURNSTILE_SECRET_KEY"]
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L11-L72)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L4-L6)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L72)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L4-L6)

## Performance Considerations
- Enable long-term caching for static assets via immutable cache headers
- Minimize third-party script origins in CSP to reduce latency
- Use Cloudflare’s edge network for global distribution and reduced latency
- Monitor bundle size and leverage the Rollup visualizer output for optimization insights

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common deployment issues and resolutions:
- Missing EmailJS variables: Ensure PUBLIC_ variables are set in Cloudflare Pages environment variables
- Turnstile verification failures: Confirm TURNSTILE_SECRET_KEY is configured and site key matches production
- CORS errors: Verify backend CORS settings if using local backend during testing
- Asset loading issues: Confirm headers allow fonts and external resources; review CSP directives
- Sentry not reporting: Ensure PUBLIC_SENTRY_DSN is set and integrations are initialized

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L27-L40)
- [env.js](file://frontend-astro/src/config/env.js#L10-L17)
- [contact.ts](file://frontend-astro/src/pages/api/contact.ts#L20-L26)
- [_headers (dist)](file://frontend-astro/dist/_headers#L2-L8)
- [sentry.client.config.js](file://frontend-astro/src/sentry.client.config.js#L4-L14)

## Conclusion
This guide outlines a production-ready Cloudflare Pages deployment for the Astro project. By configuring the Cloudflare adapter, setting required environment variables, implementing Turnstile verification, optimizing headers for CDN delivery, and optionally integrating R2 for large assets, you achieve a secure, globally distributed, and observable site. Use Sentry for monitoring, verify post-deployment checks, and follow rollback and maintenance procedures for ongoing reliability.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Step-by-Step Deployment Checklist
- Prepare Cloudflare account and connect repository
- Set build command and output directory per Astro configuration
- Add required environment variables for EmailJS and Turnstile
- Optionally configure R2 for large 3D assets
- Review headers for security and caching
- Deploy and verify home page, 3D scene, contact form, and navigation

**Section sources**
- [DEPLOYMENT.md](file://frontend-astro/DEPLOYMENT.md#L10-L55)
- [astro.config.mjs](file://frontend-astro/astro.config.mjs#L12-L25)

### Edge Computing and Global Distribution Benefits
- Serverless edge runtime reduces cold starts and improves response times
- Static assets cached at the edge minimize origin load and latency
- SSL/TLS certificates managed automatically by Cloudflare for global domains

[No sources needed since this section provides general guidance]

### SSL/TLS Certificate Management
- Cloudflare manages certificates for custom domains
- HSTS header ensures encrypted connections and preloading
- Headers enforce secure transport and policy compliance

**Section sources**
- [_headers (dist)](file://frontend-astro/dist/_headers#L3-L8)

### Rollback Procedures and Version Management
- Use Cloudflare Pages’ version history and branch-based deployments
- Tag releases in your repository for traceability
- Re-deploy previous commits or branches to roll back quickly

[No sources needed since this section provides general guidance]

### Production Maintenance Workflows
- Monitor Sentry for performance regressions and errors
- Audit CSP and cache headers periodically
- Rotate secrets and keys in Cloudflare Pages environment variables
- Keep dependencies updated and rebuild to validate changes

[No sources needed since this section provides general guidance]