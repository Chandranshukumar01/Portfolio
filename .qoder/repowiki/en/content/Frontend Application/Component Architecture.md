# Component Architecture

<cite>
**Referenced Files in This Document**
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx)
- [card.jsx](file://frontend-astro/src/components/ui/card.jsx)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js)
- [utils.js](file://frontend-astro/src/lib/utils.js)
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
This document describes the React component architecture used in the frontend-astro application. It focuses on the component hierarchy, reusable UI primitives, state management patterns, hook-driven behavior, and performance strategies. It also covers cross-island communication via stores, event handling patterns, and accessibility considerations.

## Project Structure
The frontend is organized around a clear separation of concerns:
- Components: Presentational and composite components under src/components
- UI Primitives: Radix-based, styled with Tailwind and class variance authority under src/components/ui
- Stores: Nanostore-based state for theme and fast scan mode under src/store
- Hooks: Device capability detection, animation preferences, performance monitoring, and gating logic under src/hooks
- Utilities: Shared helpers for class merging and task scheduling under src/utils
- Shared utilities: Tailwind class merging under src/lib/utils

```mermaid
graph TB
subgraph "Layout"
L["Layout.jsx"]
end
subgraph "UI Primitives"
B["button.jsx"]
C["card.jsx"]
D["dialog.jsx"]
end
subgraph "Composite Components"
PC["ProjectCard.jsx"]
TC["TiltCard.jsx"]
SG["SkillsGalaxyScene.jsx"]
end
subgraph "Stores"
TS["themeStore.js"]
FS["fastScanStore.js"]
end
subgraph "Hooks"
AP["useAnimationPreference.js"]
PM["usePerformanceMonitoring.js"]
PG["usePerformanceGate.js"]
IT["useIsTouchDevice.js"]
end
subgraph "Utilities"
TSU["taskScheduler.js"]
U["utils.js"]
end
L --> B
L --> C
L --> D
PC --> TC
PC --> B
PC --> C
TC --> AP
SG --> PM
SG --> AP
L --> TS
L --> FS
PC --> TSU
B --> U
C --> U
D --> U
```

**Diagram sources**
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L1-L49)
- [card.jsx](file://frontend-astro/src/components/ui/card.jsx#L1-L51)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L1-L196)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [utils.js](file://frontend-astro/src/lib/utils.js#L1-L7)

**Section sources**
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L1-L278)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L1-L49)
- [card.jsx](file://frontend-astro/src/components/ui/card.jsx#L1-L51)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L1-L196)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L1-L63)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L1-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L1-L146)
- [utils.js](file://frontend-astro/src/lib/utils.js#L1-L7)

## Core Components
This section outlines the primary building blocks and their roles:
- Layout: Provides the global header, navigation, footer, and accessibility skip-link. It manages mobile menu state and keyboard focus trapping.
- UI Primitives: Reusable base components (Button, Card, Dialog) with variant and size support, built with class variance authority and Tailwind.
- Composite Components: Higher-order components that compose primitives and behavior (ProjectCard, TiltCard, SkillsGalaxyScene).
- Stores: Nanostore atoms for theme and fast scan mode, with client-side initialization and DOM synchronization.
- Hooks: Centralized logic for animation preferences, performance monitoring, device capability detection, and performance gating.
- Utilities: Class merging and task scheduling helpers.

Key patterns:
- Composition over inheritance: Components accept props and children, enabling flexible reuse.
- SSR-safe hooks: Media queries and navigator checks are guarded to avoid SSR mismatches.
- Event handling: Controlled state updates for UI interactions; throttled handlers for performance-sensitive events.
- Accessibility: Proper ARIA attributes, focus management, and skip links.

**Section sources**
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L15-L278)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L7-L49)
- [card.jsx](file://frontend-astro/src/components/ui/card.jsx#L5-L51)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L7-L95)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L19-L256)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L137)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L4-L63)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L8-L21)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L136-L146)
- [utils.js](file://frontend-astro/src/lib/utils.js#L4-L7)

## Architecture Overview
The architecture centers on:
- Nanostore-based state for theme and fast scan mode, persisted in localStorage and synchronized to the DOM.
- Hook-driven behavior for animation preferences, performance monitoring, and device capability detection.
- Composable UI primitives and composite components that encapsulate presentation and interaction.
- Cross-island communication via shared stores and hooks, enabling coordinated behavior across pages.

```mermaid
graph TB
subgraph "State Layer"
THEME["$theme (themeStore.js)"]
FAST["$fastScanMode (fastScanStore.js)"]
end
subgraph "Behavior Layer"
ANIM["useAnimationPreference.js"]
PERF["usePerformanceMonitoring.js"]
GATE["usePerformanceGate.js"]
TOUCH["useIsTouchDevice.js"]
end
subgraph "UI Layer"
BTN["Button (button.jsx)"]
CARD["Card (card.jsx)"]
DLG["Dialog (dialog.jsx)"]
LYT["Layout (Layout.jsx)"]
PCARD["ProjectCard (ProjectCard.jsx)"]
TCARD["TiltCard (TiltCard.jsx)"]
SCENE["SkillsGalaxyScene (SkillsGalaxyScene.jsx)"]
end
THEME --> LYT
FAST --> LYT
ANIM --> TCARD
ANIM --> SCENE
PERF --> SCENE
GATE --> SCENE
TOUCH --> LYT
BTN --> PCARD
CARD --> PCARD
DLG --> LYT
PCARD --> TCARD
```

**Diagram sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L4-L63)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L8-L21)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L7-L49)
- [card.jsx](file://frontend-astro/src/components/ui/card.jsx#L5-L51)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L7-L95)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L15-L278)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L19-L256)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L137)

## Detailed Component Analysis

### Layout Component
Responsibilities:
- Renders global navigation, mobile menu, and footer.
- Implements body scroll locking and focus trap for accessibility.
- Uses SSR-safe path detection and controlled state for menu toggling.

Key behaviors:
- Mobile menu open/close state.
- Keyboard navigation and Escape handling.
- SSR-aware active link detection.

Accessibility highlights:
- Skip-to-main-content link.
- ARIA attributes for dialog and navigation.
- Focus trapping within the mobile menu.

**Section sources**
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L15-L278)

