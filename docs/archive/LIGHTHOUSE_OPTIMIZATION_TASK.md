# Lighthouse 100/100 Optimization Task

## Objective
Achieve 100/100 across all Lighthouse categories (Performance, Accessibility, Best Practices, SEO).

---

## Performance (Highest Priority)
- [ ] Optimize PostHog loading (lazy-load after LCP)
- [ ] Add preconnect hints for `us.i.posthog.com` and `images.unsplash.com`
- [ ] Verify image optimization (GitHub avatar, Unsplash images)
- [ ] Review animations for GPU-friendly properties (transform/opacity)

---

## Accessibility
- [x] Add aria-labels to GitHub/LinkedIn icons (already done)
- [ ] Verify color contrast meets WCAG AA (4.5:1 ratio)
- [ ] Verify heading hierarchy (`h1` → `h2` → `h3` → `h4`)
- [x] Add skip-to-content link (already done)
- [x] Focus styles for keyboard navigation (already done)

---

## Best Practices / Security
- [ ] Add Content-Security-Policy (CSP) meta tag
- [ ] Document required server headers (HSTS, COOP, X-Frame-Options)
- [ ] Verify no deprecated APIs in console

---

## SEO
- [x] Structured data (JSON-LD) present
- [x] Meta tags present
- [ ] Verify structured data with Google Rich Results Test
