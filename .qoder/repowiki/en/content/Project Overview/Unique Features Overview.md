# Unique Features Overview

<cite>
**Referenced Files in This Document**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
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
This document presents the unique premium visual features and micro-interactions that define the immersive experience of the portfolio site. It focuses on:
- Kinetic Hero sections with cursor-following spotlight, parallax image movement, and deferred shader loading
- 3D Skills Galaxy powered by React Three Fiber, with optimized rendering and interactive nodes
- Scrollytelling Narratives using GSAP ScrollTrigger with lifecycle-aware cleanup
- dotLottie animations gated by device capability checks
- TL;DR progressive disclosure with motion variants and reduced-motion safety
- A cohesive micro-interaction suite: custom cursor, 3D perspective tilting, glare overlays, and parallax effects

Each feature balances rich visuals with strong performance and accessibility, leveraging centralized hooks for animation preferences and capability gating.

## Project Structure
The premium features span several components and hooks:
- Hero and background: KineticHero and AuroraBackground
- 3D Skills Galaxy: SkillsGalaxyScene, ConnectionLines, Stars, SkillNode
- Scrollytelling: ScrollytellingSection
- Animations: GatedLottie and LottieCanvas
- Progressive disclosure: TLDRToggle
- Micro-interactions: CustomCursor and TiltCard
- Hooks: useAnimationPreference and usePerformanceGate
- Monitoring: FPSMonitor

```mermaid
graph TB
subgraph "Visual Effects"
KH["KineticHero"]
AB["AuroraBackground"]
SG["SkillsGalaxyScene"]
SL["ScrollytellingSection"]
GL["GatedLottie"]
LC["LottieCanvas"]
TL["TLDRToggle"]
CC["CustomCursor"]
TC["TiltCard"]
end
subgraph "Hooks"
UAP["useAnimationPreference"]
UPG["usePerformanceGate"]
end
subgraph "3D Scene"
CN["ConnectionLines"]
ST["Stars"]
SN["SkillNode"]
end
subgraph "Monitoring"
FM["FPSMonitor"]
end
KH --> AB
KH --> CC
KH --> TC
SG --> CN
SG --> ST
SG --> SN
GL --> LC
SL --> UAP
KH --> UAP
TC --> UAP
GL --> UPG
SG --> FM
```

**Diagram sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx#L1-L249)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L1-L170)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L1-L42)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

## Core Components
- Kinetic Hero: Deferred Aurora shader, cursor-following spotlight, and parallax image movement driven by requestAnimationFrame and mousemove events.
- 3D Skills Galaxy: Orbits nodes in a spherical layout, connects related skills, renders a starfield, and animates nodes with hover/click feedback.
- Scrollytelling Narratives: Scroll-triggered reveals with fade-in, parallax backgrounds, and staggered item animations; cleans up triggers on route changes.
- dotLottie Animations: Capability-gated rendering with a fallback metaphor when device thresholds are not met.
- TL;DR Progressive Disclosure: Motion variants adapt to reduced-motion preferences and provide concise summaries with expandable details.
- Micro-interactions: Custom cursor with spring physics and hover states, 3D tilt cards with spotlight borders and glare overlays, and parallax effects.

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)

## Architecture Overview
The premium features share two central mechanisms:
- Animation preference gating: useAnimationPreference detects reduced motion and bot environments to disable or simplify animations.
- Capability gating: usePerformanceGate evaluates CPU cores, memory, network, WebGL availability, and Save Data to decide whether to render resource-intensive features.

