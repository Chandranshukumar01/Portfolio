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
    test(`no hydration console errors on ${route}`, async ({ page }, testInfo) => {
      const hydrationErrors = [];
      const allConsole = [];
      const allPageErrors = [];

      page.on('console', (message) => {
        const type = message.type();
        const text = message.text();

        allConsole.push({ type, text });

        if ((type === 'warning' || type === 'error') && isHydrationError(text)) {
          hydrationErrors.push({ type, text });
        }
      });

      page.on('pageerror', (error) => {
        const message = error?.message || '';
        allPageErrors.push(message);
        if (isHydrationError(message)) {
          hydrationErrors.push({ type: 'pageerror', text: message });
        }
      });

      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.ok()).toBeTruthy();

      // Capture initial HTML snapshot as early as possible.
      const beforeHydrationHtml = await page.content();
      await testInfo.attach('before-hydration.html', {
        body: Buffer.from(beforeHydrationHtml, 'utf-8'),
        contentType: 'text/html',
      });

      // Allow hydration to complete after initial paint.
      await page.waitForTimeout(1200);

      const afterHydrationHtml = await page.content();
      await testInfo.attach('after-hydration.html', {
        body: Buffer.from(afterHydrationHtml, 'utf-8'),
        contentType: 'text/html',
      });

      const consoleDump = allConsole.map((m) => `[${m.type}] ${m.text}`).join('\n');
      await testInfo.attach('console.log', {
        body: Buffer.from(consoleDump, 'utf-8'),
        contentType: 'text/plain',
      });

      if (allPageErrors.length > 0) {
        await testInfo.attach('pageerrors.log', {
          body: Buffer.from(allPageErrors.join('\n'), 'utf-8'),
          contentType: 'text/plain',
        });
      }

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
