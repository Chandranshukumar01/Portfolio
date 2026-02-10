# Portfolio Overhaul — Implementation Plan

Comprehensive restructuring based on audit findings. **Primary identity: Business Analyst with Engineering DNA.** Path A (BA) first, Path B (Dev) as backup.

## User Review Required

> [!IMPORTANT]
> - **LinkedIn URL**: Currently `https://linkedin.com/in/chandranshu-kumar` — is this correct, or does it need updating?
> - **Systems page**: Plan removes it from nav. Keep the page at `/systems` for anyone with the direct URL, or delete entirely?
> - **Fast Scan mode**: Plan removes from nav. Keep keyboard shortcut internally, or remove the feature entirely?

---

## Phase 1: Critical Data & Identity Fixes

### Data Layer

#### [MODIFY] [mock.ts](file:///e:/Portfolio%20Project/frontend-astro/src/data/mock.ts)

| Field | Current | New |
|-------|---------|-----|
| `email` | `contact@example.com` | `chandranshukumar01@gmail.com` |
| `github` | `https://github.com/chandranshu` | `https://github.com/Chandranshukumar01` |
| `title` | `"CSE + MBA Graduate"` | `"Analyst & Engineer"` |
| `tagline` | `"Bridging Technology & Business Strategy"` | `"CSE + MBA · Business Analysis & Development"` |

**Bios rewrite:**
- `technologist` → Remove "self-initiated projects as production environments" framing, focus on practical skills
- `strategist` → Lead with "Marketing and Finance" (consistent order), remove "bridging gap" cliché
- `integrator` → Rewrite: *"CSE graduate with an MBA in Marketing & Finance. I build solutions where technical depth meets business clarity."* — Remove "seeking entry-level roles"

**Experience reframe:**
```diff
- title: "HR Intern"
+ title: "Enterprise Systems Intern"
- description: "Worked on HRMS, IPAS, and e-Office platforms. Studied organizational behavior and employee engagement. Gained exposure to public sector human capital systems."
+ description: "Analyzed enterprise HRMS, IPAS, and e-Office systems serving 1.2M+ employees at Indian Railways. Evaluated data workflows across attendance tracking, digital governance, and organizational processes. Gained firsthand insight into large-scale system design challenges that inspired the Organizational Retention Audit project."
```

**Education fix:**
```diff
- highlights: ["HR & Finance (Implied from internship)", "Session: 2023-2025"]
+ highlights: ["Specialization: Marketing & Finance", "Session: 2023-2025"]
```

**Skills reorder** (lead with BA-relevant):
```diff
  business: {
-   analysis: ["HR Analytics", "Business Analytics", "Market Research"],
-   strategy: ["Employee Engagement", "Organizational Behavior", "Industrial Relations"],
+   analysis: ["Business Analytics", "Market Research", "Data Analysis", "SQL"],
+   strategy: ["Financial Modeling", "Competitive Analysis", "Strategic Planning"],
```

### Hero Component

#### [MODIFY] [KineticHero.jsx](file:///e:/Portfolio%20Project/frontend-astro/src/components/KineticHero.jsx)

- **Remove** "Open to Opportunities" badge (lines 147-150)
- **Remove** `RationaleBlock` import and usage (lines 8, 152-158)
- **Change** `personalInfo.tagline` display (line 170) — data drives this from `mock.ts`
- **Change** `personalInfo.bios.integrator` (line 174) — data drives this from `mock.ts`
- **Reduce height**: Change `min-h-screen` → `min-h-[85vh]` (line 112)
- **Change** "View My Work" link from `/integrated` → `/work` (line 178)

### Homepage

#### [MODIFY] [index.astro](file:///e:/Portfolio%20Project/frontend-astro/src/pages/index.astro)

- **CTA section** (line 270): Change "Product Management, Technical Consulting" → "Business Analysis, Data Analytics, and roles where technical depth meets business clarity"
- **Featured project** (line 151-158): Add `loading="eager"` and `fetchpriority="high"` to featured `OptimizedImage`
- **Pathway cards** (lines 28-53): Update links from `/technical`, `/business`, `/integrated` → all go to `/work?filter=...`
- **Replace emoji tech icons** (lines 15-26) with text-only or Lucide icons
- **"View All" link** (line 143): Change from `/integrated` → `/work`

---

## Phase 2: Navigation Redesign

#### [MODIFY] [Header.jsx](file:///e:/Portfolio%20Project/frontend-astro/src/components/Header.jsx)

**New `navLinks` array** (replacing lines 30-37):
```js
const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/work', label: 'Work' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
];
```