```mermaid
sequenceDiagram
participant User as "User Agent"
participant Pref as "useAnimationPreference"
participant Gate as "usePerformanceGate"
participant Hero as "KineticHero"
participant Lottie as "GatedLottie"
User->>Pref : "Detect reduced motion / bot"
Pref-->>Hero : "shouldAnimate"
Hero->>Hero : "Conditional interactivity (spotlight, parallax)"
User->>Gate : "Evaluate system metrics"
Gate-->>Lottie : "meetsThreshold"
Lottie->>Lottie : "Render fallback or LottieCanvas"
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)

## Detailed Component Analysis

### Kinetic Hero: Cursor-Following Spotlight, Parallax, and Deferred Aurora
- Deferred Aurora: Uses requestIdleCallback or timeout to defer shader-heavy AuroraBackground until the main thread is idle or 2s elapsed, improving Time to Interactive.
- Cursor-following spotlight: Tracks mouse position via requestAnimationFrame and updates a radial gradient background; applies subtle parallax to image containers and floating cards.
- Accessibility: Respects reduced motion and hides custom cursor on touch devices.

```mermaid
sequenceDiagram
participant User as "Mouse"
participant Hero as "KineticHero"
participant RAF as "requestAnimationFrame"
participant Spot as "Spotlight Element"
participant Img as "Image Container"
participant Card as "Floating Card"
User->>Hero : "mousemove"
Hero->>RAF : "Schedule update"
RAF->>Spot : "Update radial gradient (%)"
RAF->>Img : "Translate with offset"
RAF->>Card : "Inverse translate offset"
Hero->>Hero : "Conditional rendering (Aurora)"
```

**Diagram sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L42-L94)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx#L1-L249)

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)
- [AuroraBackground.jsx](file://frontend-astro/src/components/AuroraBackground.jsx#L1-L249)

### 3D Skills Galaxy: Spherical Nodes, Connections, Stars, and Interactions
- Spherical layout: Nodes are positioned using Fibonacci sphere distribution for even spacing.
- Connections: Random but deterministic connections seeded by node count for reproducibility.
- Stars: Rotating particle field with seeded randomness.
- Node interactions: Hover/click states, emissive materials, rotation, scaling, and optional particle trails; uses frame skipping to reduce CPU load for non-hovered nodes.
- Monitoring: FPSMonitor measures instantaneous and average FPS inside the canvas.

```mermaid
flowchart TD
Start(["Scene Init"]) --> BuildNodes["Build Nodes<br/>- Category colors<br/>- Positions (sphere)"]
BuildNodes --> RenderConnections["Render Connections<br/>- Seeded RNG<br/>- Line segments"]
BuildNodes --> RenderStars["Render Stars<br/>- 1000 points<br/>- Slow rotation"]
RenderConnections --> NodesLoop["Per-frame Loop"]
RenderStars --> NodesLoop
NodesLoop --> HoverCheck{"Hovered/Cliked?"}
HoverCheck --> |Yes| Animate["Float + Rotate + Scale + Emission"]
HoverCheck --> |No| FrameSkip["Skip half frames for non-hovered"]
Animate --> Trail{"Clicked?"}
Trail --> |Yes| EmitTrail["Emit Particle Trail"]
Trail --> |No| Continue["Continue"]
FrameSkip --> Continue
Continue --> End(["Render"])
```

**Diagram sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L132)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L56-L99)

**Section sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L1-L170)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

### Scrollytelling Narratives: Lifecycle-Aware Scroll Animations
- Scroll-triggered reveals: Fade-in and staggered item animations keyed to viewport positions.
- Parallax backgrounds: Alternate sections shift backgrounds smoothly during scroll.
- Lifecycle management: Explicitly kills ScrollTrigger instances on component unmount to prevent memory leaks during SPA navigation.

```mermaid
sequenceDiagram
participant User as "Reader"
participant Section as "ScrollytellingSection"
participant GSAP as "ScrollTrigger"
participant DOM as "DOM Elements"
User->>Section : "Scroll"
Section->>GSAP : "Init triggers per section"
GSAP->>DOM : "Fade in content"
GSAP->>DOM : "Parallax background (scrub)"
GSAP->>DOM : "Stagger items"
Section-->>GSAP : "Cleanup on unmount"
```

**Diagram sources**
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L52-L121)

**Section sources**
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)

### dotLottie Animations: Capability-Gated Rendering
- GatedLottie: Checks meetsThreshold and renders either a metaphor placeholder or LottieCanvas.
- LottieCanvas: Dynamically imports lottie-web and initializes animations with cleanup on unmount.

```mermaid
flowchart TD
Start(["Render GatedLottie"]) --> Check["usePerformanceGate"]
Check --> |Meets Threshold| RenderLC["Render LottieCanvas"]
Check --> |Does Not Meet| Fallback["Render Metaphor Placeholder"]
RenderLC --> End(["Ready"])
Fallback --> End
```

**Diagram sources**
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L1-L42)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

**Section sources**
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L1-L42)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)

### TL;DR Progressive Disclosure: Motion Variants and Reduced Motion Safety
- TLDRToggle: Always shows a TL;DR summary, with expandable details using motion variants. Variants adapt to reduced-motion preferences with instant transitions.
- ExpandableSection: Reusable section with similar motion behavior and variants.

```mermaid
flowchart TD
Start(["Render TL;DR"]) --> Summary["Show Summary"]
Summary --> Toggle{"Expand?"}
Toggle --> |No| Rest["Rest state"]
Toggle --> |Yes| Expanded["Animate to Expanded"]
Rest --> Toggle
Expanded --> Toggle
```

**Diagram sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L19-L111)

**Section sources**
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)

### Micro-interaction Suite: Custom Cursor, 3D Tilt, Glare, and Parallax
- CustomCursor: Spring-following outer ring and precise inner dot; scales and colors on hover; event delegation to minimize listener overhead; hidden on touch devices and when reduced motion is preferred.
- TiltCard: 3D perspective tilt with spotlight border and dynamic glare overlay; uses throttled mousemove (60fps budget) and spring-based hover variants.
- Parallax: Implemented in KineticHero via translate transforms on image containers and floating cards.

```mermaid
classDiagram
class CustomCursor {
+useMotionValue x,y
+useSpring for smooth follow
+event delegation for hover
+hide on touch/reduced motion
}
class TiltCard {
+throttle mousemove
+spotlight border
+glare overlay
+spring variants
}
class KineticHero {
+deferred Aurora
+parallax images
+spotlight background
}
CustomCursor <.. KineticHero : "shared reduced motion"
TiltCard <.. KineticHero : "shared reduced motion"
```

**Diagram sources**
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)

**Section sources**
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L1-L134)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)

## Dependency Analysis
- Centralized hooks:
  - useAnimationPreference governs shouldAnimate across components.
  - usePerformanceGate governs capability-based rendering for resource-heavy features.
- Component dependencies:
  - KineticHero depends on AuroraBackground and micro-interaction components.
  - SkillsGalaxyScene composes ConnectionLines, Stars, and SkillNode.
  - ScrollytellingSection relies on GSAP ScrollTrigger (client-side registration).
  - GatedLottie depends on usePerformanceGate and LottieCanvas.
  - TLDRToggle uses motion variants and shouldAnimate.
  - TiltCard integrates spotlight and glare overlays with throttled interactions.

```mermaid
graph LR
UAP["useAnimationPreference"] --> KH["KineticHero"]
UAP --> TC["TiltCard"]
UAP --> TL["TLDRToggle"]
UPG["usePerformanceGate"] --> GL["GatedLottie"]
GL --> LC["LottieCanvas"]
SG["SkillsGalaxyScene"] --> CN["ConnectionLines"]
SG --> ST["Stars"]
SG --> SN["SkillNode"]
SL["ScrollytellingSection"] --> GSAP["GSAP ScrollTrigger"]
```

**Diagram sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L1-L267)
- [TiltCard.jsx](file://frontend-astro/src/components/TiltCard.jsx#L1-L256)
- [TLDRToggle.jsx](file://frontend-astro/src/components/TLDRToggle.jsx#L1-L183)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L1-L33)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L1-L42)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L1-L170)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)

**Section sources**
- [useAnimationPreference.js](file://frontend-astro/src/hooks/useAnimationPreference.js#L1-L58)
- [usePerformanceGate.js](file://frontend-astro/src/hooks/usePerformanceGate.js#L1-L134)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L1-L262)

## Performance Considerations
- Deferred loading and idle scheduling:
  - KineticHero defers AuroraBackground until idle or after a short timeout to improve Time to Interactive.
- Capability gating:
  - usePerformanceGate evaluates hardware concurrency, memory, effective connection type, and WebGL support to decide whether to render resource-heavy features.
- Reduced-motion safety:
  - useAnimationPreference disables animations for users who prefer reduced motion or when running automated bots.
- Throttling and frame skipping:
  - TiltCard throttles mousemove at ~60fps and skips frame updates for non-hovered nodes in the 3D scene to reduce CPU usage.
- Efficient DOM and GPU usage:
  - Parallax uses transform translations; spotlight and glare use CSS gradients and controlled opacity transitions; 3D scenes leverage buffer geometry and minimal allocations.
- Monitoring:
  - FPSMonitor provides real-time FPS and average FPS for targeted optimization.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Aurora not appearing:
  - Verify deferred rendering path executes by checking idle callback or timeout logic in KineticHero and that the hook returns shouldAnimate true.
- Lottie not playing:
  - Confirm usePerformanceGate meets threshold and that LottieCanvas mounts without errors; ensure dynamic import resolves and animation is destroyed on unmount.
- Scroll animations not triggering:
  - Ensure ScrollTrigger is registered client-side and that triggers are killed on component unmount to avoid memory leaks.
- 3D scene lagging:
  - Check FPSMonitor readings; confirm frame skipping is active for non-hovered nodes and that lighting and geometry counts are reasonable.
- Cursor not visible:
  - On touch devices or when reduced motion is enabled, CustomCursor intentionally hides itself; verify shouldAnimate and device detection.

**Section sources**
- [KineticHero.jsx](file://frontend-astro/src/components/KineticHero.jsx#L31-L40)
- [GatedLottie.jsx](file://frontend-astro/src/components/GatedLottie.jsx#L6-L15)
- [LottieCanvas.jsx](file://frontend-astro/src/components/LottieCanvas.jsx#L9-L36)
- [ScrollytellingSection.jsx](file://frontend-astro/src/components/ScrollytellingSection.jsx#L117-L121)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L59-L131)
- [CustomCursor.jsx](file://frontend-astro/src/components/CustomCursor.jsx#L60-L99)

## Conclusion
These premium features combine deferred loading, capability gating, and micro-interactions to deliver a visually rich yet performant experience. By centralizing animation and capability decisions, the system remains responsive across diverse devices and user preferences while maintaining strong accessibility and monitoring practices.

[No sources needed since this section summarizes without analyzing specific files]