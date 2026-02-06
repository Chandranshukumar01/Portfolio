# Animation System

<cite>
**Referenced Files in This Document**
- [package.json](file://frontend-astro/package.json)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx)
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx)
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

## Introduction
This document explains the animation system powering the portfolio site, focusing on three pillars:
- GSAP integration for scroll-driven storytelling
- Framer Motion implementation for page transitions and micro-interactions
- Performance-optimized animation patterns aligned with reduced motion and accessibility

It covers the kinetic hero animation with letter-by-letter effects, scrollytelling narrative sequences, micro-interactions, animation state management, timeline control, responsive behavior, composition patterns, performance monitoring, reduced motion support, page transitions, entrance animations, and interactive element animations. Guidance is included for optimization, browser compatibility, and accessibility for motion-sensitive users.

## Project Structure
The animation system spans React components and hooks:
- Components: KineticHero, ScrollytellingSection, PageTransition, AuroraBackground, FPSMonitor
- Hooks: useAnimationPreference, usePerformanceMonitoring, usePerformanceGate
- Dependencies: GSAP (with ScrollTrigger), @gsap/react, framer-motion

```mermaid
graph TB
subgraph "Dependencies"
GSAP["GSAP + ScrollTrigger"]
GSAPReact["@gsap/react"]
FM["Framer Motion"]
end
subgraph "Components"
KH["KineticHero.jsx"]
ST["ScrollytellingSection.jsx"]
PT["PageTransition.jsx"]
AB["AuroraBackground.jsx"]
FPS["FPSMonitor.jsx"]
end
subgraph "Hooks"
UAP["useAnimationPreference.js"]
UPM["usePerformanceMonitoring.js"]
UPG["usePerformanceGate.js"]
end
KH --> UAP
ST --> GSAP
ST --> GSAPReact
PT --> FM
AB --> UAP
FPS --> UPM
KH --> AB
ST --> UAP
PT --> UAP
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L11-L50)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx#L1-L170)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)

**Section sources**
- [package.json](file://frontend-astro/package.json#L11-L50)

## Core Components
- KineticHero: Letter-by-letter entrance, mouse-tracking spotlight, parallax image and floating card, deferred Aurora shader background, and reduced-motion-aware rendering.
- ScrollytellingSection: Scroll-triggered reveals with GSAP ScrollTrigger, staggered content, alternating parallax backgrounds, and lifecycle cleanup.
- PageTransition: Framer Motion-based page transitions (fade, slide, fade+scale) with reduced-motion awareness.
- useAnimationPreference: Centralized detection of reduced motion and bot environments to gate animations.
- AuroraBackground: Optional, deferred shader-based background for immersive hero visuals.
- FPSMonitor and performance hooks: Monitoring and gating mechanisms for performance-sensitive scenarios.

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L12-L267)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L22-L262)
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx#L10-L170)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)

## Architecture Overview
The system integrates two animation libraries:
- GSAP for scroll-driven sequences with precise timeline control and scrubbed effects
- Framer Motion for page transitions and micro-interactions with declarative variants

State management is centralized via a hook that detects user preferences and environment conditions, ensuring animations run only when appropriate. Deferred loading and requestIdleCallback strategies keep the hero responsive and fast.

```mermaid
sequenceDiagram
participant User as "User"
participant Hook as "useAnimationPreference"
participant Hero as "KineticHero"
participant GSAP as "ScrollytellingSection"
participant FM as "PageTransition"
User->>Hook : "Initialize"
Hook-->>Hero : "shouldAnimate"
Hero->>Hero : "Defer Aurora until idle"
Hero->>Hero : "Mouse move -> RAF update spotlight/parallax"
User->>GSAP : "Scroll"
GSAP->>GSAP : "ScrollTrigger scrub/reveal"
User->>FM : "Navigate"
FM->>FM : "Animate presence with variants"
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L32-L94)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx#L10-L56)

## Detailed Component Analysis

