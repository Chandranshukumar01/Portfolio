# Accessibility & User Experience

<cite>
**Referenced Files in This Document**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx)
- [tabs.jsx](file://frontend-astro/src/components/ui/tabs.jsx)
- [accordion.jsx](file://frontend-astro/src/components/ui/accordion.jsx)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx)
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx)
- [input.jsx](file://frontend-astro/src/components/ui/input.jsx)
- [label.jsx](file://frontend-astro/src/components/ui/label.jsx)
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx)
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
This document explains the portfolio’s commitment to inclusive design and accessible user experience. It covers reduced motion support, keyboard navigation, screen reader compatibility, user preference management, progressive disclosure patterns, role-based filtering, and mobile responsiveness. It also outlines WCAG-aligned ARIA labeling, semantic HTML usage, testing methodologies, and best practices for maintaining accessibility across components and interactions.

## Project Structure
The accessibility system is implemented across three layers:
- Global CSS for OS-level reduced motion enforcement, focus styles, and visually hidden text
- Hooks for detecting user preferences and device capabilities
- UI components leveraging Radix UI primitives and Framer Motion for accessible, adaptive interactions

```mermaid
graph TB
subgraph "Global Styles"
AC["accessibility.css"]
end
subgraph "Hooks"
UAP["useAnimationPreference.js"]
UPG["usePerformanceGate.js"]
UITD["useIsTouchDevice.js"]
end
subgraph "UI Components"
TLDR["TLDRToggle.jsx"]
RF["RoleFilter.jsx"]
TABS["ui/tabs.jsx"]
ACC["ui/accordion.jsx"]
DLG["ui/dialog.jsx"]
DRW["ui/drawer.jsx"]
BTN["ui/button.jsx"]
INP["ui/input.jsx"]
LAB["ui/label.jsx"]
FRM["ui/form.jsx"]
TIP["ui/tooltip.jsx"]
POP["ui/popover.jsx"]
end
AC --> TLDR
AC --> RF
AC --> TABS
AC --> ACC
AC --> DLG
AC --> DRW
AC --> BTN
AC --> INP
AC --> LAB
AC --> FRM
AC --> TIP
AC --> POP
UAP --> TLDR
UAP --> RF
UPG --> TLDR
UITD --> RF
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [tabs.jsx](file://frontend-astro/src/components/ui/tabs.jsx#L1-L42)
- [accordion.jsx](file://frontend-astro/src/components/ui/accordion.jsx#L1-L42)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L1-L91)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L1-L49)
- [input.jsx](file://frontend-astro/src/components/ui/input.jsx#L1-L20)
- [label.jsx](file://frontend-astro/src/components/ui/label.jsx#L1-L17)
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx#L1-L134)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L1-L27)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L1-L28)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [tabs.jsx](file://frontend-astro/src/components/ui/tabs.jsx#L1-L42)
- [accordion.jsx](file://frontend-astro/src/components/ui/accordion.jsx#L1-L42)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L1-L91)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L1-L49)
- [input.jsx](file://frontend-astro/src/components/ui/input.jsx#L1-L20)
- [label.jsx](file://frontend-astro/src/components/ui/label.jsx#L1-L17)
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx#L1-L134)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L1-L27)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L1-L28)

## Core Components
- Reduced motion enforcement via OS preference and global CSS
- Centralized animation preference detection and bot-aware toggling
- Progressive disclosure with TL;DR summaries and expandable sections
- Role-based filtering with “Why before What” perspective
- Accessible form controls with ARIA integration and semantic labeling
- Keyboard-first focus management and visible focus indicators
- Screen reader support with sr-only utilities and ARIA attributes
- Mobile-first responsive patterns using drawers and adaptive components

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx#L1-L134)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L1-L49)
- [input.jsx](file://frontend-astro/src/components/ui/input.jsx#L1-L20)
- [label.jsx](file://frontend-astro/src/components/ui/label.jsx#L1-L17)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L1-L91)

## Architecture Overview
The accessibility architecture centers on a preference detection layer and a UI layer that adapts behavior and presentation accordingly. The global CSS ensures OS-level reduced motion overrides and focus visibility. Components consume hooks to decide whether to animate, how to present content, and how to label interactive elements for assistive technologies.

```mermaid
sequenceDiagram
participant OS as "Operating System"
participant CSS as "accessibility.css"
participant Hook as "useAnimationPreference.js"
participant Gate as "usePerformanceGate.js"
participant UI as "Components"
OS-->>CSS : "prefers-reduced-motion"
CSS-->>UI : "Global reduced motion overrides"
Hook-->>UI : "prefersReducedMotion, isLighthouse, shouldAnimate"
Gate-->>UI : "meetsThreshold, systemMetrics"
UI-->>UI : "Adaptive rendering and ARIA attributes"
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)

## Detailed Component Analysis

### Reduced Motion Support System
- OS-level reduced motion enforcement via media query in global CSS
- Centralized detection of user preference and bot environments
- Adaptive animation toggling across components using a convenience flag

```mermaid
flowchart TD
Start(["Mount useAnimationPreference"]) --> CheckOS["Check OS reduced motion preference"]
CheckOS --> SetFlag["Set prefersReducedMotion"]
SetFlag --> DetectBot["Detect Lighthouse/bot via user agent/webdriver"]
DetectBot --> Compute["Compute shouldAnimate = !prefersReducedMotion && !isLighthouse"]
Compute --> End(["Provide shouldAnimate to consumers"])
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)

### Keyboard Navigation Implementation
- Focus visibility via global focus styles
- Components built with Radix UI primitives that manage focus semantics
- Buttons and form controls expose focus-visible rings and keyboard operability

```mermaid
sequenceDiagram
participant User as "Keyboard User"
participant UI as "Radix UI Component"
participant Focus as " : focus-visible"
User->>UI : "Tab to interactive element"
UI->>Focus : "Apply focus-visible outline"
Focus-->>User : "Visible focus indicator"
User->>UI : "Activate with Enter/Space"
UI-->>User : "Expected action outcome"
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L29-L33)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L7-L35)
- [tabs.jsx](file://frontend-astro/src/components/ui/tabs.jsx#L19-L27)
- [accordion.jsx](file://frontend-astro/src/components/ui/accordion.jsx#L14-L28)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L26-L44)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L25)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L12-L23)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L29-L33)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L7-L35)
- [tabs.jsx](file://frontend-astro/src/components/ui/tabs.jsx#L19-L27)
- [accordion.jsx](file://frontend-astro/src/components/ui/accordion.jsx#L14-L28)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L26-L44)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L25)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L12-L23)

### Screen Reader Compatibility Features
- ARIA attributes on interactive elements (e.g., aria-expanded, aria-invalid, aria-describedby)
- Semantic labeling via associated labels and form contexts
- Screen reader-only text utilities for off-screen descriptions

```mermaid
classDiagram
class FormControls {
+aria-invalid
+aria-describedby
+htmlFor association
}
class Dialog {
+sr-only close label
+Overlay + Content
}
class Drawer {
+Portal + Overlay + Content
}
class TLDR {
+aria-expanded
}
class RoleFilter {
+aria-expanded
}
FormControls <.. Dialog : "uses"
FormControls <.. Drawer : "uses"
TLDR <.. Dialog : "uses"
RoleFilter <.. Dialog : "uses"
```

**Diagram sources**
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx#L73-L88)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L37-L42)
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L28-L42)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L75-L92)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L84-L117)

**Section sources**
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx#L60-L88)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L37-L42)
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L28-L42)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L75-L92)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L84-L117)

