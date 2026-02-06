# State Management

<cite>
**Referenced Files in This Document**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx)
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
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
This document explains the frontend state management architecture for the portfolio built with Astro and nanostores. It focuses on three primary stores:
- fastScanStore: toggles a performance-oriented “high-density” mode that reduces visual weight and motion.
- themeStore: manages UI theming with persistence and system preference detection.
- useThemeStore: a React integration hook that exposes theme state and actions.

It also covers cross-island communication patterns, state synchronization across Astro islands, hydration safety, and performance considerations for state updates. Practical usage patterns, subscription strategies, and extension guidelines are included to help you evolve the system safely.

## Project Structure
The state management lives under the store directory and integrates with React components via a small integration hook. Utility helpers ensure SSR-safe access to browser APIs.

```mermaid
graph TB
subgraph "Stores"
FSS["fastScanStore.js"]
TS["themeStore.js"]
UTS["useThemeStore.js"]
end
subgraph "React Integration"
RT["ThemeToggle.jsx"]
FST["FastScanToggle.jsx"]
end
subgraph "Utilities"
SSF["ssrSafe.js"]
end
RT --> UTS
FST --> FSS
UTS --> TS
TS --> SSF
FSS --> SSF
```

**Diagram sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx#L1-L90)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L1-L64)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

**Section sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx#L1-L90)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L1-L64)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

## Core Components
- fastScanStore
  - Exposes a boolean store controlling a high-density, low-motion experience.
  - Provides a toggle function and persists the setting to localStorage.
  - Applies a data attribute and CSS variable to the document element for global styling.
- themeStore
  - Exposes a string store for theme selection with automatic persistence and system preference fallback.
  - Applies theme classes and color-scheme to the document element.
  - Subscribes to theme changes and system preference changes.
- useThemeStore
  - A React integration hook that exposes the current theme and mutation functions to components.

**Section sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)

## Architecture Overview
The state architecture centers on two independent stores that are consumed by React components. Both stores are initialized client-side and subscribe to changes to keep the DOM synchronized. Components subscribe via the @nanostores/react integration and trigger mutations through exported functions.

```mermaid
sequenceDiagram
participant User as "User"
participant UI as "React Component"
participant Hook as "useTheme()"
participant Store as "$theme"
participant DOM as "documentElement"
User->>UI : Clicks ThemeToggle
UI->>Hook : Calls toggleTheme()
Hook->>Store : set(theme)
Store->>DOM : Apply theme classes and color-scheme
Store-->>UI : Notify subscribers
UI-->>User : Re-render with new theme
```

**Diagram sources**
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx#L1-L90)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)

## Detailed Component Analysis

### fastScanStore
Purpose
- Provides a performance-focused toggle that switches the app into a high-density, low-motion mode.
Key behaviors
- Boolean atom representing fast scan mode.
- Toggle function flips the current value.
- Client-side initialization reads persisted value from localStorage and applies a data attribute and CSS variable to the document element.
- Subscriptions persist the current value to localStorage and update document attributes for global styling.

```mermaid
flowchart TD
Start(["Mount fastScanStore"]) --> CheckLS["Read 'portfolio-fast-scan' from localStorage"]
CheckLS --> HasSaved{"Value is 'true'?"}
HasSaved --> |Yes| SetTrue["$fastScanMode = true"]
HasSaved --> |No| SetFalse["$fastScanMode = false"]
SetTrue --> ApplyAttrs["Apply data-fast-scan='true'<br/>Set --reduced-motion=1"]
SetFalse --> RemoveAttrs["Remove data-fast-scan<br/>Set --reduced-motion=0"]
Toggle["toggleFastScan() called"] --> Flip["Flip atom value"]
Flip --> Persist["Persist to localStorage"]
Persist --> ApplyAttrs
```

**Diagram sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)

**Section sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)

### themeStore
Purpose
- Centralizes theme selection with persistence and system preference detection.
Key behaviors
- Atom holds the current theme value.
- Provides explicit setter and toggle functions.
- onMount initializes from localStorage or system preference, applies theme to the document element, subscribes to changes, and listens for system preference changes.

```mermaid
sequenceDiagram
participant Mount as "onMount($theme)"
participant LS as "localStorage"
participant Sys as "prefers-color-scheme"
participant Doc as "documentElement"
participant Sub as "Subscribers"
Mount->>LS : Read "portfolio-theme"
alt Saved theme exists
LS-->>Mount : "light" or "dark"
Mount->>Doc : Apply classes and color-scheme
else No saved theme
Mount->>Sys : Match media dark?
Sys-->>Mount : Matches?
Mount->>Doc : Apply classes and color-scheme
end
Mount->>Sub : Subscribe to changes
Mount->>Sys : Add listener for change
Note over Mount,Doc : Updates propagate to DOM and subscribers
```

**Diagram sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)

**Section sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)

### useThemeStore
Purpose
- React integration for theme state and actions.
Key behaviors
- Wraps the theme atom with a React hook.
- Returns the current theme and functions to toggle or set the theme explicitly.

```mermaid
classDiagram
class useTheme {
+theme : string
+toggleTheme() : void
+setTheme(newTheme) : void
}
class $theme {
+get() : string
+set(theme) : void
+subscribe(fn) : void
}
useTheme --> $theme : "uses"
```

