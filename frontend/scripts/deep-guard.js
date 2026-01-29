#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const reportDir = path.join(rootDir, 'reports');
const reportJsonPath = path.join(reportDir, 'deep-guard-report.json');
const reportTextPath = path.join(reportDir, 'deep-guard-report.txt');

const MAX_BYTES = Number(process.env.DEEP_GUARD_MAX_BYTES || 1500 * 1024);
const MAX_LINES = Number(process.env.DEEP_GUARD_MAX_LINES || 3000);
const FAIL_ON_WARNINGS = process.env.DEEP_GUARD_FAIL_ON_WARNINGS === '1';
const MAX_JSON_PARSE_BYTES = Number(process.env.DEEP_GUARD_MAX_JSON_BYTES || 2 * 1024 * 1024);

const EXCLUDE_DIRS = new Set([
  'node_modules',
  'build',
  'coverage',
  'playwright-report',
  'test-results',
  '.lighthouseci',
  'lh-artifacts',
  '.cache',
  '.git',
  'reports',
]);

const TEXT_EXTENSIONS = new Set([
  '.js',
  '.jsx',
  '.ts',
  '.tsx',
  '.css',
  '.scss',
  '.sass',
  '.html',
  '.md',
  '.json',
  '.yml',
  '.yaml',
  '.svg',
  '.txt',
  '.env',
]);

const report = {
  generatedAt: new Date().toISOString(),
  rootDir,
  totals: { files: 0, bytes: 0, lines: 0 },
  files: [],
  warnings: [],
  errors: [],
};

const shouldExclude = (name) => EXCLUDE_DIRS.has(name);

const countLines = (content) => {
  if (content.length === 0) return 0;
  return content.split(/\r?\n/).length;
};

const analyzeFile = (filePath) => {
  const stats = fs.statSync(filePath);
  const relPath = path.relative(rootDir, filePath);
  const ext = path.extname(filePath).toLowerCase();
  const isText = TEXT_EXTENSIONS.has(ext);

  const fileInfo = {
    path: relPath,
    extension: ext || 'none',
    bytes: stats.size,
    lines: null,
    isText,
    jsonValid: null,
  };

  report.totals.files += 1;
  report.totals.bytes += stats.size;

  if (isText) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      const lines = countLines(content);
      fileInfo.lines = lines;
      report.totals.lines += lines;

      if (ext === '.json' && stats.size <= MAX_JSON_PARSE_BYTES) {
        try {
          JSON.parse(content);
          fileInfo.jsonValid = true;
        } catch (error) {
          fileInfo.jsonValid = false;
          report.errors.push({
            type: 'json-parse',
            path: relPath,
            message: error.message,
          });
        }
      }
    } catch (error) {
      report.errors.push({
        type: 'read-failure',
        path: relPath,
        message: error.message,
      });
    }
  }

  if (fileInfo.lines !== null && fileInfo.lines > MAX_LINES) {
    report.warnings.push({
      type: 'line-count',
      path: relPath,
      lines: fileInfo.lines,
      limit: MAX_LINES,
    });
  }

  if (fileInfo.bytes > MAX_BYTES) {
    report.warnings.push({
      type: 'file-size',
      path: relPath,
      bytes: fileInfo.bytes,
      limit: MAX_BYTES,
    });
  }

  report.files.push(fileInfo);
};

const walkDir = (dirPath) => {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    if (shouldExclude(entry.name)) {
      continue;
    }

    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (entry.isFile()) {
      analyzeFile(fullPath);
    }
  }
};

const ensureReportDir = () => {
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }
};

const writeReports = () => {
  ensureReportDir();

  const bySize = [...report.files].sort((a, b) => b.bytes - a.bytes).slice(0, 15);
  const byLines = [...report.files]
    .filter((file) => file.lines !== null)
    .sort((a, b) => b.lines - a.lines)
    .slice(0, 15);

  const textReport = [
    'Deep Guard Report',
    '=================',
    `Generated: ${report.generatedAt}`,
    `Root: ${report.rootDir}`,
    '',
    `Files scanned: ${report.totals.files}`,
    `Total bytes: ${report.totals.bytes}`,
    `Total lines: ${report.totals.lines}`,
    '',
    `Warnings: ${report.warnings.length}`,
    `Errors: ${report.errors.length}`,
    '',
    'Top files by size:',
    ...bySize.map((file) => `- ${file.path} (${file.bytes} bytes)`),
    '',
    'Top files by line count:',
    ...byLines.map((file) => `- ${file.path} (${file.lines} lines)`),
    '',
  ].join('\n');

  fs.writeFileSync(reportJsonPath, JSON.stringify(report, null, 2));
  fs.writeFileSync(reportTextPath, textReport);
};

const finish = () => {
  const hasErrors = report.errors.length > 0;
  const hasWarnings = report.warnings.length > 0;
  const shouldFail = hasErrors || (FAIL_ON_WARNINGS && hasWarnings);

  console.log(`Deep Guard: ${report.totals.files} files scanned.`);
  console.log(`Warnings: ${report.warnings.length}. Errors: ${report.errors.length}.`);
  console.log(`Report written to: ${reportJsonPath}`);

  if (shouldFail) {
    console.error('Deep Guard failed due to warnings/errors.');
    process.exit(1);
  }
};

walkDir(rootDir);
writeReports();
finish();
