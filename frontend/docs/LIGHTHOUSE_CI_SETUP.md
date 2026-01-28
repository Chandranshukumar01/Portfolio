# Lighthouse CI Setup

This project uses Lighthouse CI to prevent performance regressions by running audits on every pull request and push to `main`.

## What’s Included

- `.lighthouserc.js` at `frontend/.lighthouserc.js`
- GitHub Actions workflow at `.github/workflows/lighthouse-ci.yml`
- npm scripts in `frontend/package.json`

## Quick Start (Local)

```bash
# from frontend/
npm install
npm run build
npx lhci autorun
```

## CI Workflow

The GitHub Action builds the app, serves the production build, and runs `lhci autorun`.
Artifacts are uploaded for 90 days under **lighthouse-reports**.

## Adjusting Budgets

Update thresholds in `frontend/.lighthouserc.js`:

- Performance scores
- LCP/FCP/TBT/CLS assertions

Example:

```js
assert: {
  assertions: {
    'largest-contentful-paint': ['warn', { maxNumericValue: 2500 }],
  },
}
```

## Notes

- Lighthouse runs with the mobile preset by default for LCP-focused audits. Update
  `settings.preset` in `.lighthouserc.js` if you want to switch to desktop.
- To open reports locally: `npx lhci open`

### Local Run Output Notes

- Local runs may print an upload warning about `git rev-parse HEAD` if the repo is not in a git checkout. This does not affect the audit results.
- The most reliable place to grab the latest uploaded report link after a local run is:
  - `frontend/.lighthouseci/links.json`
