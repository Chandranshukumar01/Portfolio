# Progressive Disclosure & Information Architecture

<cite>
**Referenced Files in This Document**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx)
- [BioTabs.jsx](file://frontend-astro/src/components/BioTabs.jsx)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx)
- [index.astro](file://frontend-astro/src/pages/index.astro)
- [about.astro](file://frontend-astro/src/pages/about.astro)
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
This document explains progressive disclosure and information architecture strategies implemented in the frontend. It covers:
- TL;DR toggle system for concise summaries with expandable details
- Role-based filtering that adapts content presentation based on user roles and interests
- Tooltip and popover disclosure patterns that provide contextual information without overwhelming the interface
- Practical examples of expandable sections, accordion patterns, and layered information presentation
- Guidance on information hierarchy, cognitive load management, and content organization
- Best practices for revealing information progressively, managing content density, and maintaining usability across screen sizes and user contexts

## Project Structure
The progressive disclosure patterns are implemented primarily in the frontend-astro/src/components directory and pages under frontend-astro/src/pages. Key modules include:
- Disclosure toggles and expandable sections
- Role-based filters and navigation
- Tooltips and contextual help
- Animation preferences and fast-scan mode
- Scroll-driven storytelling and layered narratives

```mermaid
graph TB
subgraph "UI Components"
TLDR["TLDRToggle.jsx"]
RoleF["RoleFilter.jsx"]
TooltipRadix["ui/tooltip.jsx"]
AnimTooltip["AnimatedTooltip.jsx"]
FastScan["FastScanToggle.jsx"]
BioTabs["BioTabs.jsx"]
CaseStudy["CaseStudyContent.jsx"]
ScrollTell["ScrollytellingSection.jsx"]
ProjNarr["ProjectNarrative.jsx"]
end
subgraph "Hooks & Stores"
AnimPref["useAnimationPreference.js"]
FastStore["fastScanStore.js"]
end
subgraph "Pages"
Home["index.astro"]
About["about.astro"]
end
TLDR --> AnimPref
RoleF --> AnimPref
AnimTooltip --> AnimPref
FastScan --> FastStore
BioTabs --> FastStore
CaseStudy --> AnimPref
ScrollTell --> AnimPref
Home --> TLDR
Home --> RoleF
About --> BioTabs
About --> CaseStudy
About --> ScrollTell
About --> ProjNarr
```

**Diagram sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L1-L27)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L1-L256)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L1-L64)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L1-L315)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)
- [BioTabs.jsx](file://frontend-astro/src/components/BioTabs.jsx#L1-L46)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L1-L97)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)
- [about.astro](file://frontend-astro/src/pages/about.astro#L1-L256)

**Section sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L1-L197)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L1-L256)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L1-L64)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L1-L315)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)
- [BioTabs.jsx](file://frontend-astro/src/components/BioTabs.jsx#L1-L46)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L1-L97)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)
- [about.astro](file://frontend-astro/src/pages/about.astro#L1-L256)

## Core Components
- TL;DR Toggle: Provides a “TL;DR” summary that is always visible, with an expandable details section below. Supports animation preferences and customizable labels.
- Expandable Section: A generic accordion-style section with optional variants (default, compact, card) and smooth transitions.
- Role Filter: Lets users filter content by perspective (All, Technical, Business, Integrated) with visual indicators and optional compact inline variant.
- Tooltips: Radix-based tooltip primitives and a premium AnimatedTooltip with Floating UI positioning, arrow support, and device-aware interactions.
- Fast Scan Toggle: A global toggle to enable a high-density, animation-light mode, surfaced via a tooltip for discoverability.
- Scrollytelling Section: Scroll-driven narrative with progressive reveals, parallax backgrounds, and cleanup to prevent memory leaks.
- Project Narrative: Structured presentation of Problem → Solution → Tech → Outcome for quick comprehension.

**Section sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L6-L112)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L114-L183)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L5-L129)
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L1-L27)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L20-L256)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L13-L64)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L14-L262)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L5-L97)

## Architecture Overview
Progressive disclosure relies on:
- Centralized animation preference detection to respect user needs and bot environments
- Global fast-scan store to toggle high-density presentation
- Component-level expand/collapse state with motion variants
- Role-based filtering to segment content by user perspective
- Scroll-driven storytelling to layer information as users navigate

```mermaid
sequenceDiagram
participant User as "User"
participant TLDR as "TLDRToggle"
participant AnimHook as "useAnimationPreference"
participant Store as "fastScanStore"
User->>TLDR : Click "Read More"
TLDR->>AnimHook : Check shouldAnimate
AnimHook-->>TLDR : { shouldAnimate }
TLDR-->>User : Expanded content with transition
User->>Store : Toggle Fast Scan
Store-->>User : Updates global data-fast-scan attribute
Store-->>User : Sets --reduced-motion CSS variable
```

