#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const reportDir = path.join(rootDir, 'reports');
const reportJsonPath = path.join(reportDir, 'bundle-guard-report.json');
const reportTextPath = path.join(reportDir, 'bundle-guard-report.txt');

const MAX_TOTAL_JS_KB = Number(process.env.BUNDLE_GUARD_MAX_TOTAL_JS_KB || 2500);
const MAX_TOTAL_CSS_KB = Number(process.env.BUNDLE_GUARD_MAX_TOTAL_CSS_KB || 150);
const MAX_JS_CHUNK_KB = Number(process.env.BUNDLE_GUARD_MAX_JS_CHUNK_KB || 1000);
const MAX_CSS_CHUNK_KB = Number(process.env.BUNDLE_GUARD_MAX_CSS_CHUNK_KB || 200);

const buildDir = path.join(rootDir, 'build');
const staticDir = path.join(buildDir, 'static');
const jsDir = path.join(staticDir, 'js');
const cssDir = path.join(staticDir, 'css');

const toKB = (bytes) => Number((bytes / 1024).toFixed(2));

const readAssets = (dirPath, extension) => {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(extension))
    .map((file) => {
      const filePath = path.join(dirPath, file);
      const stats = fs.statSync(filePath);
      return {
        file,
        bytes: stats.size,
        kilobytes: toKB(stats.size),
      };
    });
};

const sumBytes = (assets) => assets.reduce((total, asset) => total + asset.bytes, 0);
const maxAsset = (assets) =>
  assets.reduce((max, asset) => (asset.bytes > max.bytes ? asset : max), { bytes: 0, file: 'n/a' });

const ensureReportDir = () => {
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }
};

const report = {
  generatedAt: new Date().toISOString(),
  budgets: {
    maxTotalJsKb: MAX_TOTAL_JS_KB,
    maxTotalCssKb: MAX_TOTAL_CSS_KB,
    maxJsChunkKb: MAX_JS_CHUNK_KB,
    maxCssChunkKb: MAX_CSS_CHUNK_KB,
  },
  totals: {
    jsKb: 0,
    cssKb: 0,
  },
  largestAssets: {
    js: null,
    css: null,
  },
  assets: {
    js: [],
    css: [],
  },
  warnings: [],
  errors: [],
};

if (!fs.existsSync(staticDir)) {
  report.errors.push({
    type: 'missing-build',
    message: 'Build output not found. Run npm run build first.',
  });
} else {
  const jsAssets = readAssets(jsDir, '.js');
  const cssAssets = readAssets(cssDir, '.css');

  const totalJsBytes = sumBytes(jsAssets);
  const totalCssBytes = sumBytes(cssAssets);

  report.assets.js = jsAssets;
  report.assets.css = cssAssets;
  report.totals.jsKb = toKB(totalJsBytes);
  report.totals.cssKb = toKB(totalCssBytes);

  const largestJs = maxAsset(jsAssets);
  const largestCss = maxAsset(cssAssets);

  report.largestAssets.js = {
    file: largestJs.file,
    kilobytes: toKB(largestJs.bytes),
  };
  report.largestAssets.css = {
    file: largestCss.file,
    kilobytes: toKB(largestCss.bytes),
  };

  if (report.totals.jsKb > MAX_TOTAL_JS_KB) {
    report.errors.push({
      type: 'total-js',
      actualKb: report.totals.jsKb,
      limitKb: MAX_TOTAL_JS_KB,
    });
  }

  if (report.totals.cssKb > MAX_TOTAL_CSS_KB) {
    report.errors.push({
      type: 'total-css',
      actualKb: report.totals.cssKb,
      limitKb: MAX_TOTAL_CSS_KB,
    });
  }

  if (report.largestAssets.js.kilobytes > MAX_JS_CHUNK_KB) {
    report.errors.push({
      type: 'js-chunk',
      file: report.largestAssets.js.file,
      actualKb: report.largestAssets.js.kilobytes,
      limitKb: MAX_JS_CHUNK_KB,
    });
  }

  if (report.largestAssets.css.kilobytes > MAX_CSS_CHUNK_KB) {
    report.errors.push({
      type: 'css-chunk',
      file: report.largestAssets.css.file,
      actualKb: report.largestAssets.css.kilobytes,
      limitKb: MAX_CSS_CHUNK_KB,
    });
  }
}

ensureReportDir();
fs.writeFileSync(reportJsonPath, JSON.stringify(report, null, 2));

const textReport = [
  'Bundle Guard Report',
  '===================',
  `Generated: ${report.generatedAt}`,
  '',
  `Total JS: ${report.totals.jsKb} KB (budget ${MAX_TOTAL_JS_KB} KB)`,
  `Total CSS: ${report.totals.cssKb} KB (budget ${MAX_TOTAL_CSS_KB} KB)`,
  '',
  `Largest JS chunk: ${report.largestAssets.js?.file || 'n/a'} (${report.largestAssets.js?.kilobytes || 0} KB)`,
  `Largest CSS chunk: ${report.largestAssets.css?.file || 'n/a'} (${report.largestAssets.css?.kilobytes || 0} KB)`,
  '',
  `Errors: ${report.errors.length}`,
].join('\n');

fs.writeFileSync(reportTextPath, textReport);

console.log(`Bundle Guard: JS ${report.totals.jsKb} KB, CSS ${report.totals.cssKb} KB.`);
console.log(`Report written to: ${reportJsonPath}`);

if (report.errors.length > 0) {
  console.error('Bundle Guard failed due to budget violations.');
  process.exit(1);
}