### User Preference Management System
- Centralized detection of reduced motion and bot environments
- Performance gate evaluation based on device capabilities and network conditions
- Touch-device detection for adaptive affordances

```mermaid
flowchart TD
Init(["Initialize hooks"]) --> Pref["useAnimationPreference"]
Init --> Gate["usePerformanceGate"]
Init --> Touch["useIsTouchDevice"]
Pref --> Decide["shouldAnimate decision"]
Gate --> Threshold["evaluateGate(systemMetrics)"]
Touch --> UI["Adaptive UI behavior"]
Decide --> Components["Components adapt"]
Threshold --> Components
UI --> Components
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L8-L18)

### Progressive Disclosure Patterns
- TL;DR toggle pattern: concise summary visible first, expandable detailed content
- Expandable sections with optional variants and adaptive animations
- ARIA attributes to communicate expanded/collapsed state

```mermaid
sequenceDiagram
participant User as "User"
participant TLDR as "TLDRToggle"
participant Motion as "Framer Motion"
User->>TLDR : "Click expand button"
TLDR->>TLDR : "set isExpanded = true"
TLDR->>Motion : "Animate open with variants"
Motion-->>User : "Reveal detailed content"
User->>TLDR : "Click collapse button"
TLDR->>Motion : "Animate close"
Motion-->>User : "Hide detailed content"
```

**Diagram sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L19-L112)

**Section sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L19-L112)

### Role-Based Filtering and Content Organization
- Perspective-driven filtering (“Why before What”) with active state indication
- Compact and full variants for different contexts
- Color and icon mapping for cognitive accessibility

```mermaid
flowchart TD
Start(["Render RoleFilter"]) --> Options["Render filter buttons"]
Options --> Click{"User clicks a role"}
Click --> Update["onRoleChange(activeRole)"]
Update --> Filter["filterProjects()"]
Filter --> Display["Display filtered content"]
```

**Diagram sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L126)

**Section sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L126)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L174-L194)

### Mobile Responsiveness Strategies
- Drawer component for bottom-sheet modality on small screens
- Adaptive overlays and portals for modal content
- Touch-friendly affordances and gesture support

```mermaid
sequenceDiagram
participant User as "Mobile User"
participant Drawer as "Drawer"
participant Portal as "DrawerPortal"
User->>Drawer : "Open"
Drawer->>Portal : "Render overlay/content"
Portal-->>User : "Bottom sheet appears"
User->>Drawer : "Close"
Drawer-->>User : "Dismiss with overlay tap"
```

**Diagram sources**
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L6-L42)

**Section sources**
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L6-L42)

### WCAG Compliance and ARIA Labeling
- ARIA attributes on interactive elements (e.g., aria-expanded, aria-invalid)
- Semantic labeling via labels and form contexts
- Screen reader-only text for non-decorative actions
- Focus management aligned with keyboard navigation expectations

Practical examples:
- Dialog close button includes a screen reader-only label for assistive technologies.
- Form controls associate labels with inputs and expose ARIA attributes for error states.
- Interactive lists and triggers use ARIA attributes to reflect state changes.

**Section sources**
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L37-L42)
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx#L60-L88)
- [tabs.jsx](file://frontend-astro/src/components/ui/tabs.jsx#L19-L27)
- [accordion.jsx](file://frontend-astro/src/components/ui/accordion.jsx#L14-L28)

### Semantic HTML Usage
- Semantic form elements and labels
- Headings and landmarks structured for screen reader navigation
- Buttons and inputs use native elements to inherit accessible semantics

**Section sources**
- [input.jsx](file://frontend-astro/src/components/ui/input.jsx#L5-L16)
- [label.jsx](file://frontend-astro/src/components/ui/label.jsx#L11-L14)
- [button.jsx](file://frontend-astro/src/components/ui/button.jsx#L37-L45)

## Dependency Analysis
The accessibility system exhibits low coupling and high cohesion:
- Global CSS enforces OS-level behavior uniformly
- Hooks encapsulate preference and capability detection
- UI components depend on hooks and Radix primitives for accessible behavior

```mermaid
graph LR
CSS["accessibility.css"] --> C1["TLDRToggle.jsx"]
CSS --> C2["RoleFilter.jsx"]
CSS --> C3["ui/*"]
Hook1["useAnimationPreference.js"] --> C1
Hook1 --> C2
Hook2["usePerformanceGate.js"] --> C1
Hook3["useIsTouchDevice.js"] --> C2
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [useIsTouchDevice.js](file://frontend-astro/src/hooks/useIsTouchDevice.js#L1-L21)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)

## Performance Considerations
- Reduced motion and bot detection prevent unnecessary animations
- Performance gate evaluates CPU/memory/network conditions to enable advanced effects
- SSR-safe hooks avoid hydration mismatches and ensure consistent behavior

Recommendations:
- Prefer static content for users with reduced motion or low-performance devices
- Defer heavy animations until after initial load and user interaction
- Use adaptive thresholds to balance richness and performance

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L20-L51)

