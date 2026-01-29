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

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const ssrDiffConfig = {
  enabled: process.env.SSR_DIFF_FAIL_ON_CHANGE === '1',
  maxDelta: toNumber(process.env.SSR_DIFF_MAX_DELTA, 0),
  maxTextDelta: toNumber(
    process.env.SSR_DIFF_MAX_TEXT_DELTA,
    toNumber(process.env.SSR_DIFF_MAX_DELTA, 0)
  ),
};

const isHydrationError = (message) =>
  hydrationErrorPatterns.some((pattern) => pattern.test(message));

const stripNoise = (html) =>
  html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

const stripAttributes = (html) =>
  html.replace(/<([a-zA-Z0-9-]+)(\s[^>]*?)?>/g, '<$1>');

const normalizeHtml = (html) => stripAttributes(stripNoise(html));

const buildTagCounts = (html) => {
  const counts = {};
  const tagRegex = /<(?!\/)([a-zA-Z0-9-]+)(\s|>)/g;
  let match = tagRegex.exec(html);

  while (match) {
    const tag = match[1].toLowerCase();
    counts[tag] = (counts[tag] || 0) + 1;
    match = tagRegex.exec(html);
  }

  return counts;
};

const buildWordSet = (html) => {
  const text = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

  if (!text) {
    return new Set();
  }

  return new Set(text.split(' '));
};

const computeTagDelta = (beforeCounts, afterCounts) => {
  const allTags = new Set([...Object.keys(beforeCounts), ...Object.keys(afterCounts)]);
  let total = 0;
  let diff = 0;

  for (const tag of allTags) {
    const before = beforeCounts[tag] || 0;
    const after = afterCounts[tag] || 0;
    total += Math.max(before, after);
    diff += Math.abs(before - after);
  }

  return total === 0 ? 0 : diff / total;
};

const computeSetDelta = (beforeSet, afterSet) => {
  if (beforeSet.size === 0 && afterSet.size === 0) {
    return 0;
  }

  let intersection = 0;
  for (const value of beforeSet) {
    if (afterSet.has(value)) {
      intersection += 1;
    }
  }

  const union = beforeSet.size + afterSet.size - intersection;
  return union === 0 ? 0 : 1 - intersection / union;
};

const compareSnapshots = (beforeHtml, afterHtml) => {
  const normalizedBefore = normalizeHtml(beforeHtml);
  const normalizedAfter = normalizeHtml(afterHtml);

  const tagDelta = computeTagDelta(
    buildTagCounts(normalizedBefore),
    buildTagCounts(normalizedAfter)
  );
  const textDelta = computeSetDelta(
    buildWordSet(normalizedBefore),
    buildWordSet(normalizedAfter)
  );
  const delta = Number(((tagDelta + textDelta) / 2).toFixed(4));

  return {
    delta,
    tagDelta: Number(tagDelta.toFixed(4)),
    textDelta: Number(textDelta.toFixed(4)),
    beforeLength: normalizedBefore.length,
    afterLength: normalizedAfter.length,
  };
};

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

      if (ssrDiffConfig.enabled) {
        const diffSummary = compareSnapshots(beforeHydrationHtml, afterHydrationHtml);
        await testInfo.attach('ssr-diff.json', {
          body: Buffer.from(JSON.stringify(diffSummary, null, 2), 'utf-8'),
          contentType: 'application/json',
        });

        if (
          diffSummary.delta > ssrDiffConfig.maxDelta ||
          diffSummary.textDelta > ssrDiffConfig.maxTextDelta
        ) {
          throw new Error(
            `SSR/HTML diff exceeded on ${route}. ` +
              `delta=${diffSummary.delta} (max ${ssrDiffConfig.maxDelta}), ` +
              `textDelta=${diffSummary.textDelta} (max ${ssrDiffConfig.maxTextDelta}).`
          );
        }
      }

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
