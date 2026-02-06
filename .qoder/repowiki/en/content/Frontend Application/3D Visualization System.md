# 3D Visualization System

<cite>
**Referenced Files in This Document**
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx)
- [constants.js](file://frontend-astro/src/components/skills-galaxy/constants.js)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx)
- [mock.ts](file://frontend-astro/src/data/mock.ts)
- [seededRandom.js](file://frontend-astro/src/utils/seededRandom.js)
- [skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro)
- [package.json](file://frontend-astro/package.json)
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
This document explains the 3D visualization system centered on a Three.js integration with React Three Fiber. It covers the Skills Galaxy implementation, interactive orbital controls, performance monitoring, WebGL optimization, and device capability detection. The system renders a spherical arrangement of skill nodes connected by lines, with optional nebula shader backgrounds and particle fields. It includes fallbacks for low-end devices and integrates FPS monitoring for runtime performance insights.

## Project Structure
The 3D visualization is implemented as a standalone page with a React-based scene composed of modular Three.js primitives and React Three Fiber components. The page is rendered client-side and wraps the entire viewport.

```mermaid
graph TB
Page["skills-galaxy.astro<br/>Page entry"] --> SG["SkillsGalaxy.jsx<br/>Main container"]
SG --> Scene["SkillsGalaxyScene.jsx<br/>Scene composition"]
Scene --> Controls["OrbitControls<br/>(@react-three/drei)"]
Scene --> Lines["ConnectionLines.jsx<br/>Inter-node lines"]
Scene --> Nodes["SkillNode.jsx<br/>Interactive spheres"]
Scene --> Stars["Stars.jsx<br/>Background particles"]
SG --> Monitor["FPSMonitor.jsx<br/>Performance overlay"]
SG --> Nebula["NebulaShader.jsx<br/>(performance-gated)"]
SG --> Particles["ParticleField.jsx<br/>(performance-gated)"]
SG --> List["SkillsList.jsx<br/>Fallback list view"]
SG --> Hooks["usePerformanceGate.js<br/>Device capability checks"]
SG --> Snap["useIsReactSnap.js<br/>Hydration guard"]
```

**Diagram sources**
- [skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro#L1-L18)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L1-L170)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

**Section sources**
- [skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro#L1-L18)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)

## Core Components
- SkillsGalaxy: Top-level container that manages device capability checks, renderer selection, performance gating, and view switching between 3D and list modes. It also hosts overlays and performance monitoring.
- SkillsGalaxyScene: Builds the 3D scene, positions nodes in a spherical layout, renders connection lines, stars, lighting, and orbit controls.
- SkillNode: Individual interactive 3D spheres with hover/click animations, glowing rings, particle trails, and dynamic lighting.
- ConnectionLines: Draws semi-transparent lines between randomly connected skill nodes for visual cohesion.
- Stars: Background particle field with slow rotation for depth.
- FPSMonitor: Real-time FPS measurement and overlay with color-coded status and hide controls.

**Section sources**
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L1-L170)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

## Architecture Overview
The system composes a responsive 3D experience with fallbacks and performance safeguards. It leverages React Three Fiber for declarative scene construction, @react-three/drei for controls and HTML overlays, and Three.js for geometry, materials, and rendering.

```mermaid
graph TB
subgraph "Client Runtime"
A["SkillsGalaxy.jsx"] --> B["Canvas (@react-three/fiber)"]
B --> C["SkillsGalaxyScene.jsx"]
C --> D["SkillNode.jsx"]
C --> E["ConnectionLines.jsx"]
C --> F["Stars.jsx"]
C --> G["OrbitControls (@react-three/drei)"]
A --> H["FPSMonitor.jsx"]
A --> I["NebulaShader.jsx (optional)"]
A --> J["ParticleField.jsx (optional)"]
A --> K["SkillsList.jsx (fallback)"]
end
subgraph "Data & Utils"
L["mock.ts (skills)"]
M["constants.js (colors)"]
N["seededRandom.js (deterministic visuals)"]
end
L --> C
M --> D
N --> E
N --> F
```

**Diagram sources**
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L1-L170)
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L280-L299)
- [constants.js](file://frontend-astro/src/components/skills-galaxy/constants.js#L1-L15)
- [seededRandom.js](file://frontend-astro/src/utils/seededRandom.js#L1-L30)

## Detailed Component Analysis

### SkillsGalaxyScene: 3D Scene Composition
- Responsibilities:
  - Converts structured skill data into 3D nodes with category-derived colors.
  - Positions nodes in a spherical pattern using Fibonacci-based distribution.
  - Renders ambient and directional lights, connection lines, stars, orbit controls, and an FPS display component.
- Performance considerations:
  - Uses useMemo to compute node positions once.
  - Delegated FPS reporting via a child FPSDisplay component that subscribes to useFPS.
- Interactions:
  - Passes onSkillClick callback to SkillNode for selection feedback.
  - Provides onFPSUpdate to parent for overlay display.

```mermaid
sequenceDiagram
participant U as "User"
participant SG as "SkillsGalaxy.jsx"
participant SC as "SkillsGalaxyScene.jsx"
participant SN as "SkillNode.jsx"
participant FL as "FPSMonitor.jsx"
U->>SC : "Load 3D scene"
SC->>SC : "Compute nodes (spherical layout)"
SC->>SN : "Render nodes with props"
SC->>SC : "Render connections and stars"
SC->>SC : "Attach OrbitControls"
SC->>FL : "Provide onFPSUpdate handler"
U->>SN : "Hover/Click skill"
SN-->>SG : "onSkillClick(skill)"
SG-->>U : "Announce selection"
```

**Diagram sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L36-L133)
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L56-L104)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L63-L66)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)

**Section sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [mock.ts](file://frontend-astro/src/data/mock.ts#L280-L299)
- [constants.js](file://frontend-astro/src/components/skills-galaxy/constants.js#L1-L15)

### SkillNode: Interactive 3D Sphere with Effects
- Visuals:
  - Main sphere with material properties that change on hover/click (emissive, metallic, roughness).
  - Optional outer ring and dynamic label via HTML overlay.
  - Dynamic point lights on click for localized illumination.
- Physics/animations:
  - Floating animation with per-node offset and hover-accelerated spin.
  - Spring-like scaling with Vector3 target lerping.
  - Frame skipping optimization: updates only every other frame for non-interacted nodes.
- Particle effects:
  - Rotating particle trail around the node on click.

```mermaid
flowchart TD
Start(["useFrame loop"]) --> CheckHover["Hovered or Clicked?"]
CheckHover --> |No| FrameSkip["Skip half frames<br/>to save CPU"]
CheckHover --> |Yes| Compute["Compute elapsed time<br/>and hover boost"]
Compute --> Float["Apply float offset + hover boost"]
Float --> Rotate["Accelerated rotation on hover"]
Rotate --> Scale["Spring-scale to target"]
Scale --> End(["Next frame"])
FrameSkip --> End
```

**Diagram sources**
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L66-L99)

**Section sources**
- [SkillNode.jsx](file://frontend-astro/src/components/skills-galaxy/SkillNode.jsx#L1-L170)

### ConnectionLines: Inter-Skill Connections
- Purpose:
  - Draw lines between related skills to emphasize relationships.
- Implementation:
  - Generates deterministic random connections using a seeded PRNG keyed by node count.
  - Builds a flat Float32Array of positions for BufferGeometry.

**Section sources**
- [ConnectionLines.jsx](file://frontend-astro/src/components/skills-galaxy/ConnectionLines.jsx#L1-L43)
- [seededRandom.js](file://frontend-astro/src/utils/seededRandom.js#L1-L30)

### Stars: Background Particle Field
- Purpose:
  - Provide a subtle starfield background for depth.
- Implementation:
  - Precomputes 1000 random 3D positions with a seeded PRNG.
  - Slowly rotates the entire starfield in the useFrame loop.

**Section sources**
- [Stars.jsx](file://frontend-astro/src/components/skills-galaxy/Stars.jsx#L1-L47)
- [seededRandom.js](file://frontend-astro/src/utils/seededRandom.js#L1-L30)

### FPS Monitoring Integration
- useFPS:
  - Tracks instantaneous and averaged FPS using performance.now() and a rolling history.
  - Exposed via a React Three Fiber useFrame subscription.
- FPSMonitor:
  - Visual overlay with color-coded status and hide option.
  - Controlled via query parameter or localStorage persistence.

```mermaid
sequenceDiagram
participant SC as "SkillsGalaxyScene.jsx"
participant FD as "FPSDisplay (child)"
participant Hook as "useFPS"
participant FM as "FPSMonitor.jsx"
SC->>FD : "Pass onFPSUpdate"
FD->>Hook : "Subscribe to FPS"
Hook-->>FD : "{fps, averageFps}"
FD-->>SC : "Invoke onFPSUpdate"
SC->>FM : "Render overlay with fps/avg"
```

**Diagram sources**
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L13-L31)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L9-L46)

**Section sources**
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

## Dependency Analysis
External libraries and their roles:
- @react-three/fiber: Declarative React renderer for Three.js.
- @react-three/drei: Helpers for controls, HTML overlays, and GLTF loading.
- three: Core 3D engine (geometry, materials, lights, shadows, fog).
- Performance hooks and guards:
  - Device capability checks via navigator properties.
  - Performance gates to conditionally enable heavy visuals.
  - ReactSnap hydration guard to prevent SSR/client mismatches.

```mermaid
graph LR
R3F["@react-three/fiber"] --> THREE["three"]
DREI["@react-three/drei"] --> THREE
SG["SkillsGalaxy.jsx"] --> R3F
SG --> DREI
SG --> THREE
SG --> PG["usePerformanceGate.js"]
SG --> RS["useIsReactSnap.js"]
```

**Diagram sources**
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [package.json](file://frontend-astro/package.json#L25-L48)

**Section sources**
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [package.json](file://frontend-astro/package.json#L1-L55)

## Performance Considerations
- Rendering pipeline:
  - Canvas configured with antialiasing, alpha, and power preference optimized for performance.
  - Shadow map type set to soft shadows for quality/performance balance.
  - Fog and background color tuned for depth perception and readability.
- Device capability detection:
  - Hardware concurrency and device memory thresholds gate heavy particle systems.
  - WebGL availability checked; fallback to list view when 3D is not feasible.
  - ReactSnap hydration guard prevents SSR/client mismatch.
- Animation and draw cost reduction:
  - SkillNode frame skipping reduces CPU usage for non-hovered nodes.
  - Memoization of node positions and star positions avoids per-frame allocations.
  - Deterministic seeded randomness ensures consistent visuals across prerender/hydration.
- Optional enhancements:
  - Nebula shader and particle field are enabled only on capable devices.
  - FPS overlay helps tune settings and diagnose performance regressions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Scene not rendering:
  - Verify client-only hydration on the page wrapper.
  - Confirm Canvas is present and not blocked by SSR.
- Low FPS:
  - Use the FPS overlay to confirm averages and status.
  - Reduce device pixel ratio or disable heavy visuals via capability checks.
- Controls not working:
  - Ensure OrbitControls are attached and damping is enabled.
  - Check for pointer events being consumed by overlays.
- Hydration mismatches:
  - Confirm ReactSnap guard is active and seeded randomness is used for prerendered visuals.
- Shadows and lighting:
  - Ensure shadow map is enabled and materials support shadows.

**Section sources**
- [skills-galaxy.astro](file://frontend-astro/src/pages/skills-galaxy.astro#L1-L18)
- [SkillsGalaxy.jsx](file://frontend-astro/src/components/SkillsGalaxy.jsx#L1-L182)
- [SkillsGalaxyScene.jsx](file://frontend-astro/src/components/skills-galaxy/SkillsGalaxyScene.jsx#L1-L137)
- [FPSMonitor.jsx](file://frontend-astro/src/components/FPSMonitor.jsx#L1-L131)

## Conclusion
The 3D visualization system delivers an immersive, interactive Skills Galaxy using React Three Fiber and Three.js. It balances visual richness with performance through capability detection, frame-rate monitoring, and selective rendering of advanced effects. The component hierarchy cleanly separates concerns: the main container orchestrates device checks and fallbacks, the scene composes geometry and lighting, and individual components encapsulate interactions and effects.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples and Patterns
- 3D scene setup:
  - Wrap content in Canvas with camera, shadows, and fog.
  - Use onCreated to configure renderer settings (shadow map type).
- Animation patterns:
  - useFrame for per-frame updates; skip frames for non-interacted nodes.
  - Vector3 targets and lerp for smooth transitions.
- Interactive controls:
  - Attach OrbitControls with damping and distance limits.
  - Provide callbacks for selection and performance telemetry.
- Rendering optimization:
  - Clamp devicePixelRatio to reduce draw cost.
  - Prefer memoized geometry arrays and seeded randomness for prerender stability.

[No sources needed since this section provides general guidance]