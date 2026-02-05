# Interactive Developer Portfolio - Project Documentation

**Project Name**: Interactive Developer Portfolio  
**Last Updated**: January 30, 2026  
**Status**: Production-ready, actively maintained  
**Purpose**: Comprehensive documentation for the portfolio website project itself

---

## 📊 Project Overview

A high-performance, dual-perspective portfolio showcasing technical expertise and business acumen with premium visual effects. Built with strict performance guardrails to achieve excellent Lighthouse scores while maintaining stunning visuals.

**Tagline**: *"Wow Within Guardrails"*

### Core Philosophy

1. **Performance-First**: 60fps animations, intelligent code splitting, adaptive performance gating
2. **Accessibility-First**: Full `prefers-reduced-motion` support, ARIA labels, keyboard navigation
3. **Dual Perspective**: Technical depth meets business impact storytelling  
4. **Progressive Disclosure**: Users choose their level of engagement

---

## 🛠️ Technology Stack

### Frontend Framework
- **React** 19.0.0 — Latest with concurrent features
- **React Router** 7.5.1 — Client-side routing with lazy loading
- **Vite/CRA** 5.0.1 — Build tooling (via CRACO)

### Animation & Interaction
- **GSAP** 3.14.2 — Premium animation engine for timelines
- **Framer Motion** 12.29.0 — Dec larative React animations
- **Lenis** 1.0.42 — Butter-smooth scrolling
- **View Transitions API** — Native page transitions (React Router v7)

### 3D Graphics
- **Three.js** 0.182.0 — WebGL 3D library
- **React Three Fiber** 9.5.0 — React renderer for Three.js
- **@react-three/drei** 10.7.7 — Helper utilities for R3F

### Styling & Design
- **TailwindCSS** 3.4.17 — Utility-first CSS framework
- **OKLCH Color System** — Perceptually uniform colors in `premium.css`
- **shadcn/ui** — Component library (50+ components)

### Build & Performance
- **@craco/craco** 7.1.0 — CRA configuration override
- **react-snap** — SSR pre-rendering for SEO
- **compression-webpack-plugin** — Gzip compression
- **TerserPlugin** — Code minification

### Testing & Quality
- **Playwright** — E2E testing & hydration guards
- **Jest** — Unit testing (36/36 tests passing)
- **Lighthouse CI** — Automated performance audits
- **web-vitals** — Core Web Vitals monitoring

---

## 🏗️ Architecture

### Project Structure

```
frontend/
├── src/
│   ├── components/           # UI components (30+)
│   │   ├── KineticHero.jsx           # GSAP animated hero
│   │   ├── SkillsGalaxy.jsx          # Three.js 3D visualization
│   │   ├── ScrollytellingSection.jsx # GSAP ScrollTrigger narratives
│   │   ├── TiltCard.jsx              # 3D tilt effects
│   │   ├── AuroraBackground.jsx      # Interactive gradient blobs
│   │   ├── CustomCursor.jsx          # Premium cursor
│   │   ├── Marquee.jsx               # Scroll marquee
│   │   ├── HorizontalScroll.jsx      # Horizontal scroll section
│   │   └── ui/                        # shadcn/ui components (50+)
│   ├── pages/                # Route components (9 pages)
│   │   ├── Home.jsx                  # Landing page
│   │   ├── TechnicalPortfolio.jsx    # Technical projects
│   │   ├── BusinessPortfolio.jsx     # Business projects
│   │   ├── IntegratedProjects.jsx    # Hybrid projects
│   │   ├── SkillsGalaxyPage.jsx      # 3D skills visualization
│   │   ├── CaseStudy.jsx             # Project deep-dives
│   │   ├── About.jsx, Contact.jsx, NotFound.jsx
│   ├── hooks/                # Custom React hooks
│   │   ├── usePerformanceGate.js     # Device capability detection
│   │   └── useLenis.js               # Smooth scroll integration
│   ├── context/              # React Context
│   │   └── ThemeContext.jsx          # Light/dark theme
│   ├── data/                 # Content
│   │   └── mock.js                   # Projects, skills, personal info
│   ├── styles/               # Global CSS
│   │   ├── premium.css               # OKLCH colors & effects
│   │   └── accessibility.css         # A11y overrides
│   └── App.js                # Root component with routing
├── public/
│   ├── index.html            # HTML template with inline critical CSS
│   └── images/               # Project images & assets
├── craco.config.js           # Webpack & Babel overrides
└── package.json              # Dependencies & scripts
```