### UI Primitives: Button, Card, Dialog
- Button: Variants and sizes via class variance authority; forwardRef for DOM access; slot pattern for semantic flexibility.
- Card: Semantic subcomponents (CardHeader, CardTitle, CardDescription, CardContent, CardFooter) with consistent styling.
- Dialog: Radix-based dialog with portal rendering, overlay animations, and close button with screen-reader support.

Usage patterns:
- Pass variant and size props to Button for consistent styling.
- Compose Card parts for structured content.
- Use Dialog primitives for modal workflows with proper focus management.

**Section sources**
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L7-L49)
- [card.jsx](file://frontend-astro/src/components/ui/card.jsx#L5-L51)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L15-L95)

### Composite Components: ProjectCard and TiltCard
ProjectCard:
- Memoized to avoid re-renders when data is unchanged.
- Supports a condensed mode to reduce motion and simplify layout.
- Integrates TiltCard for premium interactive cards and OptimizedImage for responsive media.

TiltCard:
- 3D tilt and spotlight effects driven by mouse movement.
- Uses throttled handlers to maintain smooth INP.
- Integrates useAnimationPreference to respect reduced motion and bot environments.

```mermaid
sequenceDiagram
participant User as "User"
participant PC as "ProjectCard"
participant TC as "TiltCard"
participant AP as "useAnimationPreference"
participant TSU as "taskScheduler.throttle"
User->>PC : Hover/Move over card
PC->>TC : Render with props
TC->>AP : Read shouldAnimate
TC->>TSU : Throttle mousemove handler
TSU-->>TC : Executed at ~16ms intervals
TC-->>User : Update transform and overlays
```

**Diagram sources**
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L64-L184)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L43-L73)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L136-L146)