**Remove from desktop nav** (lines 126-133):
- `RationaleBlock` component
- `FastScanToggle` component

**Desktop right section** becomes: `ThemeToggle` + "Get in Touch" CTA

**Mobile menu** (lines 204-210): Remove FastScanToggle, keep only ThemeToggle

#### [MODIFY] [Footer.jsx](file:///e:/Portfolio%20Project/frontend-astro/src/components/Footer.jsx)

**Update Quick Links** (lines 55-62):
```diff
- <li><a href="/technical">Technical Work</a></li>
- <li><a href="/business">Business Strategy</a></li>
- <li><a href="/integrated">Integrated Projects</a></li>
+ <li><a href="/work">My Work</a></li>
  <li><a href="/about">About Me</a></li>
- <li><a href="/systems" ...>Systems Audit</a></li>
```

**Fix dark mode icons** — add `text-slate-200` to icon elements inside the dark circles (lines 31-49)

---

## Phase 3: Unified Work Page

#### [NEW] [work.astro](file:///e:/Portfolio%20Project/frontend-astro/src/pages/work.astro)

Unified project page combining Technical/Business/Integrated with filter tabs. Structure:

```
Hero → Bio (role-specific) 
Filter Tabs: [All] [Technical] [Business] [Integrated]
ProjectGallery (all projects, filterable)
CTA section
```

**Keep old pages** (`technical.astro`, `business.astro`, `integrated.astro`) as-is temporarily for any existing links, but they are no longer linked from navigation.

---

## Phase 4: Featured Image Fix

#### [MODIFY] [index.astro](file:///e:/Portfolio%20Project/frontend-astro/src/pages/index.astro#L151-L158)

Change featured project image from `client:visible` (lazy) to eager loading:
```diff
  <OptimizedImage
      src={featuredProject.image}
      alt={featuredProject.name}
      width={800}
      height={600}
-     client:visible
+     client:load
      className="absolute inset-0 w-full h-full object-cover"
+     priority={true}
  />
```

---

## Phase 5: Dark Mode Fixes

#### [MODIFY] [Footer.jsx](file:///e:/Portfolio%20Project/frontend-astro/src/components/Footer.jsx)

Add `text-slate-200` to social link icon wrappers and ensure hover states work in dark mode.

#### [MODIFY] [index.astro](file:///e:/Portfolio%20Project/frontend-astro/src/pages/index.astro#L264-L287)

Improve CTA button contrast: ensure "Download Resume" button has `border-white/50 text-white` with visible hover state.

---

## Phase 6: SEO & Meta

#### [MODIFY] [Layout.astro](file:///e:/Portfolio%20Project/frontend-astro/src/layouts/Layout.astro)

Add to `<head>`:
```html
<!-- Open Graph -->
<meta property="og:title" content={title} />
<meta property="og:description" content="Business Analyst with Engineering DNA — CSE + MBA Portfolio" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://portfolio-62b.pages.dev/" />
<meta property="og:image" content="https://portfolio-62b.pages.dev/images/og-image.png" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={title} />
<meta name="twitter:description" content="Business Analyst with Engineering DNA" />

<!-- JSON-LD -->
<script type="application/ld+json">{...PersonSchema...}</script>
```

#### [NEW] [404.astro](file:///e:/Portfolio%20Project/frontend-astro/src/pages/404.astro)

Simple, clean 404 page with "Go Home" CTA.

---

## Phase 7: Contact Page Positioning

#### [MODIFY] [contact.astro](file:///e:/Portfolio%20Project/frontend-astro/src/pages/contact.astro)

Update `opportunities` array (lines 40-47):
```diff
  const opportunities = [
-   'Product Management',
-   'Technical Consulting',
    'Business Analysis',
-   'Strategy Roles',
-   'Full-Stack Development',
-   'Data Science'
+   'Product Analysis',
+   'Data Analytics',
+   'Strategy & Consulting',
+   'Technical Business Roles',
  ];
```

---

## Verification Plan

### Automated
- `npm run build` — ensure zero build errors after all changes
- Visual check of all pages in dev server

### Manual
- Verify email link works (`mailto:chandranshukumar01@gmail.com`)
- Verify GitHub link resolves (`https://github.com/Chandranshukumar01`)
- Check dark mode on all pages (footer icons, CTA buttons)
- Check featured image loads on homepage
- Test `/work` page filter tabs
- Test mobile hamburger menu (should show 4 items)
- Check OG tags render (use ogp.me debugger or Twitter card validator)