### Component Hierarchy

```
App.js (Router + Theme)
├── Layout.jsx (Header + Footer)
│   ├── Header (Navigation)
│   └── Footer
├── Home.jsx
│   ├── KineticHero (GSAP + Three.js particles)
│   ├── PathwayCards (Role selection)
│   └── HomeDeferredSections (Lazy loaded)
│       ├── Featured Project
│       ├── Skills Overview
│       ├── Testimonials
│       └── CTA
├── TechnicalPortfolio.jsx
│   ├── BentoGrid (Skills)
│   └── ProjectCard (Tech projects)
├── IntegratedProjects.jsx
│   └── ScrollytellingSection (GSAP ScrollTrigger)
└── SkillsGalaxyPage.jsx
    └── SkillsGalaxy (Three.js 3D - performance gated)
```

---

## ⚙️ Core Features

### 1. Performance Gating System

Adaptive loading based on device capabilities to ensure fast performance on all devices.

**Thresholds** (`usePerformanceGate.js`):
- CPU cores ≥ 6
- Device memory ≥ 4GB  
- Network speed ≠ 2g/slow-2g
- `prefers-reduced-motion` = no
- `save-data` = off

**Usage**:
```javascript
const { meetsThreshold } = usePerformanceGate();

// Conditional rendering
{meetsThreshold ? <SkillsGalaxy /> : <FallbackUI />}
```

**Components Using Performance Gating**:
- `SkillsGalaxyPage.jsx` — Shows fallback if threshold not met
- `SkillsGalaxy.jsx` — Disables heavy particle systems on low-end devices
- `GatedLottie.js` — Falls back to static SVG icons

### 2. Smooth Scroll (Lenis)

Butter-smooth inertia scrolling integrated with GSAP ScrollTrigger.

**Implementation** (`useLenis.js`):
- Easing: Custom easing curve for premium feel
- Duration: 1.2s
- GSAP integration: `ScrollTrigger.scrollerProxy(window, lenis)`
- Reduced motion: Automatically disabled if user prefers reduced motion

### 3. Page Transitions

Native View Transitions API via React Router v7 Data Router.

**Features**:
- Crossfade transitions between pages
- CSS `::view-transition` customization
- Backward compatibility for unsupported browsers
- No JavaScript animation library needed

### 4. Kinetic Hero

GSAP-powered animated hero section with Three.js particle field.

**Technologies**:
- GSAP timeline for text reveals
- Three.js particle system  
- Responsive design
- Transform-only animations for performance

**Performance Optimizations**:
- Transform/opacity animations only (GPU-accelerated)
- Lazy-loaded below-the-fold content
- Reduced motion support

### 5. 3D Skills Galaxy

Interactive 3D visualization of technical skills using Three.js.

**Features**:
- Particle-based skill nodes
- Orbital camera controls  
- Hover interactions
- Category-based coloring
- Performance-gated (shows fallback on low-end devices)

**Technical Details**:
- WebGL renderer
- Instanced geometries for performance
- Custom shaders for effects
- FPS monitoring

### 6. Scrollytelling

GSAP ScrollTrigger-powered narrative sections.

**Features**:
- Scroll-linked animations
- Pin/unpin sections
- Parallax effects
- Reduced motion fallback

### 7. Premium Visual Effects

#### OKLCH Color System
Perceptually uniform color space for premium gradients.

**Colors Defined** (`premium.css`):
- Teal scale (50-950)
- Indigo scale (50-950)  
- Amber scale (50-950)
- Neon gradients
- Aurora effects

#### Aurora Background
Animated gradient blobs that follow mouse movement.

**Technologies**:
- CSS gradients
- JavaScript mouse tracking
- Framer Motion for smooth animations

#### Grain Texture
Film grain overlay for visual depth.

**Implementation**:
- SVG noise filter
- Opacity-based intensity
- Respects reduced motion preference

#### Custom Cursor
Premium cursor effect for desktop users.

**Features**:
- Follows mouse with lag
- Auto-hides on touch devices
- Hover state variations

---

## 📈 Performance Metrics

### Current Status (January 29, 2026)