### Kinetic Hero Animation
- Letter-by-letter entrance: Text segments rendered as individual spans with staggered delays and fly-up animations.
- Interactive spotlight: Mouse movement updates a radial gradient spotlight with requestAnimationFrame throttling.
- Parallax elements: Image container and floating card translate slightly based on mouse position for depth.
- Deferred Aurora background: Heavy shader background is loaded lazily after idle time to preserve FCP/TTI.
- Reduced motion: All motion is gated by the central preference hook; when disabled, static visuals remain.

```mermaid
flowchart TD
Start(["Mount KineticHero"]) --> CheckAnim["Check shouldAnimate"]
CheckAnim --> |false| Static["Render static visuals"]
CheckAnim --> |true| IdleLoad["Defer Aurora with requestIdleCallback"]
IdleLoad --> ShowAurora["Show Aurora background"]
ShowAurora --> MouseMove["Attach mousemove listener"]
MouseMove --> RAF["Schedule RAF update"]
RAF --> UpdateSpotlight["Update spotlight gradient"]
RAF --> UpdateParallax["Update parallax transforms"]
UpdateSpotlight --> End(["Idle"])
UpdateParallax --> End
Static --> End
```

**Diagram sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L32-L94)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L12-L267)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx)

### Scrollytelling Narrative Sequences
- Scroll-driven reveals: Each narrative section fades in and moves upward as it enters the viewport, with scrubbed timing.
- Alternating parallax backgrounds: Background layers move at different speeds on even-numbered sections.
- Staggered nested content: List items inside sections reveal with a small horizontal offset and slight delay.
- Lifecycle management: ScrollTrigger instances are explicitly killed on unmount to prevent memory leaks during SPA navigation.

```mermaid
sequenceDiagram
participant User as "User"
participant ST as "ScrollytellingSection"
participant GSAP as "GSAP ScrollTrigger"
User->>ST : "Scroll down"
ST->>GSAP : "Init triggers per section"
GSAP->>GSAP : "On enter : fade + slide up"
GSAP->>GSAP : "Alternate sections : parallax background"
GSAP->>GSAP : "Nested items : staggered reveal"
User->>ST : "Leave page"
ST->>GSAP : "Kill all triggers"
```

**Diagram sources**
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)

**Section sources**
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L22-L262)

### Page Transitions and Entrance Animations
- Framer Motion variants define entrance/exit states for smooth transitions between pages.
- Three transition modes: fade, horizontal slide, and fade+scale, each with tailored easing and durations.
- Reduced-motion safety: When motion is reduced or environment is detected as a bot/test harness, transitions become instant.

```mermaid
sequenceDiagram
participant Router as "Router"
participant PT as "PageTransition"
participant FM as "Framer Motion"
Router->>PT : "Route change"
PT->>PT : "Read shouldAnimate"
PT->>FM : "Apply variants (initial -> animate)"
FM-->>Router : "Render new page"
Router->>PT : "Exit current route"
PT->>FM : "Apply exit variants"
FM-->>Router : "Unmount previous page"
```

**Diagram sources**
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx#L10-L56)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)

**Section sources**
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx#L10-L170)

### Animation State Management and Timeline Control
- Centralized preference detection: Reduced motion and bot detection inform whether animations should run.
- Component-level gating: Each animated component checks the preference flag before attaching listeners or initializing timelines.
- Cleanup: ScrollTrigger instances are killed on unmount; mousemove listeners are removed and RAF cycles canceled.