## Troubleshooting Guide
Common issues and resolutions:
- Animations not respecting reduced motion
  - Ensure OS-level reduced motion is enabled and global CSS is loaded
  - Verify shouldAnimate flag is respected by components
- Focus not visible or inconsistent
  - Confirm :focus-visible styles are applied and not overridden
  - Use Radix UI primitives for predictable focus behavior
- Screen reader confusion with interactive states
  - Add aria-expanded to expandable regions
  - Use aria-invalid and aria-describedby for form controls
- Mobile usability problems
  - Replace overlays with drawers on small screens
  - Increase touch target sizes and spacing

Testing methodologies:
- Use operating system reduced motion setting to validate global overrides
- Navigate with keyboard only to verify focus order and visibility
- Run screen readers (NVDA, VoiceOver) to verify labels and announcements
- Audit forms for proper labeling and error communication
- Measure interactivity on low-power devices using performance gate insights

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L3-L14)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L29-L33)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L37-L42)
- [form.jsx](file://frontend-astro/src/components/ui/form.jsx#L73-L88)
- [drawer.jsx](file://frontend-astro/src/components/ui/drawer.jsx#L28-L42)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L133)

## Conclusion
The portfolio’s accessibility and UX strategy integrates OS-level reduced motion enforcement, centralized preference detection, and adaptive UI components. By leveraging Radix UI primitives, semantic HTML, and ARIA attributes, the system delivers inclusive experiences across devices and abilities. Progressive disclosure, role-based filtering, and mobile-first patterns further enhance usability. Consistent testing and adherence to WCAG principles ensure robust, future-proof accessibility.

## Appendices
- Practical examples
  - TL;DR toggle with aria-expanded and adaptive animations
  - Role filter with active state indication and color coding
  - Dialog with screen reader-only close label and portal rendering
  - Form with labeled inputs, aria-invalid, and descriptive help text
- Best practices
  - Always pair labels with inputs
  - Use ARIA attributes to reflect state changes
  - Respect reduced motion and performance constraints
  - Design for keyboard-first navigation
  - Test with assistive technologies regularly