**Section sources**
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L19-L256)

### Skills Galaxy Scene
- 3D visualization of skills with orbit controls, lighting, and starry background.
- FPS monitoring integrated via a dedicated FPS monitor and useFPS hook.
- Connection lines and nodes rendered from structured data.

```mermaid
sequenceDiagram
participant Scene as "SkillsGalaxyScene"
participant Controls as "OrbitControls"
participant FPS as "FPSDisplay"
participant PM as "usePerformanceMonitoring"
Scene->>Controls : Initialize camera controls
Scene->>FPS : Subscribe to FPS updates
PM-->>Scene : Metrics callbacks (optional)
Controls-->>Scene : Updated camera state
FPS-->>Scene : fps, averageFps
```

**Diagram sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L137)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L150)

**Section sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L137)

### State Management with Nanostores
Nanostore-based stores manage global state with persistence and DOM synchronization:
- Theme Store: Atom tracks light/dark mode; subscribes to changes to toggle root classes and persist to localStorage; respects system preference.
- Fast Scan Store: Atom toggles high-density/no-animation mode; persists to localStorage and applies global CSS attributes and reduced motion overrides.

```mermaid
flowchart TD
Start(["App Mount"]) --> InitTheme["Initialize theme atom<br/>Load from localStorage or system"]
InitTheme --> ApplyTheme["Apply 'dark' class and color-scheme"]
ApplyTheme --> Subscribe["Subscribe to theme changes"]
Subscribe --> Persist["Persist to localStorage"]
Persist --> DOMSync["Update documentElement classes"]
Start --> InitFastScan["Initialize fastScan atom<br/>Load from localStorage"]
InitFastScan --> ApplyFastScan["Set data-fast-scan attribute<br/>Set --reduced-motion CSS variable"]
ApplyFastScan --> SubscribeFS["Subscribe to fastScan changes"]
SubscribeFS --> PersistFS["Persist to localStorage"]
PersistFS --> DOMSyncFS["Update documentElement attributes"]
```

**Diagram sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L17-L62)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L17-L36)

**Section sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L4-L63)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)

### Hook System
- useAnimationPreference: Detects reduced motion and bot environments; returns shouldAnimate convenience flag.
- usePerformanceMonitoring: Loads web-vitals dynamically, logs metrics, optionally sends to analytics, and monitors long tasks.
- usePerformanceGate: Evaluates device capability and network conditions against thresholds; integrates with animation preferences and optional forced capability overrides.
- useIsTouchDevice: SSR-safe touch device detection.

```mermaid
flowchart TD
A["usePerformanceGate"] --> B["Read shouldAnimate from useAnimationPreference"]
A --> C["Collect system metrics (cores, memory, network)"]
A --> D{"Evaluate thresholds"}
D --> |Meets| E["meetsThreshold = true"]
D --> |Does not meet| F["meetsThreshold = false"]
B --> E
B --> F
```

**Diagram sources**
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L8-L21)

### Utility Functions and Shared Patterns
- Class merging: cn combines and merges Tailwind classes safely.
- Task scheduling: throttle, debounce, processInChunks, yieldToBrowser, and scheduleHeavyTask optimize responsiveness and INP.
- SSR-safe utilities: Guard window/navigator checks to avoid SSR mismatches.