```mermaid
flowchart TD
Init(["App init"]) --> Pref["useAnimationPreference"]
Pref --> Flags{"shouldAnimate?"}
Flags --> |No| NoAnim["Skip timelines/listeners"]
Flags --> |Yes| Anim["Run timelines/listeners"]
Anim --> Cleanup["Unmount: kill triggers, remove listeners"]
NoAnim --> Cleanup
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L118-L121)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L88-L94)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L118-L121)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L88-L94)

### Micro-interactions
- Hover feedback: Buttons and social links scale and translate on hover for tactile response.
- Pulsing indicator: Status badges pulse to signal availability.
- Letter-by-letter entrance: Hero text letters fly upward with staggered delays for emphasis.

These interactions are lightweight and rely on CSS transitions and minimal JS to maintain responsiveness.

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L177-L218)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L147-L150)

### Composition Patterns
- Layered composition: Hero background (deferred Aurora), foreground content, and interactive overlays.
- Staggered reveals: Multiple elements animate in sequence to guide attention.
- Responsive timing: Durations and delays adapt to reduced-motion and environment flags.

Practical examples:
- Compose letter animations by mapping text to spans with incremental delays.
- Combine page transitions with micro-interactions by applying variants to containers and elements.
- Pair GSAP scrubbed effects with Framer Motion transitions for seamless navigation.

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L96-L109)
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx#L14-L41)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L96-L114)

## Dependency Analysis
- GSAP and ScrollTrigger: Used for scroll-driven storytelling with precise scrubbing and lifecycle control.
- @gsap/react: Provides React-friendly initialization and cleanup of GSAP timelines.
- Framer Motion: Handles page transitions and micro-interactions with declarative variants.
- Central preference hook: Shared across components to enforce reduced-motion and bot-safe behavior.

```mermaid
graph LR
UAP["useAnimationPreference.js"] --> KH["KineticHero.jsx"]
UAP --> ST["ScrollytellingSection.jsx"]
UAP --> PT["PageTransition.jsx"]
GSAP["GSAP + ScrollTrigger"] --> ST
GSAPReact["@gsap/react"] --> ST
FM["Framer Motion"] --> PT
KH --> AB["AuroraBackground.jsx"]
KH --> UAP
ST --> UAP
PT --> UAP
```

**Diagram sources**
- [package.json](file://frontend-astro/package.json#L16-L39)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L2-L12)
- [PageTransition.jsx](file://frontend-astro/src/components/PageTransition.jsx#L1-L4)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L10)

**Section sources**
- [package.json](file://frontend-astro/package.json#L16-L39)

## Performance Considerations
- Deferred heavy assets: Aurora background is loaded lazily after idle time to improve FCP/TTI.
- RequestAnimationFrame throttling: Mouse tracking updates are scheduled once per frame to avoid layout thrash.
- ScrollTrigger lifecycle: Triggers are explicitly killed on unmount to prevent memory leaks.
- Reduced-motion safety: Components fall back to static visuals when motion is reduced or environment is a bot.
- Performance monitoring: Dedicated FPS monitor and performance hooks enable gating and diagnostics.

Recommendations:
- Prefer CSS transforms and opacity for animations to leverage GPU acceleration.
- Use will-change or transform-style for complex layered animations.
- Keep animation durations reasonable; defer non-critical animations until idle.
- Monitor frame drops and disable heavy effects when thresholds are exceeded.

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L32-L40)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L42-L94)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L118-L121)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [usePerformanceMonitoring.js](file://frontend-astro/src/hooks/usePerformanceMonitoring.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)

## Troubleshooting Guide
Common issues and resolutions:
- Animations not playing:
  - Verify reduced motion preference and bot detection flags; ensure shouldAnimate resolves to true.
  - Confirm GSAP plugins are registered client-side and ScrollTrigger instances are not prematurely killed.
- Scroll-triggered content not revealing:
  - Check trigger and end positions; adjust start/end ratios for different viewport sizes.
  - Ensure cleanup runs on unmount to avoid stale triggers.
- Excessive jank or low FPS:
  - Reduce animation complexity or defer heavy effects until idle.
  - Use the FPS monitor to identify problematic components and apply gating.
- Accessibility concerns:
  - Respect reduced-motion preferences; avoid persistent auto-play loops.
  - Provide skip links and keyboard navigation to complement motion.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L118-L121)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)

## Conclusion
The animation system blends GSAP’s powerful scroll-driven capabilities with Framer Motion’s simplicity for page transitions and micro-interactions. Centralized preference detection ensures accessibility and performance across diverse environments. Deferred loading, lifecycle cleanup, and reduced-motion awareness create a robust, inclusive, and high-performance animation pipeline suitable for modern web applications.