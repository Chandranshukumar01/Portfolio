# Dual Perspective Architecture

<cite>
**Referenced Files in This Document**
- [index.astro](file://frontend-astro/src/pages/index.astro)
- [technical.astro](file://frontend-astro/src/pages/technical.astro)
- [business.astro](file://frontend-astro/src/pages/business.astro)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx)
- [mock.ts](file://frontend-astro/src/data/mock.ts)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx)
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
This document explains the dual perspective architecture that powers the portfolio’s three-view navigation system. It covers:
- Technical depth: how pathway-based navigation and role-based filtering are implemented
- Business impact: how “Why Before What” storytelling aligns technical achievements with business outcomes
- Integrated perspective: how the system adapts content for different stakeholder needs
- Progressive disclosure patterns and performance gating
- Concrete examples from the codebase and how they work together

## Project Structure
The dual perspective architecture spans three main areas:
- Pages: dedicated entry points for each view (technical, business, integrated)
- Components: reusable UI and logic for filtering, presentation, and adaptive experiences
- Data and hooks: shared models, animation preferences, and performance gating

```mermaid
graph TB
subgraph "Pages"
IDX["index.astro"]
TECH["technical.astro"]
BUS["business.astro"]
INT["integrated.astro"]
end
subgraph "Components"
RF["RoleFilter.jsx"]
PG["ProjectGallery.jsx"]
PC["ProjectCard.jsx"]
TBB["TechBusinessBridge.jsx"]
PN["ProjectNarrative.jsx"]
SC["ScrollytellingSection.jsx"]
end
subgraph "Data & Hooks"
MOCK["mock.ts"]
UPG["usePerformanceGate.js"]
UAP["useAnimationPreference.js"]
FSM["fastScanStore.js"]
FST["FastScanToggle.jsx"]
end
IDX --> RF
TECH --> PG
BUS --> PG
INT --> SC
PG --> RF
PG --> PC
PC --> PN
PC --> TBB
SC --> PN
PG --> FSM
SC --> UAP
PG --> UAP
RF --> MOCK
PG --> MOCK
SC --> MOCK
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L10-L114)
- [business.astro](file://frontend-astro/src/pages/business.astro#L10-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L11-L57)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L126)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L22-L262)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L60-L87)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L64)

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L10-L114)
- [business.astro](file://frontend-astro/src/pages/business.astro#L10-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L11-L57)

## Core Components
- Three entry pages define the navigation pillars:
  - Technical: focuses on engineering depth and data science
  - Business: emphasizes strategy, finance, and analytics
  - Integrated: showcases hybrid projects and cross-domain impact
- RoleFilter enables users to switch perspectives dynamically
- ProjectGallery orchestrates filtering, transitions, and progressive disclosure
- ProjectCard renders individual projects with adaptive layouts
- TechBusinessBridge and ProjectNarrative implement the “Why Before What” approach
- ScrollytellingSection delivers immersive, scroll-driven storytelling for integrated deep-dives
- Performance hooks and stores enable progressive disclosure and performance gating

**Section sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L22-L262)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)

## Architecture Overview
The system separates concerns across views while sharing a unified filtering and presentation layer. Users can:
- Choose a lens from the homepage (Technical, Business, Integrated)
- Switch roles within a page to refine content
- Opt into a high-density, animation-light mode for quick scanning
- Experience adaptive storytelling that prioritizes business translation (“Why”) before technical details (“What”)

```mermaid
sequenceDiagram
participant U as "User"
participant H as "Homepage (index.astro)"
participant P as "Page (technical/business/integrated)"
participant G as "ProjectGallery"
participant F as "RoleFilter"
participant C as "ProjectCard"
participant N as "ProjectNarrative"
U->>H : "Open portfolio"
H-->>U : "Pathway cards (Technical/Business/Integrated)"
U->>P : "Click a pathway"
P->>G : "Render with initialRole"
G->>F : "Show role filter"
U->>F : "Select role (all/technical/business/integrated)"
F-->>G : "onRoleChange callback"
G->>G : "startTransition + filterProjects"
G-->>U : "Animated list updates"
U->>C : "Click project"
C->>N : "Display Why/What/Outcome narrative"
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L95-L132)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L109-L114)
- [business.astro](file://frontend-astro/src/pages/business.astro#L109-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L51-L57)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L28-L32)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L175-L194)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L142-L145)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)

## Detailed Component Analysis

### Three-View Navigation System
- Homepage pathways map to dedicated pages with distinct hero themes and CTAs.
- Each page filters projects by type and initializes the gallery with the appropriate role.
- The integrated page also includes a scrollytelling deep-dive for hybrid projects.

```mermaid
flowchart TD
A["index.astro<br/>Pathway Cards"] --> B["technical.astro<br/>initialRole=technical"]
A --> C["business.astro<br/>initialRole=business"]
A --> D["integrated.astro<br/>initialRole=integrated"]
B --> E["ProjectGallery<br/>technicalProjects"]
C --> F["ProjectGallery<br/>businessProjects"]
D --> G["ScrollytellingSection<br/>featured hybrid project"]
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L10-L114)
- [business.astro](file://frontend-astro/src/pages/business.astro#L10-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L11-L57)

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L10-L114)
- [business.astro](file://frontend-astro/src/pages/business.astro#L10-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L11-L57)

### Role-Based Filtering Mechanism
- RoleFilter exposes buttons for “All”, “Technical”, “Business”, and “Integrated”.
- useRoleFilter encapsulates state and a memoized filterProjects function that:
  - Returns all projects for “All”
  - Returns hybrid-only for “Integrated”
  - Returns projects matching the selected role or hybrid for other roles
- ProjectGallery integrates the filter with transitions and deferred rendering for smooth UX.

```mermaid
flowchart TD
RF["RoleFilter.jsx<br/>activeRole, onRoleChange"] --> UR["useRoleFilter.jsx<br/>filterProjects()"]
UR --> FP["filterProjects(projects)"]
FP --> |role=all| ALL["Return all projects"]
FP --> |role=integrated| HYB["Return hybrid projects"]
FP --> |role=technical/business| MIX["Return role OR hybrid"]
PG["ProjectGallery.jsx<br/>startTransition + useDeferredValue"] --> PC["ProjectCard.jsx"]
```

**Diagram sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)

**Section sources**
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L60-L87)

### Content Adaptation Strategies
- Adaptive layouts:
  - ProjectCard switches to a compact, animation-light mode when fast scan is enabled.
  - ProjectGallery applies deferred values and transitions for smooth role changes.
- Progressive disclosure:
  - FastScanToggle toggles a global store that disables animations and reduces visual weight.
  - ScrollytellingSection respects animation preferences and cleans up resources on route changes.
- Business translation:
  - ProjectNarrative organizes content into Problem → Solution → Tech Stack → Outcome, surfacing business impact first.
  - TechBusinessBridge visually maps technical metrics to strategic outcomes.

```mermaid
classDiagram
class ProjectCard {
+props : project, isCondensed
+memoized render
}
class ProjectGallery {
+initialRole
+startTransition()
+useDeferredValue()
}
class FastScanToggle {
+toggleFastScan()
}
class ScrollytellingSection {
+useAnimationPreference()
+cleanup ScrollTrigger
}
class ProjectNarrative {
+sections : Problem/Solution/Tech/Outcome
}
class TechBusinessBridge {
+mappings[]
}
ProjectGallery --> ProjectCard : "renders"
ProjectGallery --> FastScanToggle : "uses fastScanStore"
ProjectCard --> ProjectNarrative : "displays"
ProjectCard --> TechBusinessBridge : "shows mapping"
ScrollytellingSection --> ProjectNarrative : "complements"
```

**Diagram sources**
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L64)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L22-L262)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)

**Section sources**
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L24-L61)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L28-L32)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L64)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)

### “Why Before What” Approach
- ProjectNarrative prioritizes understanding the business “Why” before diving into the technical “What”.
- TechBusinessBridge augments this by mapping engineering metrics to strategic outcomes, reinforcing the business translation.
- ScrollytellingSection reinforces this pattern by structuring narrative steps around challenge, approach, and impact.

```mermaid
sequenceDiagram
participant U as "User"
participant PC as "ProjectCard"
participant PN as "ProjectNarrative"
participant TBB as "TechBusinessBridge"
U->>PC : "View project"
PC->>PN : "Render Problem → Solution → Tech → Outcome"
PN-->>U : "Business-first narrative"
PC->>TBB : "Show tech-business mappings"
TBB-->>U : "Metric → Outcome translation"
```

**Diagram sources**
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L28-L50)

**Section sources**
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L28-L50)

### Performance Gating and Progressive Disclosure
- useAnimationPreference centralizes detection of reduced motion and bot environments.
- usePerformanceGate evaluates device capability against thresholds and respects forced overrides for testing.
- fastScanStore and FastScanToggle provide a user-controlled, persistent high-density mode that disables animations and reduces visual load.
- ProjectGallery and ScrollytellingSection integrate these signals to adapt behavior at runtime.

```mermaid
flowchart TD
UA["useAnimationPreference.js<br/>prefersReducedMotion, isLighthouse"] --> SG["ScrollytellingSection.jsx<br/>shouldAnimate"]
UA --> PG["ProjectGallery.jsx<br/>layout + animations"]
UPG["usePerformanceGate.js<br/>evaluateGate()"] --> FS["fastScanStore.js<br/>$fastScanMode"]
FS --> PG
FS --> PC["ProjectCard.jsx<br/>condensed mode"]
FS --> FST["FastScanToggle.jsx<br/>UI toggle"]
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L85-L134)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L17-L25)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L24-L61)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L64)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L26-L51)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L7-L37)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L17-L25)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L24-L61)
- [FastScanToggle.jsx](file://frontend-astro/src/components/FastScanToggle.jsx#L17-L64)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)

## Dependency Analysis
- Pages depend on ProjectGallery and, indirectly, on RoleFilter and data models.
- ProjectGallery depends on useRoleFilter, fastScanStore, and animation preferences.
- ProjectCard depends on ProjectNarrative and TechBusinessBridge for content adaptation.
- ScrollytellingSection depends on animation preferences and cleans up after itself.

```mermaid
graph LR
IDX["index.astro"] --> PG["ProjectGallery.jsx"]
TECH["technical.astro"] --> PG
BUS["business.astro"] --> PG
INT["integrated.astro"] --> SC["ScrollytellingSection.jsx"]
PG --> RF["RoleFilter.jsx"]
PG --> PC["ProjectCard.jsx"]
PC --> PN["ProjectNarrative.jsx"]
PC --> TBB["TechBusinessBridge.jsx"]
PG --> FSM["fastScanStore.js"]
SC --> UAP["useAnimationPreference.js"]
PG --> UAP
RF --> MOCK["mock.ts"]
PG --> MOCK
SC --> MOCK
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)
- [technical.astro](file://frontend-astro/src/pages/technical.astro#L109-L114)
- [business.astro](file://frontend-astro/src/pages/business.astro#L109-L114)
- [integrated.astro](file://frontend-astro/src/pages/integrated.astro#L51-L57)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L197)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L22-L262)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L60-L87)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L60-L87)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L15-L197)
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L12-L92)
- [ProjectCard.jsx](file://frontend-astro/src/components/ProjectCard.jsx#L17-L196)
- [ProjectNarrative.jsx](file://frontend-astro/src/components/ProjectNarrative.jsx#L16-L97)
- [TechBusinessBridge.jsx](file://frontend-astro/src/components/TechBusinessBridge.jsx#L20-L102)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L22-L262)

## Performance Considerations
- Deferred updates and transitions:
  - ProjectGallery uses transitions and deferred values to keep UI responsive during role changes.
- Reduced motion and gating:
  - useAnimationPreference and usePerformanceGate ensure animations and resource-intensive features are disabled when appropriate.
- High-density mode:
  - fastScanStore and FastScanToggle provide a persistent, user-driven mode that minimizes animations and visual noise for quick scanning.
- Cleanup:
  - ScrollytellingSection explicitly kills ScrollTrigger instances on unmount to avoid memory leaks during SPA navigation.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Role filter not updating:
  - Verify onRoleChange is passed to RoleFilter and that ProjectGallery wraps role changes in startTransition.
- Empty project list:
  - Confirm filterProjects logic matches project.type and that initialRole is set correctly on each page.
- Animations not respecting user preferences:
  - Check useAnimationPreference and ensure shouldAnimate is respected by components like ProjectCard and ScrollytellingSection.
- Fast scan mode not persisting:
  - Ensure fastScanStore subscription writes to localStorage and applies the data-fast-scan attribute to the document element.
- Scrolling artifacts or memory growth:
  - Confirm ScrollytellingSection cleans up ScrollTrigger instances on unmount and that shouldAnimate is false when animations are disabled.

**Section sources**
- [ProjectGallery.jsx](file://frontend-astro/src/components/ProjectGallery.jsx#L28-L32)
- [RoleFilter.jsx](file://frontend-astro/src/components/RoleFilter.jsx#L175-L194)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L13-L58)
- [fastScanStore.js](file://frontend-astro/src/store/fastScanStore.js#L17-L37)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L117-L121)

## Conclusion
The dual perspective architecture balances technical depth with business impact by:
- Providing three clear navigation lenses (Technical, Business, Integrated)
- Enabling dynamic role-based filtering with smooth transitions
- Adapting content presentation through progressive disclosure and performance gating
- Reinforcing “Why Before What” storytelling to serve diverse stakeholder needs