**Section sources**
- [utils.js](file://frontend-astro/src/lib/utils.js#L4-L7)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L136-L146)

## Dependency Analysis
Component and store dependencies:
- Layout depends on Button, Card, Dialog, and stores for theme and fast scan mode.
- ProjectCard composes TiltCard, Button, Card, and OptimizedImage; uses memoization and motion.
- TiltCard depends on useAnimationPreference and taskScheduler throttle.
- SkillsGalaxyScene integrates FPS monitoring and useAnimationPreference.
- Stores depend on nanostores and DOM APIs for persistence and synchronization.

```mermaid
graph LR
L["Layout.jsx"] --> B["button.jsx"]
L --> C["card.jsx"]
L --> D["dialog.jsx"]
L --> TS["themeStore.js"]
L --> FS["fastScanStore.js"]
PC["ProjectCard.jsx"] --> TC["TiltCard.jsx"]
PC --> B
PC --> C
TC --> AP["useAnimationPreference.js"]
TC --> TSU["taskScheduler.js"]
SG["SkillsGalaxyScene.jsx"] --> PM["usePerformanceMonitoring.js"]
SG --> AP
```

**Diagram sources**
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L15-L278)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L7-L49)
- [card.jsx](file://frontend-astro/src/components/ui/card.jsx#L5-L51)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L7-L95)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L19-L256)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L137)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L4-L63)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L150)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L136-L146)

**Section sources**
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L15-L278)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L19-L256)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L137)
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L4-L63)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L150)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L136-L146)

## Performance Considerations
- Interaction to Next Paint (INP):
  - Use throttle for mousemove and similar handlers to cap updates to ~16ms intervals.
  - Prefer memoization for expensive computations and derived data.
- Long tasks:
  - Monitor via PerformanceObserver for long tasks (>50ms) and log warnings.
  - Offload heavy work using scheduleHeavyTask or processInChunks with yieldToBrowser between chunks.
- Motion and accessibility:
  - Respect reduced motion and bot environments via useAnimationPreference.
  - usePerformanceGate evaluates CPU/memory/network conditions to gate animations.
- Rendering:
  - Memoize components (React.memo) when props are stable to avoid re-renders.
  - Use viewport-based animations (motion with viewport options) judiciously.
- Analytics:
  - Sample analytics events to avoid flooding in production.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Hydration mismatch with window APIs:
  - Guard all window/navigator checks behind SSR checks; initialize defaults for SSR and update on client.
- Poor performance on low-end devices:
  - Use usePerformanceGate to disable heavy animations; enable fast scan mode via fastScanStore.
- Excessive analytics noise:
  - Adjust sampling rates in performance monitoring hook.
- Focus traps and keyboard navigation:
  - Ensure focusable elements exist and handle Tab/Shift+Tab transitions in dialogs/menus.
- Long task warnings:
  - Break work into chunks using processInChunks and yieldToBrowser between chunks.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L36)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L53-L82)
- [taskScheduler.js](file://frontend-astro/src/utils/taskScheduler.js#L90-L108)
- [Layout.jsx](file://frontend-astro/src/components/Layout.jsx#L42-L75)

## Conclusion
The component architecture emphasizes composability, accessibility, and performance. UI primitives provide consistent styling and behavior, while composite components orchestrate interactions and animations. Nanostore-based state enables cross-island communication and persistence. Hooks centralize device capability detection, animation preferences, and performance monitoring. Together, these patterns deliver a scalable, maintainable, and user-centric frontend.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Integration Patterns
- Theme toggle:
  - Call toggleTheme from themeStore to switch modes; DOM automatically updates and persists to localStorage.
- Fast scan mode:
  - Toggle via fastScanStore.toggleFastScan; global CSS attributes applied to reduce visual weight.
- Animation preferences:
  - Use shouldAnimate from useAnimationPreference to conditionally render animations and effects.
- Performance monitoring:
  - Integrate usePerformanceMonitoring in a root component to track Core Web Vitals and long tasks.
- Device capability gating:
  - Use usePerformanceGate to gate heavy features based on device/network conditions.

**Section sources**
- [themeStore.js](file://frontend-astro/src/store/themeStore.js#L7-L14)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L12-L14)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L50-L54)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js#L92-L150)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)