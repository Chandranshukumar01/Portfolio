# Reduced Motion Support

<cite>
**Referenced Files in This Document**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css)
- [global.css](file://frontend-astro/src/styles/global.css)
- [premium.css](file://frontend-astro/src/styles/premium.css)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx)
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
This document explains the reduced motion support system implemented in the project. It covers how user preferences are detected via the prefers-reduced-motion media query, how CSS disables animations and transitions accordingly, and how a JavaScript hook provides programmatic access to animation preferences. It also documents how components adapt behavior using the hook, outlines fallback patterns and graceful degradation strategies, and provides guidance on browser compatibility, preference persistence, testing, and motion-inclusive design practices.

## Project Structure
The reduced motion system spans three layers:
- Detection and preference state: a React hook that reads the user’s OS/browser preference and exposes a convenience flag for animation decisions.
- Global CSS: media-query-based rules that disable or minimize motion when reduced motion is requested.
- Component adaptation: UI components conditionally apply motion variants based on the hook’s result.

```mermaid
graph TB
Hook["useAnimationPreference.js<br/>Detects prefers-reduced-motion and bot environments"] --> Components["Components<br/>AnimatedTooltip.jsx"]
CSSGlobal["global.css<br/>prefers-reduced-motion rules"] --> Components
CSSAccessibility["accessibility.css<br/>prefers-reduced-motion rules"] --> Components
CSSPremium["premium.css<br/>prefers-reduced-motion rules"] --> Components
Components --> Consumers["UI consumers<br/>Tooltip components"]
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L44-L44)
- [global.css](file://frontend-astro/src/styles/global.css#L46-L54)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [global.css](file://frontend-astro/src/styles/global.css#L1-L85)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [premium.css](file://frontend-astro/src/styles/premium.css#L1-L408)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L1-L256)

## Core Components
- useAnimationPreference hook
  - Purpose: Detects user preference for reduced motion and identifies bot/Lighthouse environments. Returns a safe default during SSR and updates after hydration.
  - Key outputs: prefersReducedMotion, isLighthouse, and shouldAnimate convenience flag.
  - Implementation highlights: Uses matchMedia to watch (prefers-reduced-motion: reduce), supports legacy Safari listeners, and sets shouldAnimate to false when reduced motion or bot is detected.
- CSS reduced motion enforcement
  - accessibility.css: Applies broad resets for animations/transitions and scroll-behavior when the user prefers reduced motion.
  - global.css: Adds a kill switch via a data attribute and a prefers-reduced-motion block that minimizes motion globally.
  - premium.css: Disables specific motion classes and native scroll-driven animations when reduced motion is enabled.
- Component adaptation
  - AnimatedTooltip.jsx: Reads shouldAnimate and switches between minimal opacity transitions and rich spring/transition variants.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [global.css](file://frontend-astro/src/styles/global.css#L34-L54)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L85-L120)

## Architecture Overview
The system integrates detection, CSS enforcement, and component-level adaptation. The flow below shows how a component uses the hook and how CSS reacts to the user’s preference.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Hook as "useAnimationPreference"
participant CSS as "CSS Media Queries"
participant Comp as "AnimatedTooltip"
Browser->>Hook : "matchMedia('(prefers-reduced-motion : reduce)')"
Hook-->>Comp : "shouldAnimate = !prefersReducedMotion && !isLighthouse"
CSS->>CSS : "Apply prefers-reduced-motion rules"
Comp->>Comp : "Render minimal/no-motion variants if shouldAnimate is false"
CSS-->>Browser : "Disable/shorten animations/transitions"
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L48)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L85-L120)
- [global.css](file://frontend-astro/src/styles/global.css#L46-L54)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)

## Detailed Component Analysis

### useAnimationPreference Hook
- Purpose: Centralized detection of reduced motion preference and bot/Lighthouse environments.
- Behavior:
  - On the client, subscribes to media query changes and updates state.
  - During SSR, returns safe defaults (assumes normal motion).
  - Detects bot/Lighthouse via user agent and WebDriver signals.
  - Exposes shouldAnimate as a convenience flag for downstream components.
- Edge cases:
  - Legacy Safari support via addListener/removeListener.
  - Guarded checks for window and navigator availability.

```mermaid
flowchart TD
Start(["Hook initialization"]) --> CheckEnv["Check environment (window/navigator)"]
CheckEnv --> HasEnv{"Environment available?"}
HasEnv --> |No| Defaults["SSR-safe defaults:<br/>prefersReducedMotion=false,<br/>isLighthouse=false"]
HasEnv --> |Yes| MM["Create matchMedia for '(prefers-reduced-motion: reduce)'"]
MM --> Subscribe["Subscribe to change events"]
Subscribe --> Update["Update prefersReducedMotion on change"]
Update --> BotCheck["Detect Lighthouse/bot via user agent/WebDriver"]
BotCheck --> Compute["Compute shouldAnimate = !prefersReducedMotion && !isLighthouse"]
Defaults --> Compute
Compute --> End(["Return {prefersReducedMotion,isLighthouse,shouldAnimate}"])
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)

### CSS Enforcement of Reduced Motion
- accessibility.css
  - Targets all pseudo-elements and applies extremely short animation durations, single iteration, near-zero transition durations, and resets scroll-behavior.
- global.css
  - Provides a fast-scan kill switch via a data attribute that disables animations and transitions for all descendants.
  - Includes a prefers-reduced-motion block that minimizes motion globally.
- premium.css
  - Disables specific motion classes and native scroll-driven animations when reduced motion is enabled.
  - Ensures content remains visible and interactive by forcing opacity and transform resets.

```mermaid
flowchart TD
UA["User OS/Browser sets prefers-reduced-motion"] --> MQ["Media Query Matches"]
MQ --> Apply["Apply reduced-motion rules"]
Apply --> ResetAnim["Set animation-duration/iteration to minimal"]
Apply --> ResetTrans["Set transition-duration to minimal"]
Apply --> ResetScroll["Reset scroll-behavior to auto"]
ResetAnim --> Visibility["Ensure visibility and interactivity"]
ResetTrans --> Visibility
ResetScroll --> Visibility
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [global.css](file://frontend-astro/src/styles/global.css#L34-L54)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [global.css](file://frontend-astro/src/styles/global.css#L34-L54)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)

### Component Adaptation Example: AnimatedTooltip
- Uses Floating UI for positioning and Framer Motion for animations.
- Reads shouldAnimate from the hook to choose between:
  - Minimal opacity transitions (no spring/complex easing).
  - Rich spring and transition variants with directional offsets and scaling.
- Falls back gracefully on invalid children by rendering a span with required attributes.

```mermaid
classDiagram
class AnimatedTooltip {
+props children
+props content
+props placement
+props delay
+props className
+props showArrow
+render()
}
class FloatingUI {
+autoUpdate()
+offset()
+flip()
+shift()
+arrow()
+useHover()
+useFocus()
+useDismiss()
+useClick()
}
class FramerMotion {
+motion.div
+AnimatePresence
+variants
}
class useAnimationPreference {
+prefersReducedMotion
+isLighthouse
+shouldAnimate
}
AnimatedTooltip --> FloatingUI : "uses"
AnimatedTooltip --> FramerMotion : "uses"
AnimatedTooltip --> useAnimationPreference : "reads shouldAnimate"
```

**Diagram sources**
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L31-L200)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)

**Section sources**
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L31-L200)

### Alternative Tooltip Implementation (Radix UI)
- The project also includes a Radix-based tooltip component that relies on CSS transitions and does not use motion libraries.
- This serves as a non-animated baseline for tooltips, complementing the reduced-motion strategy.

**Section sources**
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L1-L27)

## Dependency Analysis
- Hook-to-Components
  - AnimatedTooltip depends on useAnimationPreference for shouldAnimate.
- CSS-to-Hook
  - CSS rules are independent of the hook but align with the user’s OS preference.
- CSS-to-Components
  - Components should avoid relying solely on CSS for motion behavior; they must respect shouldAnimate to ensure consistent UX.

```mermaid
graph LR
Hook["useAnimationPreference.js"] --> Comp["AnimatedTooltip.jsx"]
CSSGlobal["global.css"] -.-> Comp
CSSAccess["accessibility.css"] -.-> Comp
CSSPremium["premium.css"] -.-> Comp
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L44-L44)
- [global.css](file://frontend-astro/src/styles/global.css#L46-L54)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L44-L44)
- [global.css](file://frontend-astro/src/styles/global.css#L46-L54)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)

## Performance Considerations
- Prefer CSS-based reduced motion rules for global effects; they are applied by the browser without JavaScript overhead.
- Components should avoid heavy JS-driven animations when shouldAnimate is false to prevent unnecessary work.
- Use minimal transition durations and single iterations in reduced-motion CSS to keep layout and paint costs low.
- Keep animation variants small and deterministic to reduce reflow and repaint.

## Troubleshooting Guide
- Issue: Animations still play despite reduced motion preference
  - Verify the media query is present and correctly scoped in CSS.
  - Confirm the hook is imported and used in the component.
  - Ensure shouldAnimate is respected in component logic.
- Issue: Tooltip flickers or jumps on open/close
  - Check that the component uses AnimatePresence and that minimal variants are applied when shouldAnimate is false.
- Issue: CSS rules not taking effect
  - Confirm the CSS files are included and loaded in the correct order.
  - Validate that the media query targets the correct value and variant.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L48)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L85-L120)
