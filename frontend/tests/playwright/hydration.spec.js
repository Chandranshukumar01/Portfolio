const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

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

const getRouteSlug = (route) =>
  route === '/' ? 'root' : route.replace(/^\//, '').replace(/\//g, '-');

const getHydrationReportDir = (route) => {
  const reportDir = path.join(
    process.cwd(),
    'reports',
    'hydration-diffs',
    getRouteSlug(route)
  );
  fs.mkdirSync(reportDir, { recursive: true });
  return reportDir;
};

const writeReportFile = (dir, filename, content) => {
  fs.writeFileSync(path.join(dir, filename), content, 'utf-8');
};

const formatHtmlForDiff = (html) =>
  stripNoise(html)
    .replace(/></g, '>\n<')
    .replace(/\n{2,}/g, '\n')
    .trim();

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

const summarizeTagDiffs = (beforeHtml, afterHtml, limit = 40) => {
  const beforeCounts = buildTagCounts(beforeHtml);
  const afterCounts = buildTagCounts(afterHtml);
  const tags = new Set([...Object.keys(beforeCounts), ...Object.keys(afterCounts)]);

  return Array.from(tags)
    .map((tag) => {
      const before = beforeCounts[tag] || 0;
      const after = afterCounts[tag] || 0;
      return {
        tag,
        before,
        after,
        delta: before === 0 && after === 0 ? 0 : Number((Math.abs(before - after) / Math.max(before, after)).toFixed(4)),
      };
    })
    .filter((entry) => entry.before !== entry.after)
    .sort((a, b) => b.delta - a.delta)
    .slice(0, limit);
};

const summarizeWordDiffs = (beforeHtml, afterHtml, limit = 80) => {
  const beforeSet = buildWordSet(beforeHtml);
  const afterSet = buildWordSet(afterHtml);

  const added = [];
  const removed = [];

  for (const word of afterSet) {
    if (!beforeSet.has(word)) {
      added.push(word);
    }
  }

  for (const word of beforeSet) {
    if (!afterSet.has(word)) {
      removed.push(word);
    }
  }

  return {
    added: added.slice(0, limit),
    removed: removed.slice(0, limit),
  };
};

const buildLineDiffs = (beforeHtml, afterHtml, limit = 160) => {
  const beforeLines = formatHtmlForDiff(beforeHtml).split('\n');
  const afterLines = formatHtmlForDiff(afterHtml).split('\n');
  const maxLines = Math.max(beforeLines.length, afterLines.length);
  const entries = [];

  for (let index = 0; index < maxLines; index += 1) {
    if (entries.length >= limit) {
      break;
    }

    const beforeLine = beforeLines[index];
    const afterLine = afterLines[index];

    if (beforeLine === afterLine) {
      continue;
    }

    if (beforeLine && beforeLine.trim()) {
      entries.push({
        type: 'removed',
        line: index + 1,
        content: beforeLine.trim(),
      });
    }

    if (entries.length >= limit) {
      break;
    }

    if (afterLine && afterLine.trim()) {
      entries.push({
        type: 'added',
        line: index + 1,
        content: afterLine.trim(),
      });
    }
  }

  return entries;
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

      const reportDir = getHydrationReportDir(route);
      writeReportFile(reportDir, 'before-hydration.html', beforeHydrationHtml);

      // Allow hydration to complete after initial paint.
      await page.waitForTimeout(1200);

      const afterHydrationHtml = await page.content();
      await testInfo.attach('after-hydration.html', {
        body: Buffer.from(afterHydrationHtml, 'utf-8'),
        contentType: 'text/html',
      });

      writeReportFile(reportDir, 'after-hydration.html', afterHydrationHtml);

      if (ssrDiffConfig.enabled) {
        const diffSummary = compareSnapshots(beforeHydrationHtml, afterHydrationHtml);
        await testInfo.attach('ssr-diff.json', {
          body: Buffer.from(JSON.stringify(diffSummary, null, 2), 'utf-8'),
          contentType: 'application/json',
        });

        writeReportFile(reportDir, 'ssr-diff.json', JSON.stringify(diffSummary, null, 2));

        if (process.env.SSR_DIFF_DEBUG === '1') {
          const normalizedBefore = normalizeHtml(beforeHydrationHtml);
          const normalizedAfter = normalizeHtml(afterHydrationHtml);
          const formattedBefore = formatHtmlForDiff(beforeHydrationHtml);
          const formattedAfter = formatHtmlForDiff(afterHydrationHtml);
          const detailPayload = {
            tagDiffs: summarizeTagDiffs(normalizedBefore, normalizedAfter),
            wordDiffs: summarizeWordDiffs(normalizedBefore, normalizedAfter),
            lineDiffs: buildLineDiffs(beforeHydrationHtml, afterHydrationHtml),
          };

          await testInfo.attach('ssr-diff-details.json', {
            body: Buffer.from(JSON.stringify(detailPayload, null, 2), 'utf-8'),
            contentType: 'application/json',
          });

          await testInfo.attach('before-hydration.pretty.html', {
            body: Buffer.from(formattedBefore, 'utf-8'),
            contentType: 'text/html',
          });

          await testInfo.attach('after-hydration.pretty.html', {
            body: Buffer.from(formattedAfter, 'utf-8'),
            contentType: 'text/html',
          });

          writeReportFile(
            reportDir,
            'ssr-diff-details.json',
            JSON.stringify(detailPayload, null, 2)
          );
          writeReportFile(reportDir, 'before-hydration.pretty.html', formattedBefore);
          writeReportFile(reportDir, 'after-hydration.pretty.html', formattedAfter);
        }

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
