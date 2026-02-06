# Keyboard Navigation & Focus Management

<cite>
**Referenced Files in This Document**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx)
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)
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
This document provides comprehensive guidance for keyboard navigation and focus management across the frontend-astro project. It explains how focus-visible styles are implemented to support keyboard users, outlines focus trap mechanisms for modal-like components, and documents tab order optimization, skip links, ARIA attributes, roles, and semantic HTML. Practical examples demonstrate accessible dialogs, navigation menus, and form controls, along with strategies for focus restoration, programmatic focus management, and testing approaches for keyboard-only users.

## Project Structure
The focus management system spans global accessibility styles and reusable UI components:
- Global focus styles and utilities are defined in the accessibility stylesheet.
- Modal-like components (Dialog, Popover, Drawer) leverage Radix UI primitives to manage focus traps and overlay behavior.
- Navigation components (Navigation Menu) implement keyboard-aware triggers and focus styling.
- Layout and page-level components provide skip links and semantic structures.

```mermaid
graph TB
subgraph "Styles"
ACC["accessibility.css<br/>Focus styles and utilities"]
end
subgraph "UI Components"
DLG["dialog.jsx<br/>Dialog, Overlay, Content"]
POP["popover.jsx<br/>Popover, Trigger, Content"]
NAV["navigation-menu.jsx<br/>Menu, Trigger, Content"]
end
subgraph "Pages & Layout"
LYT["Layout.jsx<br/>Skip links, focus management"]
HDR["Header.jsx<br/>Navigation, ARIA roles"]
FTR["Footer.jsx<br/>Footer navigation"]
CNT["ContactForm.jsx<br/>Form controls, focus"]
end
ACC --> DLG
ACC --> POP
ACC --> NAV
LYT --> DLG
LYT --> POP
LYT --> NAV
HDR --> NAV
FTR --> NAV
CNT --> ACC
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L1-L28)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L1-L105)
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L1-L28)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L1-L105)
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)
- [Header.jsx](file://frontend-astro/src/components/Header.jsx)
- [Footer.jsx](file://frontend-astro/src/components/Footer.jsx)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

## Core Components
- Focus-visible styles: A global :focus-visible rule ensures keyboard users see a visible focus indicator without overriding user motion preferences.
- Skip links: Implemented at the layout level to enable quick navigation to main content areas.
- Focus traps: Dialog and Popover components rely on Radix UI primitives to constrain focus within overlays.
- Tab order optimization: Navigation menu and form controls use semantic HTML and explicit focus styles to maintain logical tab sequences.
- ARIA and roles: Components annotate interactive elements with aria-hidden, aria-expanded, and aria-controls to improve screen reader semantics.

Key implementation references:
- Focus styles and utilities: [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- Dialog focus trap and close button: [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L26-L44)
- Popover focus containment: [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L24)
- Navigation menu keyboard triggers: [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L39-L49)
- Form controls focus styling: [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L29-L33)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L37-L41)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L24)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L35-L49)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

## Architecture Overview
The focus management architecture integrates global styles with component-specific behaviors:
- Global styles define focus-visible indicators and reduced-motion overrides.
- Components encapsulate focus trap logic via Radix UI primitives.
- Layout components provide skip links and ensure proper landmark ordering.
- Semantic HTML and ARIA attributes communicate interactive states to assistive technologies.

```mermaid
graph TB
ACC["Global Styles<br/>:focus-visible, reduced-motion"]
LYT["Layout<br/>Skip links, landmarks"]
DLG["Dialog<br/>Trap focus, close button"]
POP["Popover<br/>Trap focus, portal"]
NAV["Navigation Menu<br/>Triggers, content"]
CNT["Form Controls<br/>Labels, inputs"]
ACC --> DLG
ACC --> POP
ACC --> NAV
ACC --> CNT
LYT --> DLG
LYT --> POP
LYT --> NAV
LYT --> CNT
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L1-L28)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L1-L105)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

## Detailed Component Analysis

### Focus Styles and Utilities
- Reduced motion enforcement respects user OS preferences by minimizing animations and transitions.
- Visually hidden utility supports screen reader-only text while keeping it visually out of flow.
- Focus-visible rule applies a high-contrast outline for keyboard navigation, improving visibility without affecting mouse users.

Implementation references:
- Reduced motion overrides: [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L4-L14)
- Visually hidden utility: [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L17-L27)
- Focus-visible styles: [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L30-L33)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L4-L14)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L17-L27)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L30-L33)

### Dialog Focus Trap and Close Behavior
- Dialog uses Radix UI primitives to create an overlay and content area.
- Focus is automatically trapped inside the dialog content; pressing Escape or clicking the close button returns focus to the trigger.
- The close button receives focus styles and includes screen-reader-only text for accessibility.

```mermaid
sequenceDiagram
participant U as "User"
participant T as "DialogTrigger"
participant D as "DialogContent"
participant O as "DialogOverlay"
participant C as "DialogClose"
U->>T : Click to open
T->>D : Open dialog (focus moves to content)
D->>U : Visible focus on first focusable element
U->>C : Click close or press Escape
C->>T : Restore focus to trigger
D->>O : Close overlay
```

**Diagram sources**
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L7-L44)

