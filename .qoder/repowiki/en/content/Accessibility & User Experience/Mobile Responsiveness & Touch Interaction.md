# Mobile Responsiveness & Touch Interaction

<cite>
**Referenced Files in This Document**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx)
- [index.astro](file://frontend-astro/src/pages/index.astro)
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
This document explains how the project achieves mobile-first responsiveness and touch-centric interaction design. It covers touch device detection, adaptive rendering for reduced motion and SSR environments, Lenis smooth scrolling tailored for mobile, and custom cursor behavior that degrades gracefully on touch devices. It also documents responsive breakpoints, touch target sizing, accessibility considerations, and performance strategies for mobile devices.

## Project Structure
The mobile responsiveness stack centers on:
- Hooks for SSR-safe capability detection and animation preferences
- A custom cursor that hides on touch devices and respects reduced motion
- Lenis smooth scrolling initialized in the main layout with mobile-friendly settings
- A horizontally scrollable section optimized via spring physics and requestAnimationFrame
- A mobile-first header with focus trapping and body scroll locking
- Accessibility overrides for reduced motion and focus styles

```mermaid
graph TB
subgraph "Hooks"
A["useIsTouchDevice.js"]
B["useAnimationPreference.js"]
C["useIsReactSnap.js"]
D["ssrSafe.js"]
end
subgraph "UI"
E["CustomCursor.jsx"]
F["HorizontalScroll.jsx"]
G["Header.jsx"]
end
subgraph "App Shell"
H["Layout.astro"]
I["accessibility.css"]
end
J["index.astro"]
A --> D
B --> D
C --> D
E --> A
E --> B
E --> C
F --> B
G --> J
H --> I
H --> E
H --> F
J --> G
```

**Diagram sources**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L1-L166)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)

**Section sources**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L1-L166)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)

## Core Components
- Touch device detection: SSR-safe hook that checks for touch capabilities and hydrates reliably.
- Animation preference detection: Centralized hook that respects OS reduced motion and bot environments.
- Custom cursor: Smooth mouse follower with hover effects that hides on touch devices and respects reduced motion.
- Lenis smooth scrolling: Integrated in the app shell with mobile-friendly settings and cleanup on route changes.
- Horizontal scroll section: Spring-driven horizontal content with fallback for reduced motion.
- Mobile navigation: Sticky header with body scroll lock, focus trap, and accessible ARIA attributes.
- Accessibility overrides: Reduced motion enforcement and focus-visible styles.

**Section sources**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L50-L105)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L1-L166)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)

## Architecture Overview
The mobile responsiveness architecture integrates SSR-safe capability detection, animation preferences, and platform-specific UI behaviors. The layout initializes Lenis smooth scrolling and applies accessibility overrides globally. Components opt-in to reduced motion and SSR-safe behavior.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Layout as "Layout.astro"
participant Cursor as "CustomCursor.jsx"
participant Scroll as "HorizontalScroll.jsx"
participant Header as "Header.jsx"
Browser->>Layout : Load HTML
Layout->>Layout : Check prefers-reduced-motion
Layout->>Layout : Initialize Lenis smooth scroll
Layout-->>Browser : Register GSAP ScrollTrigger
Browser->>Cursor : Render component
Cursor->>Cursor : Detect touch device and reduced motion
Cursor-->>Browser : Conditionally render or hide
Browser->>Scroll : Render horizontal section
Scroll->>Scroll : Observe dimensions and animate
Browser->>Header : Render navigation
Header->>Header : Lock body scroll and manage focus trap
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L50-L105)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L60-L103)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L21-L90)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L45-L91)

## Detailed Component Analysis

### Touch Device Detection
- Purpose: Determine if the device supports touch to adapt UI behavior.
- Implementation: Hook wraps an SSR-safe utility that checks for touch capabilities.
- Hydration safety: Uses lazy initialization and re-check on mount to avoid mismatches.

```mermaid
flowchart TD
Start(["Hook Mount"]) --> CheckSSR["Check SSR environment"]
CheckSSR --> IsSSR{"Server-side?"}
IsSSR --> |Yes| DefaultFalse["Return default false"]
IsSSR --> |No| RuntimeCheck["Runtime capability check"]
RuntimeCheck --> SetState["Set detected state"]
SetState --> End(["Return isTouch"])
DefaultFalse --> End
```

