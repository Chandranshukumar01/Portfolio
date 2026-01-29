const { test, expect } = require('@playwright/test');

const hydrationErrorPatterns = [
  /Hydration failed because/i,
  /Text content did not match/i,
  /Warning: Expected server HTML/i,
  /Minified React error #418/i,
  /There was an error while hydrating/i,
];

const isCI = !!process.env.CI;

const routesToCheck = isCI
  ? ['/', '/technical', '/business', '/integrated', '/about', '/contact']
  : ['/', '/technical', '/business', '/integrated', '/about', '/contact', '/gallery', '/skills-galaxy'];

const isHydrationError = (message) =>
  hydrationErrorPatterns.some((pattern) => pattern.test(message));

test.describe('Hydration mismatch detection', () => {
  for (const route of routesToCheck) {
    test(`no hydration console errors on ${route}`, async ({ page }) => {
      const hydrationErrors = [];

      page.on('console', (message) => {
        const type = message.type();
        const text = message.text();

        if ((type === 'warning' || type === 'error') && isHydrationError(text)) {
          hydrationErrors.push({ type, text });
        }
      });

      page.on('pageerror', (error) => {
        if (isHydrationError(error.message || '')) {
          hydrationErrors.push({ type: 'pageerror', text: error.message });
        }
      });

      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.ok()).toBeTruthy();

      // Allow hydration to complete after initial paint.
      await page.waitForTimeout(1200);

      if (hydrationErrors.length > 0) {
        const formatted = hydrationErrors
          .map((item) => `[${item.type}] ${item.text}`)
          .join('\n');

        throw new Error(
          `Hydration mismatch detected on ${route}:\n${formatted}`
        );
      }
    });
  }
});