**Diagram sources**
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)

**Section sources**
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)

### Component Integrations
- ThemeToggle
  - Uses the useTheme hook to render a themed toggle with animated icons and optional expanded variant.
- FastScanToggle
  - Uses the fastScanStore atom to render a toggle button and guards against hydration mismatches by deferring render until mounted.

```mermaid
sequenceDiagram
participant Comp as "ThemeToggle"
participant Hook as "useTheme()"
participant Store as "$theme"
participant DOM as "documentElement"
Comp->>Hook : useTheme()
Hook-->>Comp : { theme, toggleTheme }
Comp->>Store : toggleTheme()
Store->>DOM : Apply theme classes and color-scheme
Store-->>Comp : Notify subscribers
```

**Diagram sources**
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx#L1-L90)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)

**Section sources**
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx#L1-L90)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L1-L64)

## Dependency Analysis
- Stores depend on nanostores primitives and optionally on browser APIs.
- React components depend on the integration hook and the underlying stores.
- Utility helpers encapsulate SSR-safe access to browser APIs.

```mermaid
graph LR
FSS["fastScanStore.js"] --> |uses| Nano["nanostores"]
TS["themeStore.js"] --> |uses| Nano
UTS["useThemeStore.js"] --> |uses| TS
RT["ThemeToggle.jsx"] --> |uses| UTS
FST["FastScanToggle.jsx"] --> |uses| FSS
TS --> SSF["ssrSafe.js"]
FSS --> SSF
```

**Diagram sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx#L1-L90)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L1-L64)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

**Section sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L1-L12)
- [ThemeToggle.jsx](file://frontend-astro/src/components/ThemeToggle.jsx#L1-L90)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L1-L64)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

## Performance Considerations
- Minimize re-renders
  - Keep state granular: separate concerns (theme vs. fast scan) to avoid unrelated re-renders.
  - Use shallow comparisons in consumers when possible to prevent unnecessary updates.
- Avoid unnecessary DOM writes
  - Apply theme and fast-scan effects at the root level (document element) to reduce per-component work.
- Subscription hygiene
  - Ensure subscriptions are cleaned up when components unmount to prevent leaks.
- Hydration safety
  - Guard against SSR mismatches by deferring UI that depends on client-only APIs until after mount.
- Persistence overhead
  - Persist only essential flags and debounce if updating very frequently.
- CSS-driven toggles
  - Prefer CSS variables and data attributes for global toggles to reduce JS overhead.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies
- Hydration mismatch with theme or fast scan
  - Ensure components using client-only APIs wait for mount before rendering interactive parts.
  - Verify that initial server-rendered HTML aligns with the stored preference.
- Theme not applying on first load
  - Confirm that onMount logic runs and applies classes/color-scheme before any consumer tries to read the state.
- System preference override not working
  - Check that the media query listener is attached and that local storage does not contain a conflicting value.
- Fast scan not persisting
  - Verify localStorage keys and that the subscription persists values on change.
- Stale state after navigation
  - Confirm that stores remain initialized client-side and subscriptions are active.

**Section sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L16-L62)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L16-L36)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L25)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)

## Conclusion
The state management system leverages nanostores to provide lightweight, SSR-safe, and performant state for user preferences and application-wide settings. By keeping stores small and focused, integrating them cleanly with React via a thin hook, and applying global CSS effects, the system scales predictably across Astro islands. Following the best practices and extension guidelines below will help maintain performance and reliability as the system grows.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Cross-Island Communication and Synchronization
- Islands share state via global stores initialized client-side.
- Each island subscribes independently to the same atoms; updates propagate automatically.
- For complex cross-island state, consider splitting stores by domain and composing them in shared components.

[No sources needed since this section provides general guidance]

### Practical Usage Patterns
- Subscribing to theme changes
  - Use the integration hook to receive the current theme and mutation functions.
- Mutating fast scan mode
  - Call the provided toggle function; the store persists and applies global CSS.
- Hydrating from server-side rendering
  - Initialize stores in onMount and ensure the initial DOM reflects the stored preference.

**Section sources**
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L8-L11)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L17-L46)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L17-L35)

### State Persistence Strategies
- LocalStorage
  - Persist user preferences and flags with minimal serialization.
- CSS-driven effects
  - Apply global attributes and variables for broad impact without per-component state.
- Hydration alignment
  - Ensure server-rendered HTML matches the stored preference to avoid flash-of-inconsistent-theme.

**Section sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L20-L40)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L18-L24)

### Extending the State Management System
- Adding a new store
  - Define a new atom with a descriptive name and export a toggle/set function if applicable.
  - Initialize client-side with onMount if needed and apply global effects to the document element.
  - Provide a React integration hook similar to useThemeStore for consumption.
- Guidelines
  - Keep stores small and single-purpose.
  - Avoid synchronous heavy work in subscriptions; defer to microtasks if needed.
  - Always clean up subscriptions and event listeners in onMount returners.
  - Document the store’s lifecycle and side effects for future maintainers.

**Section sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L17-L62)
- [useThemeStore.js](file://frontend-astro/src/store/useThemeStore.js#L8-L11)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L17-L35)