- [global.css](file://frontend-astro/src/styles/global.css#L46-L54)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [premium.css](file://frontend-astro/src/styles/premium.css#L386-L407)

## Conclusion
The project implements a robust reduced motion system by combining a centralized preference hook, global CSS rules, and component-level adaptations. This ensures that users who prefer reduced motion receive a predictable, motion-free experience while preserving rich motion for others. Components remain responsive to user preferences and environment signals, and the approach supports graceful degradation and inclusive design.

## Appendices

### Browser Compatibility Notes
- prefers-reduced-motion: Supported in all modern browsers. CSS media queries are applied by the browser regardless of JavaScript presence.
- matchMedia: Standardized API; legacy Safari requires addListener/removeListener fallback handled by the hook.
- Lighthouse/bot detection: Uses user agent and WebDriver signals to disable motion in automated runs.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L48)

### User Preference Persistence
- The user’s reduced motion preference is controlled by the OS or browser settings and reflected via the media query. The hook listens for changes and updates state dynamically.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L18-L36)

### Testing Methodologies
- Manual testing
  - Toggle the OS/browser reduced motion setting and verify CSS rules take effect.
  - Open components and confirm minimal/no-motion variants when shouldAnimate is false.
- Automated testing
  - Use the hook’s isLighthouse flag to simulate bot environments in tests.
  - Assert that shouldAnimate reflects the expected value under different media query states.

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L38-L48)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L85-L120)

### Practical Implementation Patterns
- Prefer CSS for global motion reduction; use shouldAnimate for component-specific behavior.
- Provide minimal variants (opacity-only) when reduced motion is enabled.
- Avoid relying solely on CSS for component motion; always check shouldAnimate in render logic.
- Use non-animated alternatives (e.g., Radix tooltip) as fallback baselines.

**Section sources**
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L85-L120)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L1-L27)