**Section sources**
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L15-L23)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L26-L44)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L37-L41)

### Popover Focus Containment
- Popover leverages Radix UI’s Portal and Content to render content near the trigger while maintaining focus within the popover.
- Focus trapping is handled by the primitive, ensuring keyboard users remain inside the popover until dismissed.

```mermaid
flowchart TD
Start(["Open Popover"]) --> Render["Render Content via Portal"]
Render --> Trap["Radix UI traps focus within popover"]
Trap --> Interact["User interacts with popover controls"]
Interact --> Close{"Dismiss Popover?"}
Close --> |Yes| Restore["Restore focus to trigger"]
Close --> |No| Interact
Restore --> End(["Popover Closed"])
```

**Diagram sources**
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L24)

**Section sources**
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L24)

### Navigation Menu Keyboard Triggers
- Navigation menu triggers receive focus and apply accent backgrounds on focus to indicate keyboard navigation.
- The trigger uses aria-hidden for decorative chevrons and relies on Radix UI’s internal state to manage expanded/collapsed behavior.

```mermaid
sequenceDiagram
participant U as "User"
participant M as "NavigationMenu"
participant T as "Trigger"
participant V as "Viewport"
U->>T : Tab to trigger
T->>M : Apply focus styles
U->>T : Press Enter/Space
T->>V : Toggle expanded state
V->>U : Focus managed within expanded content
```

**Diagram sources**
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L39-L49)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L65-L74)

**Section sources**
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L35-L49)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L65-L74)

### Skip Links Implementation
- Skip links enable keyboard users to bypass repeated navigation blocks and jump directly to main content.
- Place a skip link at the top of the layout so it receives focus immediately upon loading the page.

Recommended placement references:
- Layout container: [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)

**Section sources**
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)

### Form Controls and Focus Styling
- Form controls should include labels, proper input types, and focus-visible indicators.
- Use semantic labels and ARIA attributes where appropriate to clarify intent for assistive technologies.

References:
- Form controls implementation: [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

**Section sources**
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

## Dependency Analysis
Focus management depends on:
- Global accessibility stylesheet for focus-visible and reduced-motion behavior.
- Radix UI primitives for focus trapping and overlay rendering in dialogs and popovers.
- Semantic HTML and ARIA attributes to convey interactive states.

```mermaid
graph LR
ACC["accessibility.css"] --> DLG["dialog.jsx"]
ACC --> POP["popover.jsx"]
ACC --> NAV["navigation-menu.jsx"]
DLG --> RDX["Radix UI Dialog"]
POP --> RDX2["Radix UI Popover"]
NAV --> RDX3["Radix UI Navigation Menu"]
LYT["Layout.jsx"] --> DLG
LYT --> POP
LYT --> NAV
```

**Diagram sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L1-L28)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L1-L105)
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)

**Section sources**
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L1-L33)
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L1-L95)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L1-L28)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L1-L105)
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)

## Performance Considerations
- Respect reduced-motion preferences to avoid unnecessary animations during focus changes.
- Prefer native focus-visible behavior over custom JavaScript focus management to minimize overhead.
- Keep focus trap logic within component boundaries to prevent excessive DOM traversal.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Focus lost after closing a dialog or popover: Ensure the close action restores focus to the originating trigger.
- Screen reader announcements inconsistent: Verify aria-expanded and aria-controls are toggled with the trigger and content.
- Inconsistent focus styles: Confirm :focus-visible styles are applied and not overridden by component-specific focus styles.
- Skip link not focused on load: Add a skip link at the top of the layout so it becomes the first focusable element.

Testing strategies:
- Use keyboard-only navigation to verify focus movement and traps.
- Test Escape key behavior in dialogs and popovers.
- Validate ARIA attributes update correctly with state changes.
- Use automated testing utilities to simulate keyboard-only scenarios.

References:
- Testing utilities: [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)

**Section sources**
- [testUtils.jsx](file://frontend-astro/src/utils/testUtils.jsx)

## Conclusion
The project implements robust keyboard accessibility through global focus styles, focus-trapped overlays, optimized tab orders, and semantic markup. By leveraging Radix UI primitives and adhering to ARIA best practices, components provide predictable keyboard experiences. Maintaining focus visibility, managing focus traps, and ensuring logical tab order are foundational to inclusive interfaces.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples Index
- Accessible Dialog: [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L26-L44)
- Focus-Trapped Popover: [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L24)
- Keyboard-Navigable Menu: [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L39-L49)
- Focus Styles Reference: [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L30-L33)
- Skip Link Placement: [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)
- Form Controls Focus: [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)

**Section sources**
- [dialog.jsx](file://frontend-astro/src/components/ui/dialog.jsx#L26-L44)
- [popover.jsx](file://frontend-astro/src/components/ui/popover.jsx#L12-L24)
- [navigation-menu.jsx](file://frontend-astro/src/components/ui/navigation-menu.jsx#L39-L49)
- [accessibility.css](file://frontend-astro/src/styles/accessibility.css#L30-L33)
- [Layout.jsx](file://frontend-astro/src/layouts/Layout.jsx)
- [ContactForm.jsx](file://frontend-astro/src/components/ContactForm.jsx)