**Diagram sources**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L8-L18)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L26-L30)

**Section sources**
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L26-L30)

### Animation Preference Detection
- Purpose: Respect OS reduced motion and avoid bot environments.
- Implementation: Centralized hook that listens to media queries and detects bots.
- Consequences: Provides a shouldAnimate flag used by cursor and horizontal scroll.

```mermaid
flowchart TD
Init(["Initialize"]) --> ReducedMotion["Listen to prefers-reduced-motion"]
ReducedMotion --> BotCheck["Detect bot/headless"]
BotCheck --> Flags["Set flags and shouldAnimate"]
Flags --> End(["Consumers use shouldAnimate"])
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L54)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L45-L52)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L45-L52)

### Custom Cursor Adaptations for Touch Interfaces
- Behavior: Smooth mouse follower with hover scaling and color change.
- Touch adaptation: Hidden on touch devices and when reduced motion is preferred.
- Performance: Uses spring physics, passive listeners, and memoization.

```mermaid
sequenceDiagram
participant Window as "Window"
participant Cursor as "CustomCursor.jsx"
participant Utils as "Hooks & Utils"
Window->>Cursor : Mouse move
Cursor->>Cursor : Update positions with springs
Window->>Cursor : Hover over interactive element
Cursor->>Cursor : Scale up and change border
Window->>Cursor : Leave interactive element
Cursor->>Cursor : Reset scale and border
Utils->>Cursor : Touch device or reduced motion?
Cursor-->>Window : Hide if true
```

**Diagram sources**
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L35-L99)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)

**Section sources**
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)

### Lenis Smooth Scrolling for Mobile Devices
- Initialization: Performed in the layout script with mobile-friendly settings.
- Settings: Duration, easing, vertical direction, gesture direction, smooth enabled, smoothTouch disabled, touch multiplier.
- Integration: Syncs with GSAP ScrollTrigger and cleans up on page swaps.

```mermaid
sequenceDiagram
participant DOM as "DOM Ready"
participant Layout as "Layout.astro Script"
participant GSAP as "GSAP ScrollTrigger"
participant Lenis as "Lenis Instance"
DOM->>Layout : DOMContentLoaded
Layout->>Layout : Check prefers-reduced-motion
Layout->>Lenis : Create Lenis with mobile settings
Layout->>GSAP : Register ScrollTrigger
Lenis->>GSAP : Update on scroll events
GSAP->>Lenis : RAF loop integration
DOM-->>Layout : astro : page-load
Layout->>Layout : Cleanup Lenis and triggers
Layout->>Lenis : Recreate on new page load
```

**Diagram sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L59-L101)

**Section sources**
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L50-L105)

### Horizontal Scroll Section (Adaptive Interaction Patterns)
- Purpose: Provide a scroll-jacking horizontal experience with spring physics.
- Adaptive behavior: Falls back to native horizontal scrolling when animations are disabled.
- Dimensions: Uses ResizeObserver for robust measurement and requestAnimationFrame for efficient updates.

```mermaid
flowchart TD
Start(["Mount"]) --> Observe["Observe container and content widths"]
Observe --> RAF["Use RAF for scroll handler"]
RAF --> Calc["Compute scroll progress"]
Calc --> Spring["Apply spring transform"]
Spring --> Render["Render transformed track"]
ShouldAnimate{"shouldAnimate?"}
ShouldAnimate --> |No| Fallback["Native horizontal scroll"]
ShouldAnimate --> |Yes| Render
```

**Diagram sources**
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L21-L90)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L92-L131)

**Section sources**
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L1-L166)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)

### Mobile Navigation and Focus Management
- Body scroll lock: Prevents background scrolling when the mobile menu is open.
- Focus trap: Ensures keyboard navigation stays within the mobile menu.
- Accessibility: Proper ARIA attributes and labels for screen readers.

```mermaid
sequenceDiagram
participant User as "User"
participant Header as "Header.jsx"
participant DOM as "Document"
User->>Header : Open mobile menu
Header->>DOM : Set body overflow hidden
Header->>Header : Focus first focusable element
User->>Header : Press Tab
Header->>Header : Shift+Tab to last element
User->>Header : Press Escape
Header->>DOM : Restore body overflow
Header->>Header : Focus toggle button
```

**Diagram sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L45-L91)

**Section sources**
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)

### Responsive Breakpoints and Touch Target Sizing
- Breakpoints: Tailwind utilities define responsive behavior (e.g., column layouts, padding, typography).
- Touch targets: Buttons and links use adequate padding and spacing; focus-visible outlines ensure discoverability.
- Accessibility: Reduced motion media query enforces minimal motion; focus styles are visible and consistent.

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [index.astro](file://frontend-astro/src/pages/index.astro#L96-L131)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L106-L154)

## Dependency Analysis
The following diagram shows how core modules depend on each other to deliver mobile responsiveness.

```mermaid
graph LR
ssr["ssrSafe.js"] --> utouch["useIsTouchDevice.js"]
ssr --> uanim["useAnimationPreference.js"]
ssr --> urxsnap["useIsReactSnap.js"]
utouch --> cursor["CustomCursor.jsx"]
uanim --> cursor
urxsnap --> cursor
uanim --> hscroll["HorizontalScroll.jsx"]
layout["Layout.astro"] --> cursor
layout --> hscroll
header["Header.jsx"] --> indexpage["index.astro"]
```

**Diagram sources**
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L1-L166)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)

**Section sources**
- [ssrSafe.js](file://frontend-astro/src/utils/ssrSafe.js#L1-L135)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [useIsReactSnap.js](file://frontend-astro/src/hooks/useIsReactSnap.js#L1-L19)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L1-L166)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L1-L108)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L1-L217)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)

## Performance Considerations
- Battery life and thermal impact:
  - Lenis smooth scrolling is skipped when the OS prefers reduced motion.
  - Custom cursor and horizontal scroll sections respect shouldAnimate to avoid unnecessary GPU/CPU work.
  - Passive event listeners reduce scroll jank.
- Rendering efficiency:
  - requestAnimationFrame used in horizontal scroll to batch updates.
  - ResizeObserver replaces polling for layout changes.
  - memoization and stable callbacks minimize re-renders.
- SSR and hydration:
  - SSR-safe utilities prevent hydration mismatches.
  - Conditional rendering avoids heavy components on unsupported clients.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Cursor not appearing on desktop:
  - Verify reduced motion preference and touch device detection.
  - Confirm passive listeners are attached and default cursor is hidden.
- Horizontal scroll not moving:
  - Ensure shouldAnimate is true and container/content widths are measured.
  - Check RAF usage and spring configuration.
- Mobile menu not closing or focus issues:
  - Confirm body scroll lock is applied and focus trap is active.
  - Verify ARIA attributes and keyboard handling.
- Lenis not initializing:
  - Check prefers-reduced-motion media query and DOM ready events.
  - Ensure cleanup runs before swap and re-initiates after page load.

**Section sources**
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L60-L99)
- [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L21-L90)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx#L45-L91)
- [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L59-L101)

## Conclusion
The project implements a cohesive mobile-first strategy: SSR-safe capability detection, graceful degradation under reduced motion, Lenis smooth scrolling tuned for mobile, and adaptive UI components. These choices balance rich interactions with performance and accessibility across diverse devices and platforms.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples Index
- Touch-optimized navigation:
  - Mobile menu with body scroll lock and focus trap
  - See [Header.jsx](file://frontend-astro/src/components/Header.jsx#L45-L91)
- Swipe gestures:
  - Not implemented in the current codebase; consider adding a gesture library for swipe interactions
- Mobile-friendly animations:
  - Horizontal scroll with spring physics and fallback
  - See [HorizontalScroll.jsx](file://frontend-astro/src/components/HorizontalScroll.jsx#L1-L166)
- Lenis smooth scrolling:
  - Initialized in layout with mobile-friendly settings
  - See [Layout.astro](file://frontend-astro/src/layouts/Layout.astro#L59-L101)

[No sources needed since this section indexes examples without analyzing specific files]