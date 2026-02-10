# Portfolio Overhaul — Master Task List

## Phase 1: Critical Data & Identity Fixes ✅
- [x] Fix contact info in `mock.ts` (email → real, GitHub → correct URL)
- [x] Rewrite hero identity (tagline → "Business Analyst with Engineering DNA")
- [x] Rewrite CTA copy in `index.astro` (BA positioning)
- [x] Reframe HR internship → "Enterprise Systems Intern"
- [x] Fix MBA education ("Marketing & Finance")

## Phase 2: Navigation Redesign ✅
- [x] Simplify `Header.jsx` to 4 items: Home / Work / About / Contact
- [x] Remove RationaleBlock and FastScanToggle from nav
- [x] Update mobile menu to match
- [x] Update `Footer.jsx` links + dark mode icon fix

## Phase 3: Unified Work Page ✅
- [x] Create `src/pages/work.astro` with filter tabs
- [x] Update all internal links to `/work`

## Phase 4: Featured Image Fix ✅
- [x] Changed featured image to `client:load` with `priority={true}`

## Phase 5: Dark Mode Fixes ✅
- [x] Footer social icons → `text-slate-200`
- [x] CTA section button contrast improved

## Phase 6: SEO & Meta ✅
- [x] Added OG meta tags to `Layout.astro`
- [x] Added Twitter Card meta tags
- [x] Updated meta description for BA positioning
- [x] Created `404.astro` page

## Phase 7: Contact Positioning ✅
- [x] Updated `contact.astro` opportunities (BA/PA/Data Analytics first)

## Phase 8: Polish
- [x] Replace emoji tech icons (Done — used `▸` bullets)
- [x] Reduce hero whitespace (min-h-screen → min-h-[85vh])
- [x] Equalize pathway card heights on homepage <!-- id: 10 -->
- [x] Fix "Element type is invalid" on Contact page (react-turnstile SSR issue)
- [x] Fix React hydration mismatches in OptimizedImage
- [x] Verify Tabs component functionality in About page
- [x] Update documentation (READMEs) for BA focus
- [x] Push all changes to GitHub
- [x] Migrate ESLint to Flat Config (v9 support)
