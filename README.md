# Portfolio — Business Analyst with Engineering DNA

> A high-performance portfolio showcasing strategic Business Analysis expertise, data-driven decision making, and an engineering-grade technical foundation.

![Portfolio Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-19.0.0-blue)
![Astro](https://img.shields.io/badge/Astro-5.0-orange)
![Phase](https://img.shields.io/badge/Phase-BA%20Pivot%20Complete-purple)

## 🎯 Project Philosophy

**"Strategic Clarity, Technical Depth"** — Bridging the gap between complex systems and business value:

- **BA-First Perspective**: Clear focus on ROI, stakeholder impact, and process optimization.
- **Engineering DNA**: Leveraging a CSE background for deep technical auditing and data analysis.
- **Performance-First**: 60fps animations, code splitting, and sub-second load times.
- **Progressive Disclosure**: Content depth tailored to the user's engagement level.

## 📚 Documentation

### Essential Documents (Active)

| Document | Description | Link |
|----------|-------------|------|
| **Current Status** | **Single source of truth** for status, metrics, and gaps | [CURRENT_STATUS.md](docs/CURRENT_STATUS.md) |
| **📖 Project Overview** | **START HERE** — Complete project guide for AI & users | [PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) |
| **Assistant Task List** | Tracking of the recent identity pivot and overhaul | [.gemini/brain/task.md](.gemini/brain/task.md) |
| **Implementation Plan** | Detailed technical plan for the BA transition | [.gemini/brain/implementation_plan.md](.gemini/brain/implementation_plan.md) |
| **Overhaul Walkthrough**| Proof of work and bug fixes for the latest version | [.gemini/brain/walkthrough.md](.gemini/brain/walkthrough.md) |
| **Feature Re-Enablement**| Guide to re-enable disabled features | [docs/FEATURE_RE_ENABLEMENT_GUIDE.md](docs/FEATURE_RE_ENABLEMENT_GUIDE.md) |
| **Quick Checklist** | One-page re-enablement reference | [RE_ENABLEMENT_QUICK_CHECKLIST.md](docs/RE_ENABLEMENT_QUICK_CHECKLIST.md) |
| **Task Tracker** | Complete feature checklist and status | [TASK_TRACKER.md](docs/TASK_TRACKER.md) |
| **Roadmap** | Feature development timeline | [PROJECT_ROADMAP.md](docs/PROJECT_ROADMAP.md) |
| **Quick Reference** | Component overview and navigation | [QUICK_REFERENCE.md](docs/QUICK_REFERENCE.md) |
| **Performance Fixes** | Complete optimization fixes & troubleshooting | [PERFORMANCE_OPTIMIZATION_FIXES.md](docs/PERFORMANCE_OPTIMIZATION_FIXES.md) |
| **Implementation Checklist** | Step-by-step implementation guide | [IMPLEMENTATION_CHECKLIST.md](docs/IMPLEMENTATION_CHECKLIST.md) |
| **Technology Research** | Advanced technology research & gaps | [ADVANCED_TECHNOLOGY_RESEARCH_2025.md](docs/ADVANCED_TECHNOLOGY_RESEARCH_2025.md) |
| **Improvement Recommendations** | 2026 best practices & improvements | [IMPROVEMENT_RECOMMENDATIONS_2026.md](docs/IMPROVEMENT_RECOMMENDATIONS_2026.md) |

### Historical Documentation

Historical and completed documentation has been moved to [`docs/archive/`](docs/archive/) for reference. See [archive/README.md](docs/archive/README.md) for details.

## ✨ Featured Implementations

### 🚀 Advanced Visual Features

| Feature | Tech Stack | Status |
|---------|-----------|---------|
| **Kinetic Hero Section** | GSAP + RAF, @gsap/react | ✅ Complete |
| **3D Skills Galaxy** | Three.js, React Three Fiber | ✅ Complete |
| **Scrollytelling Narratives** | GSAP ScrollTrigger | ✅ Complete |
| **3D Tilt Cards** | react-parallax-tilt | ✅ Complete |
| **Bento Grid Layout** | CSS Grid, GPU transforms | ✅ Complete |
| **Animated Tooltips** | Framer Motion, Floating UI | ✅ Complete |
| **dotLottie Animations** | @dotlottie/react-player | ✅ Complete |
| **TL;DR Progressive Disclosure** | Framer Motion | ✅ Complete |
| **Role-Based Filtering** | React Hooks | ✅ Complete |
| **Theme Switching** | React Context, localStorage | ✅ Complete |
| **Custom Cursor** | Framer Motion, Spring Physics | ✅ Complete |
| **Page Transitions** | Framer Motion AnimatePresence | ✅ Complete |
| **SVG Metaphor Icons** | Custom SVG Components | ✅ Complete |
| **Lenis Smooth Scroll** | @studio-freight/lenis, GSAP | ✅ Complete |
| **OKLCH Color System** | CSS Custom Properties | ✅ Complete |
| **Aurora Background** | Interactive gradient blobs | ✅ Complete |
| **Tech Marquee** | CSS infinite scroll | ✅ Complete |
| **View Transitions API** | Native page morphing | ✅ Complete |
| **Scroll-Reveal Animations** | CSS scroll-timeline | ✅ Complete |

### 🎨 Premium Micro-Interactions

- **Cursor-Following Spotlight**: Radial gradient tracks mouse movement on hero and cards
- **3D Perspective Tilt**: Apple TV-style card tilting based on cursor position
- **Glare Overlay**: Dynamic light reflection simulation on interactive elements
- **Spring Animations**: Natural, physics-based motion for tooltips and transitions
- **Parallax Effects**: Multi-layer depth on scroll for immersive storytelling

### 🛡️ Performance Guardrails

```javascript
// Intelligent Performance Gating
const { meetsThreshold } = usePerformanceGate();

// 3D features only load if device can handle it
{meetsThreshold ? <SkillsGalaxy /> : <FallbackUI />}
```

**Gating Checks:**
- ✅ WebGL support detection
- ✅ CPU core count
- ✅ Available memory
- ✅ Network connection quality
- ✅ Save-Data preference
- ✅ Reduced motion preference

**Performance Features:**
- Lazy-loaded routes (React.lazy + Suspense)
- Code splitting by pathway (Technical/Business/Integrated)
- GPU-accelerated transforms (`translate3d`, `will-change`)
- Intersection Observer for viewport-aware loading
- Web Vitals instrumentation (LCP, INP, CLS)

#### Performance Guardrails (Hydration & Pre-render)

This frontend uses `react-snap` (pre-rendered HTML) + React hydration. To avoid hydration mismatches that can regress **LCP** and **TBT**, keep initial renders deterministic.

- **Do not compute non-deterministic values during render**
  - Avoid `new Date()`, `Date.now()`, `Math.random()`, locale/timezone-dependent formatting, and generated IDs.
- **Do not branch initial markup on client-only signals**
  - Avoid `matchMedia`, `window.innerWidth`, `navigator.userAgent`, `localStorage`, etc. in render or `useState(() => ...)` initializers.
- **Use `useEffect` for client-only reads/writes**
  - Read `localStorage`/media queries in an effect and then update state.
  - Apply DOM side-effects (`document.documentElement.classList`, etc.) in an effect.
- **If something must differ client-side, render a stable fallback first**
  - Use a deterministic initial value, then enhance after hydration.

## 📂 Project Structure

```
Portfolio Project/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── KineticHero.jsx          # GSAP animated hero
│   │   │   ├── SkillsGalaxy.jsx         # Three.js 3D visualization
│   │   │   ├── ScrollytellingSection.jsx # Immersive narratives
│   │   │   ├── TiltCard.jsx             # 3D tilt effects
│   │   │   ├── BentoGrid.jsx            # Modular grid system
│   │   │   ├── AnimatedTooltip.jsx      # Business translations
│   │   │   ├── TLDRToggle.jsx           # Progressive disclosure
│   │   │   └── RoleFilter.jsx           # Perspective filtering
│   │   ├── hooks/           # Custom React hooks
│   │   │   ├── usePerformanceGate.js    # Performance detection
│   │   │   └── useRoleFilter.js         # Filter state management
│   │   ├── pages/           # Route components
│   │   │   ├── Home.jsx
│   │   │   ├── TechnicalPortfolio.jsx
│   │   │   ├── BusinessPortfolio.jsx
│   │   │   ├── IntegratedPortfolio.jsx
│   │   │   └── SkillsGalaxyPage.jsx
│   │   └── data/            # Mock data
│   │       └── mock.js      # Project & skill data
│   └── package.json
├── backend/                 # FastAPI server
│   ├── server.py            # Main application orchestration  
│   ├── config.py            # Environment variables, DB connection
│   ├── models.py            # Pydantic data models
│   └── routes/
│       └── status.py        # Status check API endpoints
├── docs/                    # Project documentation
│   ├── VISUAL_INSPIRATION_REPORT.md
│   └── screenshots/         # Verification screenshots
└── README.md

```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 16+ (for React frontend)
- **Python** 3.9+ (for FastAPI backend)
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Portfolio\ Project

# Install frontend dependencies
cd frontend
npm install --legacy-peer-deps

# Start development server
npm start
```

The application will be available at `http://localhost:3000`

### 🧪 Hydration Guard Test (Playwright)

This repo includes a Playwright console test that fails if hydration mismatch errors appear.

```bash
# Build first (react-snap prerender runs on postbuild)
npm run build

# Install Playwright browsers once
npx playwright install --with-deps chromium

# Run hydration console checks
npm run test:hydration
```

### Backend Setup (Optional)

```bash
# Navigate to backend
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload
```

Backend runs on `http://localhost:8000`

## 🎨 Design System

### Color Palette

- **Technical Track**: Blue spectrum (`--color-blue-*`)
- **Business Track**: Amber spectrum (`--color-amber-*`)
- **Integrated Track**: Purple spectrum (`--color-purple-*`)

### Typography

- **Headings**: "Outfit" (Modern, geometric)
- **Body**: "Inter" (Highly legible)

### Animation Principles

1. **Respect User Preferences**: All animations disabled with `prefers-reduced-motion`
2. **60fps Target**: GPU-accelerated transforms only
3. **Natural Motion**: Spring physics for organic feel
4. **Fast Exits**: Animations exit 30% faster than they enter
5. **Purposeful**: Every animation enhances understanding

## 🧪 Key Components

### KineticHero

Letter-by-letter text animation with cursor spotlight effect. Optimized with requestAnimationFrame for minimal re-renders.

```jsx
import KineticHero from './components/KineticHero';

<KineticHero />
```

### SkillsGalaxy

3D visualization of technical and business skills with interactive nodes.

```jsx
import SkillsGalaxyPage from './pages/SkillsGalaxyPage';

// Automatically performance-gated
// Shows fallback on low-end devices
```

### TiltCard

3D perspective tilt with spotlight border and glare effects.

```jsx
import TiltCard from './components/TiltCard';

<TiltCard spotlight glare>
  <YourContent />
</TiltCard>
```

### AnimatedTooltip

Smart, collision-aware tooltips with spring animations.

```jsx
import { BusinessTooltip } from './components/AnimatedTooltip';

<BusinessTooltip
  technical="GSAP ScrollTrigger"
  business="Creates immersive storytelling where content reveals as you scroll"
>
  <span>ScrollTrigger</span>
</BusinessTooltip>
```

## 📊 Performance Metrics

**Core Web Vitals Targets:**
- **LCP** (Largest Contentful Paint): < 2.5s
- **INP** (Interaction to Next Paint): < 200ms
- **CLS** (Cumulative Layout Shift): < 0.1

**Bundle Optimization:**
- Route-level code splitting
- Tree-shaking of unused code
- Lazy loading for heavy 3D components
- Dynamic imports for animations

## 🎯 Routes

- `/` — Hero with pathway selection
- `/technical` — Technical projects with Bento skills grid
- `/business` — Business projects and strategy frameworks
- `/integrated` — Hybrid projects (best of both worlds)
- `/skills-galaxy` — Interactive 3D skills visualization

## 🛠️ Tech Stack

### Frontend Core

- **React** 19.0.0 — UI framework
- **React Router** 7 — Client-side routing with lazy loading
- **GSAP** 3.14.2 — Premium animation engine
- **Three.js** 0.182.0 — 3D graphics (Skills Galaxy)
- **Lenis** — Butter-smooth scrolling

### Animation & Interaction

- **@gsap/react** — GSAP React integration
- **Framer Motion** 12.29.0 — Declarative animations
- **react-parallax-tilt** — 3D tilt effects
- **@dotlottie/react-player** — Lottie animations
- **@floating-ui/react** — Tooltip positioning

### Styling & Effects

- **TailwindCSS** 3.4.17 — Utility-first CSS
- **OKLCH Color System** — Perceptually uniform colors
- **View Transitions API** — Native page morphing
- **CSS Scroll-Timeline** — Scroll-driven animations

### 3D Visualization

- **three** — WebGL 3D library
- **@react-three/fiber** — React renderer for Three.js
- **@react-three/drei** — Useful helpers for R3F

### Backend

- **FastAPI** — Python async web framework
- **Uvicorn** — ASGI server

## 🎓 What Makes This Portfolio Unique

### 1. BA-First Information Architecture

The portfolio is structured to prioritize strategic outcomes and process analysis:

- **Business Hub**: Dedicated mapping of technical skills to business value.
- **Unified Work Page**: Interactive filtering allowing users to toggle between Technical, Business, and Integrated views of the same projects.
- **Audit-Driven**: Narratives built around identifying bottlenecks and proposing data-backed solutions.

### 2. Performance-Gated Strategic Content

Unlike portfolios that crash on low-end devices, this one detects hardware capabilities and adapts, ensuring accessibility during high-stakes reviews:

```javascript
// Checks WebGL, CPU cores, memory, connection
if (device.canHandle3D) {
  render(<SkillsGalaxy />);
} else {
  render(<ProfessionalFallback />); // Still looks great!
}
```

### 3. "Strategic Translation" Philosophy

Every technical achievement is translated into strategic impact:

- **GSAP ScrollTrigger** → *"Immersive storytelling for process visualization"*
- **Unified Work Page** → *"Strategic disclosure of technical versatility"*
- **Performance Gating** → *"Guaranteed accessibility across stakeholder devices"*

## 📸 Screenshots

> See `docs/screenshots/` for verification screenshots of all features

## 🤝 Contributing

This is a personal portfolio project, but feedback and suggestions are welcome!

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ and an obsession for 60fps animations**

*Last Updated: January 31,2026 — V6 Code Review Fixes Complete*