| Metric | Mobile | Desktop | Target |
|--------|---------|---------|--------|
| **Performance** | 83-90 | 91+ | ≥75 ✅ |
| **LCP** | 3.21-3.23s | — | ≤2.6s ⚠️ |
| **FCP** | 1.49-2.28s | — | ≤1.8s ✅ |
| **TBT** | 156-254ms | — | ≤200ms ✅ median |
| **CLS** | 0.00 | 0.00 | ≤0.1 ✅ |
| **Accessibility** | 92 | 92 | ≥90 ✅ |
| **Best Practices** | 96 | 96 | ≥90 ✅ |
| **SEO** | 92 | 92 | ≥90 ✅ |

**Source**: Latest LHCI run (production build, moto g power 2022 simulated)

### Build Optimizations

**Code Splitting** (`craco.config.js`):
- `vendor-react` — React core libraries
- `vendor-three` — Three.js (237KB gzipped)
- `vendor-animations` — Framer Motion, GSAP
- `vendor-radix` — Radix UI components

**Bundle Sizes** (gzipped):
- `vendor-three`: 237.83 KB
- `main`: 198.58 KB
- Other chunks: 76KB and below

**Optimizations Applied**:
- TerserPlugin: Console stripping, code minification
- CompressionPlugin: Gzip compression (.gz files)
- Source maps: Disabled in production
- CSS extraction: Async CSS loading with inline critical CSS

### SSR & Hydration

**react-snap Configuration**:
- Pre-renders `/` (homepage) only
- Hydration deferred via `setTimeout(0)` to allow paint
- CI-safe flags for Puppeteer stability

**Hydration Guards**:
- Playwright E2E tests check for hydration mismatches
- Console error monitoring in CI
- HTML diff validation between SSR and client hydration

---

## 🎨 Design System

### Color Palette (OKLCH)

**Primary Colors**:
- Teal: `oklch(72% 0.14 185)` — Technical/code
- Indigo: `oklch(60% 0.18 265)` — Business/strategy
- Amber: `oklch(75% 0.15 75)` — Hybrid/integrated

**Gradients**:
- Hero: Teal → Indigo radial gradient
- Cards: Subtle teal/indigo accents
- Aurora: Multi-color animated blobs

### Typography

**Fonts**:
- **Headings**: Inter (Google Fonts)
- **Body**: System font stack with Inter fallback
- **Code**: JetBrains Mono

**Scale**:
- H1: 3-4rem (responsive)
- H2: 2-3rem
- H3: 1.5-2rem
- Body: 1rem base, 1.125rem large

### Spacing & Layout

**Grid**: 12-column responsive grid (TailwindCSS)  
**Breakpoints**:
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

**Container**: Max-width 1280px (`7xl`)

---

## 🧪 Testing Strategy

### Unit Tests (Jest)

**Coverage** (January 29, 2026):
- Test Suites: 6 (all passing)
- Tests: 36 (all passing)
- Statements: 13.89%
- Branches: 13.21%
- Functions: 11.35%
- Lines: 14.32%

**High Coverage Components**:
- `mock.js`: 100%
- `usePerformanceGate.js`: 100%
- `ssrSafe.js`: 100%

### E2E Tests (Playwright)

**Hydration Guard Workflow**:
- Lint checks
- Unit tests
- Production build
- Bundle size budgets
- Lighthouse CI
- SSR/HTML diff validation
- Console error monitoring

**Runs**: On every push/PR to prevent regressions

### Performance Testing (LHCI)

**Configuration** (`.lighthouserc.js`):
- Device: moto g power (2022) simulated
- Runs: 3 per build
- Assertions:
  - Performance ≥ 0.75
  - FCP ≤ 1.8s
  - LCP ≤ 2.6s (currently failing)
  - TBT ≤ 200ms
  - CLS ≤ 0.1

---

## 🚀 Deployment Workflow

### Build Process

```bash
# 1. Install dependencies
cd frontend
npm install

# 2. Build for production
npm run build

# 3. (react-snap runs automatically post-build to pre-render homepage)

# 4. Serve locally to test
npm run serve
```

### Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Verify Lighthouse scores (`npm run serve` + DevTools)
- [ ] Check bundle sizes (`npm run build:analyze`)
- [ ] Test on mobile device (real or simulated)
- [ ] Verify all routes work
- [ ] Check reduced motion support
- [ ] Test theme switching

### Hosting Recommendations

**Static Hosting** (recommended):
- Vercel — Automatic deployments, edge network
- Netlify — Easy deployment, form handling
- GitHub Pages — Free for public repos

