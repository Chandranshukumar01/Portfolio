# Content Organization

<cite>
**Referenced Files in This Document**
- [mock.ts](file://frontend-astro/src/data/mock.ts)
- [index.astro](file://frontend-astro/src/pages/index.astro)
- [tsconfig.json](file://frontend-astro/tsconfig.json)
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
This document explains the content organization and data architecture used across the portfolio application. It focuses on the TypeScript interfaces and data models that define content types, the mock data structure for projects, skills, testimonials, education, and experience, and the content lifecycle from mock data to component rendering. It also covers content organization strategies, validation patterns, type safety, filtering and sorting logic, and guidelines for extending the content model across pathway views (technical, business, integrated).

## Project Structure
The content architecture centers on a single data module exporting strongly typed interfaces and mock datasets. Pages consume these exports to render content, enabling a clean separation between data and presentation.

```mermaid
graph TB
subgraph "Data Layer"
M["frontend-astro/src/data/mock.ts<br/>Interfaces + Mock Datasets"]
end
subgraph "Pages"
I["frontend-astro/src/pages/index.astro<br/>Home page consuming data"]
end
M --> I
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)

## Core Components
This section documents the TypeScript interfaces and mock datasets that form the backbone of the content model.

- PersonalInfo and Bios
  - Defines personal metadata and three persona bios (technologist, strategist, integrator).
  - Used across pages for hero, about, and pathway intros.
  - Reference: [PersonalInfo interface](file://frontend-astro/src/data/mock.ts#L9-L20), [personalInfo export](file://frontend-astro/src/data/mock.ts#L22-L39)

- Project
  - Core content type for projects with type discriminators (technical, hybrid, business), feature flags, narrative sections, tech/business stacks, metrics, links, and optional bridge mappings.
  - Reference: [Project interface](file://frontend-astro/src/data/mock.ts#L60-L87), [projects array](file://frontend-astro/src/data/mock.ts#L89-L253)

- SkillSet
  - Hierarchical grouping of technical, business, and tool categories.
  - Reference: [SkillSet interface](file://frontend-astro/src/data/mock.ts#L270-L278), [skills export](file://frontend-astro/src/data/mock.ts#L280-L299)

- PathwayDescriptions
  - Structured content for each pathway view (technical, business, integrated) consumed by the home page.
  - Reference: [PathwayDescriptions interface](file://frontend-astro/src/data/mock.ts#L369-L373), [pathwayDescriptions export](file://frontend-astro/src/data/mock.ts#L375-L394)

- Supporting Types
  - Metrics, Links, Testimonial, EducationItem, ExperienceItem.
  - Reference: [Metrics](file://frontend-astro/src/data/mock.ts#L41-L53), [Links](file://frontend-astro/src/data/mock.ts#L55-L58), [Testimonial](file://frontend-astro/src/data/mock.ts#L301-L308), [EducationItem](file://frontend-astro/src/data/mock.ts#L312-L317), [ExperienceItem](file://frontend-astro/src/data/mock.ts#L346-L351)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)

## Architecture Overview
The content pipeline follows a predictable flow: data definition → mock dataset → page consumption → rendering with type-safe transformations.

```mermaid
sequenceDiagram
participant Data as "Data Module<br/>frontend-astro/src/data/mock.ts"
participant Home as "Home Page<br/>frontend-astro/src/pages/index.astro"
participant UI as "UI Components"
Data-->>Home : Export PersonalInfo, Projects, Skills, PathwayDescriptions
Home->>Home : Filter/select featured project
Home->>UI : Render pathway cards, skills, hero
UI-->>Home : Rendered content
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)

## Detailed Component Analysis

### Data Model: PersonalInfo and Bios
- Purpose: Centralize identity and persona bios for consistent presentation across pathways.
- Usage pattern: Imported by pages to populate hero, about, and pathway intro sections.
- Rendering pattern: The home page composes pathway cards using pathwayDescriptions and personalInfo for titles/subtitles.

```mermaid
classDiagram
class Bios {
+string technologist
+string strategist
+string integrator
}
class PersonalInfo {
+string name
+string title
+string tagline
+string email
+string linkedin
+string github
+string phone
+string location
+string photo
+Bios bios
}
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L3-L20)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L3-L39)
- [index.astro](file://frontend-astro/src/pages/index.astro#L11-L53)

### Data Model: Project
- Purpose: Define a unified project record with type safety for pathway filtering and narrative rendering.
- Key fields:
  - Discriminator: type ('technical' | 'hybrid' | 'business')
  - Feature flag: featured
  - Narratives: problem, solution, outcome, integratorNarrative
  - Actions and impacts: technicalActions, businessImpact
  - Tech/business stacks: techStack, businessFrameworks
  - Metrics: Metrics interface (flexible keys)
  - Links and media: links, image
  - Optional bridge mappings for pathway alignment
- Filtering and selection:
  - The home page selects the featured project using a filter on the projects array.

```mermaid
classDiagram
class Metrics {
+string performance
+string accessibility
+string uptime
+string interactions
+string volume
+string latency
+string accuracy
+string savings
+string retention
+string adoption
}
class Links {
+string github
+string demo
}
class Project {
+number id
+string name
+string type
+boolean featured
+string shortDescription
+string problem
+string solution
+string outcome
+string role
+string[] technicalActions
+string[] businessImpact
+string integratorNarrative
+string[] techStack
+string[] businessFrameworks
+Metrics metrics
+Links links
+string image
+BridgeMapping[] bridgeMappings
+string ambiguity
+string[] assumptions
}
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L41-L87)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L60-L253)
- [index.astro](file://frontend-astro/src/pages/index.astro#L13-L13)

### Data Model: SkillSet
- Purpose: Provide a categorized taxonomy of skills for display and exploration.
- Categories:
  - technical: programming, frameworks, databases, cloud, tools
  - business: analysis, strategy, frameworks, communication
  - tools: systems, productivity, analytics
- Rendering pattern: The home page iterates over category entries to render badges.

```mermaid
classDiagram
class TechnicalSkills {
+string[] programming
+string[] frameworks
+string[] databases
+string[] cloud
+string[] tools
}
class BusinessSkills {
+string[] analysis
+string[] strategy
+string[] frameworks
+string[] communication
}
class SkillSet {
+TechnicalSkills technical
+BusinessSkills business
+Tools tools
}
class Tools {
+string[] systems
+string[] productivity
+string[] analytics
}
SkillSet --> TechnicalSkills : "has"
SkillSet --> BusinessSkills : "has"
SkillSet --> Tools : "has"
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L255-L299)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L270-L299)
- [index.astro](file://frontend-astro/src/pages/index.astro#L214-L256)

### Data Model: PathwayDescriptions
- Purpose: Provide structured content for each pathway view to guide navigation and messaging.
- Fields: title, subtitle, description, cta.
- Consumption: Spread into pathway cards on the home page.

```mermaid
classDiagram
class PathwayContent {
+string title
+string subtitle
+string description
+string cta
}
class PathwayDescriptions {
+PathwayContent technical
+PathwayContent business
+PathwayContent integrated
}
PathwayDescriptions --> PathwayContent : "technical"
PathwayDescriptions --> PathwayContent : "business"
PathwayDescriptions --> PathwayContent : "integrated"
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L362-L373)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L369-L394)
- [index.astro](file://frontend-astro/src/pages/index.astro#L28-L53)

### Supporting Data Models
- Testimonial: Empty array in mock; ready for future expansion.
- EducationItem: Academic history with highlights.
- ExperienceItem: Professional experience entries.

```mermaid
classDiagram
class Testimonial {
+number id
+string quote
+string author
+string title
+string organization
+string image
}
class EducationItem {
+string degree
+string school
+string year
+string[] highlights
}
class ExperienceItem {
+string title
+string company
+string period
+string description
}
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L301-L351)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L301-L360)

### Content Lifecycle: From Mock Data to Component Consumption
- Loading: Pages import datasets directly from the data module.
- Transformation: Minimal transformations occur in pages (e.g., filtering for featured project).
- Presentation: Components render lists, badges, and cards using typed props.

```mermaid
flowchart TD
Start(["Page Load"]) --> ImportData["Import datasets from data module"]
ImportData --> Transform["Apply minimal transforms (e.g., filter)"]
Transform --> Render["Render UI components with typed props"]
Render --> End(["Visible Content"])
```

**Diagram sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L11-L13)

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)

### Content Validation Patterns and Type Safety
- TypeScript interfaces enforce shape and required fields at compile time.
- Union types constrain discriminators (e.g., project.type).
- Optional fields enable forward-compatible growth.
- Utility for class merging (used in UI) is separate from data validation.

```mermaid
graph LR
TS["TypeScript Interfaces"] --> Compile["Compile-time Type Checks"]
Compile --> Runtime["Runtime Rendering"]
Runtime --> Safe["Type-Safe UI"]
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L60-L87)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [tsconfig.json](file://frontend-astro/tsconfig.json#L1-L20)

### Practical Examples: Content Loading, Transformation, and Rendering
- Featured project selection:
  - Use array filter on projects to find the featured item.
  - Reference: [Featured project selection](file://frontend-astro/src/pages/index.astro#L13-L13)
- Skills rendering:
  - Iterate over skills.technical and skills.business to render category headers and badges.
  - Reference: [Skills rendering loop](file://frontend-astro/src/pages/index.astro#L214-L256)
- Pathway cards:
  - Spread pathwayDescriptions into pathway objects and render cards with icons and CTAs.
  - Reference: [Pathway cards composition](file://frontend-astro/src/pages/index.astro#L28-L53)

**Section sources**
- [index.astro](file://frontend-astro/src/pages/index.astro#L13-L53)
- [index.astro](file://frontend-astro/src/pages/index.astro#L214-L256)

### Content Extensibility and Consistency Across Pathways
- Adding a new content type:
  - Define a new interface in the data module.
  - Add a mock dataset export.
  - Import and use in relevant pages/components.
  - Keep naming and categorization consistent with existing models.
- Maintaining consistency:
  - Use shared enums/unions for discriminators (e.g., project.type).
  - Reuse common structures (e.g., Metrics) across similar content.
  - Align pathway descriptions with the new content’s purpose.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The data module is a singleton dependency for pages. Pages depend on the data module for all content. The data module itself has no external dependencies, keeping content decoupled from UI concerns.

```mermaid
graph TB
M["frontend-astro/src/data/mock.ts"]
I["frontend-astro/src/pages/index.astro"]
I --> M
```

**Diagram sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L1-L395)
- [index.astro](file://frontend-astro/src/pages/index.astro#L1-L288)

## Performance Considerations
- Keep mock datasets lean and avoid unnecessary nesting to reduce initial payload.
- Prefer small, focused arrays for skills and project lists to minimize rendering overhead.
- Use component-level memoization or stable references for frequently accessed data slices.
- Lazy-load heavy assets (images) and defer non-critical computations until after hydration.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Type errors after editing data:
  - Ensure new fields match interface definitions or mark as optional.
  - Verify union literal values (e.g., project.type) align with allowed values.
- Rendering anomalies:
  - Confirm that optional fields (e.g., demo link, bridgeMappings) are guarded before use.
  - Validate that arrays used in loops (e.g., skills, techStack) are initialized.
- Pathway content mismatches:
  - Check that pathwayDescriptions keys match pathway cards’ expectations.

**Section sources**
- [mock.ts](file://frontend-astro/src/data/mock.ts#L60-L87)
- [index.astro](file://frontend-astro/src/pages/index.astro#L13-L13)

## Conclusion
The portfolio’s content architecture relies on a small set of strongly typed interfaces and a centralized mock data module. Pages import and transform data minimally to render pathway-specific experiences. This design ensures type safety, maintainability, and scalability for adding new content types and pathways.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Guidelines for Content Creators and Developers
- Content creators:
  - Update mock.ts to reflect new projects, skills, education, and experience.
  - Keep narratives concise and aligned with the persona bios.
- Developers:
  - Extend interfaces for new content types and update consumers.
  - Add guard clauses for optional fields.
  - Keep pathway descriptions synchronized with page compositions.

[No sources needed since this section provides general guidance]