**Diagram sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L30-L52)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L16-L36)

## Detailed Component Analysis

### TL;DR Toggle and Expandable Section
- TL;DR Toggle displays a concise summary and a button to expand details. It supports:
  - Custom labels for summary, expand, and collapse actions
  - Default expanded state
  - Conditional animations based on user’s reduced motion and bot detection
- Expandable Section provides a reusable accordion pattern with:
  - Variant styling (default, compact, card)
  - Smooth enter/exit transitions
  - Accessible aria-expanded attributes

```mermaid
flowchart TD
Start(["User clicks toggle"]) --> CheckAnim["Check shouldAnimate"]
CheckAnim --> IsAnim{"Animations allowed?"}
IsAnim --> |No| CollapseNoAnim["Set collapsed state<br/>opacity:0,height:0"]
IsAnim --> |Yes| CollapseWithAnim["Set collapsed state<br/>with transitions"]
CollapseNoAnim --> Render["Render children with overflow hidden"]
CollapseWithAnim --> Render
Render --> End(["Expanded content visible"])
```

**Diagram sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L33-L52)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L94-L110)

**Section sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L6-L112)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L114-L183)

### Role-Based Filtering
- RoleFilter offers:
  - A set of role buttons (All, Technical, Business, Integrated)
  - Color-coded active/inactive states and icons
  - Optional compact inline variant
  - A custom hook useRoleFilter to filter project lists by active role
- The filter adapts content to the user’s perspective, enabling “Why before What” framing.

```mermaid
flowchart TD
SelectRole["User selects role"] --> UpdateActive["Update activeRole"]
UpdateActive --> FilterProjects["filterProjects(projects)"]
FilterProjects --> RenderFiltered["Render filtered projects"]
```

**Diagram sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L174-L194)

**Section sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L5-L129)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L130-L171)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L172-L197)

### Tooltip and Popover Patterns
- Radix Tooltip primitives provide lightweight, accessible tooltips with automatic positioning and animations.
- AnimatedTooltip extends this with:
  - Floating UI for robust placement and arrow rendering
  - Device-aware interactions (hover on desktop, click on mobile)
  - Reduced-motion safety and spring-based animations
  - Specialized BusinessTooltip for “Why before What” explanations

```mermaid
sequenceDiagram
participant User as "User"
participant Trigger as "TooltipTrigger"
participant Floating as "Floating UI"
participant Tooltip as "AnimatedTooltip"
User->>Trigger : Hover/Focus/Click
Trigger->>Floating : Compute placement
Floating->>Tooltip : Render with variants
Tooltip-->>User : Show tooltip with arrow
```

**Diagram sources**
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L6-L26)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L47-L83)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L154-L199)

**Section sources**
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L1-L27)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L20-L256)

### Fast Scan Mode and Animation Preferences
- FastScanToggle integrates with a global store to:
  - Persist user preference in localStorage
  - Apply a data-fast-scan attribute to the document element
  - Force reduced motion for accessibility and performance
- useAnimationPreference centralizes detection of reduced motion and bot environments, returning a shouldAnimate flag used across components.

```mermaid
stateDiagram-v2
[*] --> Off
Off --> On : "toggleFastScan()"
On --> Off : "toggleFastScan()"
note right of Off
data-fast-scan="false"
--reduced-motion="0"
end note
note right of On
data-fast-scan="true"
--reduced-motion="1"
end note
```

**Diagram sources**
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L12-L36)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L64)

**Section sources**
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L13-L64)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)

### Scroll-Driven Storytelling and Layered Narratives
- ScrollytellingSection uses GSAP ScrollTrigger to:
  - Reveal sections progressively as the user scrolls
  - Add parallax backgrounds and staggered item reveals
  - Explicitly kill triggers on unmount to prevent memory leaks
- CaseStudyContent organizes a layered narrative around a project, with navigation and structured sections.
- BioTabs switches between perspectives (Hybrid, Technical, Business) and can collapse to a single-line fast-scan view.

```mermaid
flowchart TD
Init["Initialize GSAP + ScrollTrigger"] --> Observe["Observe .scroll-section elements"]
Observe --> Reveal["Fade + slide in on viewport"]
Reveal --> Parallax["Parallax background on even sections"]
Parallax --> Stagger["Stagger nested .scroll-item reveals"]
Stagger --> Cleanup["Kill triggers on unmount"]
```

