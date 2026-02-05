# Portfolio Project Roadmap

## Phase 1: Content & Personalization (Immediate Priority)
The project currently uses robust placeholder data ("Alex Johnson"). To make this *your* portfolio, we need to replace this with your actual achievements.

- [ ] **Migrate `src/data/mock.js`**: Replace all "Alex Johnson" content with your real details.
    - [ ] `personalInfo` (Bio, Links, Contact)
    - [ ] `projects` (Real case studies: "Customer Churn", "Market Entry", etc.)
    - [ ] `experience` (Work history)
    - [ ] `education` (Degrees)
- [ ] **Asset Replacement**: Replace Unsplash placeholder images.
    - [ ] Author photo (`personalInfo.photo`)
    - [ ] Project screenshots (`projects[].image`)
    - [ ] *Tip: Use high-quality WebP images for performance.*

## Phase 2: SEO & Meta Identity
The `public/index.html` file is effectively your "business card" to search engines.

- [ ] **Update `public/index.html`**:
    - [ ] Change `<title>` tag.
    - [ ] Update `<meta name="description">` to your personal elevator pitch.
    - [ ] Update Open Graph (OG) tags for nice link previews on LinkedIn/Twitter.
    - [ ] Update `structured data` (JSON-LD) script at the bottom of `<head>`.
- [ ] **PostHog Analytics**:
    - [ ] Confirm if you want to keep the PostHog analytics integration or remove it.
    - [ ] If keeping, update the API key in the `<script>` tag.

## Phase 3: Functional Polish
Ensure the interactive elements work as expected for a recruiter/client.

- [ ] **Contact Form**: Verify where the "Get in Touch" form sends data. (Is it EmailJS? A backend API?).
- [ ] **Broken Link Check**: Manually click all project links (GitHub/Demo) after updating data.
- [ ] **Testimonials**: If you don't have real testimonials yet, consider hiding this section temporarily rather than leaving fake ones.

## Phase 4: Performance & Deployment
Your code is high-quality (React 19, Framer Motion), so let's match that with a high-performance deployment.

- [ ] **Lighthouse Score**: Aim for 95+ on Performance/Accessibility.
    - [ ] We already fixed hydration, which helps huge with LCP/CLS.
    - [ ] Verify image sizing (using `OptimizedImage` correctly).
- [ ] **CI/CD Pipeline**:
    - [ ] Connect GitHub repo to Vercel or Netlify.
    - [ ] Enable "Deploy on Push" to `main`.
    - [ ] *Optional*: Add the Playwright hydration test as a build step to prevent regression.

## Recommended Next Task
**"Personalize Data & Assets"**
I can help you audit `mock.js` and structure your real data entry, or we can tackle the `index.html` SEO updates together.
