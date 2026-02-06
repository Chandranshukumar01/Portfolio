# Research & Proposal: Interactive Education Clock 🕒✨

## Overview
The "Education Clock" is an interactive timeline component designed to showcase the evolution from Technical (CSE) to Strategic (MBA) identities. It uses a "Time Dial" metaphor to allow users to rotate through academic milestones.

## Technical Stack
- **Animations**: GSAP (`Draggable` + `InertiaPlugin`) for the physical rotation feel.
- **UI Logic**: Framer Motion for card transitions and layout animations.
- **Haptics**: Web Vibration API (`navigator.vibrate`) for physical feedback on mobile.
- **State**: Nanostores to sync with "Fast Scan Mode" (Clock is disabled in Fast Scan).

## The "Sensation" Plan (Haptics)
To satisfy the "motion sensation" requirement, we will implement haptic feedback:
- **Trigger**: Snap milestones (when the dial locks into a specific degree).
- **Intensity**: 5-8ms subtle vibration (`navigator.vibrate(5)`).
- **Accessibility**: Mobile-only, snap-only. No continuous vibration.

## Interaction Design
- **Physicality**: The dial will have "weight" and "friction" using GSAP Inertia.
- **Evolution Framing**: Center panel copy will update as the dial rotates:
  - **B.Tech Phase**: "Shifted from implementation-first to systems-level abstraction."
  - **MBA Phase**: "Added strategic lens: cost, risk, and stakeholder impact."

## Recruiter Empathy (The "Safety Valve")
- **Default View**: A standard, linear `EducationList.jsx` for quick scanning.
- **Toggle**: A prominent "Explore Interactive Timeline" button.
- **Fast Scan Integration**: If Fast Scan Mode is active, the interactive clock is automatically hidden/disabled in favor of the list.

## Recommendation
This component acts as a "Professional Flex." It proves high-level UI/UX capability while remaining grounded in an honest academic narrative.

**Next Step**: Implement `EducationContainer.jsx` to manage the view switching logic.