**Requirements**:
- Serve `build/` folder as static files
- Configure SPA fallback (serve `index.html` for all routes)
- Enable gzip compression (or use pre-compressed `.gz` files)

---

## 🔧 Development Guide

### Adding a New Feature

1. **Check performance impact** — Will it run on low-end devices?
2. **Use performance gating** — If heavy, gate behind `usePerformanceGate()`
3. **Support reduced motion** — Provide static fallback
4. **Lazy load if possible** — Use `React.lazy()` for code splitting
5. **Test Lighthouse** — Ensure scores don't regress

### Modifying Content

**Projects, Skills, Personal Info** (`src/data/mock.js`):
```javascript
export const projects = [
  {
    id: 0,
    name: "Project Name",
    type: "technical|business|hybrid",
    featured: true,
    shortDescription: "...",
    techStack: ["React", "Three.js"],
    // ... see mock.js for full schema
  }
];
```

### Adding a New Component

1. Create in `src/components/`
2. Follow existing patterns:
   - Respect `prefers-reduced-motion`
   - Use performance gating for heavy features
   - Export as default
3. Import and use where needed

### Testing Changes

```bash
# Run unit tests
npm test

# Run E2E tests (if configured)
npx playwright test

# Build and test production
npm run build
npm run serve

# Analyze bundle
npm run build:analyze
```

---

## 🐛 Known Issues & Limitations

### Current Challenges

1. **LCP above budget** (~3.2s vs ≤2.6s target)
   - Element: `p.hero-bio` (hero text)
   - Cause: Render delay (CSS/font timing, hydration work)
   - Mitigation: Critical CSS inlined, staged loading implemented

2. **TBT variance** (156-254ms, target ≤200ms)
   - Cause: Vendor chunks, PostHog analytics
   - Mitigation: Code splitting applied, investigating further reductions

3. **CLS spike observed** (0.798 in one run set, currently 0.00)
   - Investigating: Async content shifting
   - Mitigation: Reserved space for images, font-display: swap

4. **Security vulnerabilities** (39 npm audit warnings)
   - 10 low, 9 moderate, 17 high, 3 critical
   - Status: Deferred (mostly dev dependencies, no active exploits)

### Design Limitations

- **Custom cursor**: Desktop only (auto-hides on touch devices)
- **3D features**: Requires WebGL support
- **Performance gating**: May show fallbacks on low-end devices (cores <6, memory <4GB)

---

## 📚 Future Enhancements

See [RESEARCH.md](./RESEARCH.md) for detailed research and opportunities.

### High Priority ⭐⭐⭐

1. **React 19 Compiler** — Automatic memoization, 10-30% performance boost
2. **WebGPU Support** — 10× faster 3D rendering
3. **LCP Optimization** — Reduce hero text render delay to <2.6s

### Medium Priority ⭐⭐

1. **Motion Library** — Alternative to GSAP for React-specific animations
2. **Advanced Particle Systems** — Enhanced 3D effects
3. **Variable Fonts** — Smooth weight transitions, smaller files

### Low Priority ⭐

1. **Gaussian Splatting** — Photorealistic 3D scenes
2. **Babylon.js Integration** — Alternative 3D engine
3. **4D Visualizations** — Educational higher-dimension content

---

## 📖 Related Documentation

- **[PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)** — Complete project guide
- **[RESEARCH.md](./RESEARCH.md)** — Consolidated research & opportunities
- **[CURRENT_STATUS.md](./CURRENT_STATUS.md)** — Latest status & metrics
- **[PERFORMANCE_OPTIMIZATION_FIXES.md](./PERFORMANCE_OPTIMIZATION_FIXES.md)** — Build optimizations
- **[FEATURE_RE_ENABLEMENT_GUIDE.md](./FEATURE_RE_ENABLEMENT_GUIDE.md)** — Re-enable disabled features
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** — Component overview

---

## 📞 Support & Resources

### Getting Help

1. Check relevant documentation in `docs/` folder
2. Review code comments in components
3. Check browser console for errors
4. Run Lighthouse audit for performance issues

### Key Commands

```bash
npm start                # Development server
npm run build           # Production build
npm run serve           # Serve production build
npm run build:analyze   # Analyze bundle
npm test                # Run unit tests
npm run guard:heavy     # Run full CI pipeline locally
```

---

**Last Updated**: January 30, 2026  
**Version**: 1.0.0  
**Status**: Production-ready, actively maintained