**Diagram sources**
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L26-L52)
- [BioTabs.jsx](file://frontend-astro/src/components/BioTabs.jsx#L8-L14)

**Section sources**
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L14-L262)
- [CaseStudyContent.jsx](file://frontend-astro/src/components/CaseStudyContent.jsx#L18-L315)
- [BioTabs.jsx](file://frontend-astro/src/components/BioTabs.jsx#L1-L46)

### Practical Examples and Usage Patterns
- TL;DR Toggle: Use for dense paragraphs or long-form reasoning blocks where users can opt into details.
- Expandable Section: Use for FAQ, feature breakdowns, or modular content panels.
- Role Filter: Use on portfolio grids or listings to let users tailor content to their interest.
- Tooltips: Use for brief definitions, context cues, or “Why this matters” explanations.
- Fast Scan Toggle: Use as a global control to reduce cognitive load and improve scanning speed.
- Scrollytelling: Use for immersive case studies or narrative-driven content.
- Project Narrative: Use to present a standardized Problem → Solution → Tech → Outcome structure.

**Section sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L6-L112)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L5-L129)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L20-L256)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L13-L64)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L14-L262)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L5-L97)

## Dependency Analysis
- Components depend on centralized animation preferences to respect user settings and bot environments.
- Fast scan mode propagates through a global store to document attributes and CSS variables.
- Role filtering is decoupled from content rendering via a dedicated hook that filters project lists.
- Scroll-driven components register and clean up GSAP resources to avoid memory leaks.

```mermaid
graph LR
AnimPref["useAnimationPreference.js"] --> TLDR["TLDRToggle.jsx"]
AnimPref --> ScrollTell["ScrollytellingSection.jsx"]
AnimPref --> AnimTooltip["AnimatedTooltip.jsx"]
FastStore["fastScanStore.js"] --> FastScan["FastScanToggle.jsx"]
FastStore --> BioTabs["BioTabs.jsx"]
RoleHook["useRoleFilter (RoleFilter.jsx)"] --> FilterProj["filterProjects()"]
Pages["Pages (index.astro, about.astro)"] --> TLDR
Pages --> RoleF["RoleFilter.jsx"]
Pages --> BioTabs
Pages --> CaseStudy["CaseStudyContent.jsx"]
Pages --> ScrollTell
Pages --> ProjNarr["ProjectNarrative.jsx"]
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L55)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L30-L31)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L25-L26)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L44-L45)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L16-L36)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L23)
- [BioTabs.jsx](file://frontend-astro/src/components/BioTabs.jsx#L6-L6)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L174-L194)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)
- [about.astro](file://frontend-astro/src/pages/about.astro#L1-L256)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L1-L37)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L174-L194)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L290)
- [about.astro](file://frontend-astro/src/pages/about.astro#L1-L256)

## Performance Considerations
- Respect reduced motion and bot environments to avoid unnecessary animations.
- Clean up scroll-triggered animations on route changes to prevent memory leaks.
- Prefer compact presentations (e.g., fast scan mode) for dense content to reduce layout thrashing.
- Use device-aware interactions (hover vs. click) to optimize UX across input modalities.
- Minimize layout shifts by keeping TL;DR summaries visible and using measured transitions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Tooltips not appearing:
  - Ensure TooltipProvider wraps interactive elements.
  - Verify Floating UI context is properly initialized and portal rendering occurs.
- Scroll-driven content not animating:
  - Confirm shouldAnimate is true and GSAP plugins are registered client-side.
  - Verify ScrollTrigger targets exist and cleanup runs on unmount.
- Fast scan mode not persisting:
  - Check localStorage availability and that the store subscribes to state changes.
  - Confirm document attributes and CSS variables are applied.

**Section sources**
- [tooltip.jsx](file://frontend-astro/src/components/ui/tooltip.jsx#L6-L26)
- [AnimatedTooltip.jsx](file://frontend-astro/src/components/AnimatedTooltip.jsx#L47-L83)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L16-L36)

## Conclusion
The frontend implements a cohesive progressive disclosure strategy:
- TL;DR toggles and expandable sections let users control depth of engagement
- Role filters tailor content to user perspectives
- Tooltips and animated tooltips deliver contextual help without clutter
- Fast scan mode reduces cognitive load and improves scanning
- Scroll-driven storytelling layers information for immersive experiences
Centralized animation preferences and a global fast-scan store ensure consistent, accessible behavior across components.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Best practices:
  - Always provide a concise summary first; defer details behind a toggle
  - Use role filters to segment content and avoid overwhelming users
  - Keep tooltips brief and actionable; reserve detailed explanations for expandable sections
  - Respect reduced motion and disable heavy animations when appropriate
  - Use scroll-driven reveals sparingly and clean up resources on route changes
  - Maintain consistent information hierarchy and visual rhythm across screens

[No sources needed since this section provides general guidance]