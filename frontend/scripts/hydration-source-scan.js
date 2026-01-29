#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const reportDir = path.join(rootDir, 'reports');
const reportJsonPath = path.join(reportDir, 'hydration-source-scan.json');
const reportMarkdownPath = path.join(reportDir, 'hydration-source-scan.md');

const ISSUE_PATTERNS = [
  {
    id: 'window',
    label: 'Direct window usage (guard with typeof window/useEffect)',
    severity: 'high',
    regex: /\bwindow\./,
  },
  {
    id: 'document',
    label: 'Direct document usage (guard with typeof document/useEffect)',
    severity: 'high',
    regex: /\bdocument\./,
  },
  {
    id: 'navigator',
    label: 'Direct navigator usage (guard with typeof navigator/useEffect)',
    severity: 'high',
    regex: /\bnavigator\./,
  },
  {
    id: 'localStorage',
    label: 'localStorage usage (client-only)',
    severity: 'high',
    regex: /\blocalStorage\b/,
  },
  {
    id: 'sessionStorage',
    label: 'sessionStorage usage (client-only)',
    severity: 'high',
    regex: /\bsessionStorage\b/,
  },
  {
    id: 'random',
    label: 'Random values (non-deterministic SSR output)',
    severity: 'medium',
    regex: /\bMath\.random\b|\bcrypto\.randomUUID\b/,
  },
  {
    id: 'date',
    label: 'Dynamic Date usage (non-deterministic SSR output)',
    severity: 'medium',
    regex: /\bnew Date\(|\bDate\(\)/,
  },
  {
    id: 'layoutEffect',
    label: 'useLayoutEffect usage (warns during SSR)',
    severity: 'medium',
    regex: /\buseLayoutEffect\b/,
  },
  {
    id: 'matchMedia',
    label: 'matchMedia usage (client-only API)',
    severity: 'medium',
    regex: /\bmatchMedia\b/,
  },
  {
    id: 'suppressHydrationWarning',
    label: 'suppressHydrationWarning hides mismatches',
    severity: 'low',
    regex: /\bsuppressHydrationWarning\b/,
  },
  {
    id: 'dangerouslySetInnerHTML',
    label: 'dangerouslySetInnerHTML can bypass hydration checks',
    severity: 'low',
    regex: /\bdangerouslySetInnerHTML\b/,
  },
];

const GUARD_PATTERNS = [
  /typeof window/,
  /typeof document/,
  /typeof navigator/,
  /window\s*!==\s*['"]undefined['"]/,
  /window\s*===\s*['"]undefined['"]/,
  /document\s*!==\s*['"]undefined['"]/,
  /document\s*===\s*['"]undefined['"]/,
  /navigator\s*!==\s*['"]undefined['"]/,
  /navigator\s*===\s*['"]undefined['"]/,
];

const TEXT_EXTENSIONS = new Set(['.js', '.jsx', '.ts', '.tsx']);

const report = {
  generatedAt: new Date().toISOString(),
  rootDir,
  totalFiles: 0,
  totalIssues: 0,
  issuesBySeverity: { high: 0, medium: 0, low: 0 },
  issuesByPattern: {},
  issues: [],
};

const ensureReportDir = () => {
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }
};

const shouldSkipLine = (line, inBlockComment) => {
  const trimmed = line.trim();
  if (inBlockComment) {
    return true;
  }
  if (!trimmed || trimmed.startsWith('//')) {
    return true;
  }
  return false;
};

const isGuardLine = (line) => GUARD_PATTERNS.some((pattern) => pattern.test(line));

const scanFile = (filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const relativePath = path.relative(rootDir, filePath);
  let inBlockComment = false;

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    if (trimmed.includes('/*')) {
      inBlockComment = true;
    }

    if (shouldSkipLine(line, inBlockComment)) {
      if (trimmed.includes('*/')) {
        inBlockComment = false;
      }
      return;
    }

    if (trimmed.includes('*/')) {
      inBlockComment = false;
      return;
    }

    if (isGuardLine(line)) {
      return;
    }

    ISSUE_PATTERNS.forEach((pattern) => {
      if (pattern.regex.test(line)) {
        const issue = {
          file: relativePath,
          line: index + 1,
          code: trimmed,
          pattern: pattern.id,
          issue: pattern.label,
          severity: pattern.severity,
        };
        report.issues.push(issue);
        report.totalIssues += 1;
        report.issuesBySeverity[pattern.severity] += 1;
        report.issuesByPattern[pattern.id] = (report.issuesByPattern[pattern.id] || 0) + 1;
      }
    });
  });
};

const walkDir = (dirPath) => {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  entries.forEach((entry) => {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath);
      return;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!TEXT_EXTENSIONS.has(ext)) {
      return;
    }

    report.totalFiles += 1;
    scanFile(fullPath);
  });
};

const buildMarkdownReport = () => {
  const severityOrder = { high: 0, medium: 1, low: 2 };
  const issues = [...report.issues].sort((a, b) => {
    const severityCompare = severityOrder[a.severity] - severityOrder[b.severity];
    if (severityCompare !== 0) return severityCompare;
    if (a.file === b.file) return a.line - b.line;
    return a.file.localeCompare(b.file);
  });

  const lines = [
    '# Hydration Source Scan',
    '',
    `Generated: ${report.generatedAt}`,
    '',
    '## Summary',
    `- Files scanned: ${report.totalFiles}`,
    `- Total findings: ${report.totalIssues}`,
    `- High: ${report.issuesBySeverity.high} | Medium: ${report.issuesBySeverity.medium} | Low: ${report.issuesBySeverity.low}`,
    '',
    '## Findings',
  ];

  if (issues.length === 0) {
    lines.push('✅ No hydration-risk patterns detected.');
    return lines.join('\n');
  }

  let currentFile = null;
  issues.forEach((issue) => {
    if (issue.file !== currentFile) {
      currentFile = issue.file;
      lines.push('', `### ${currentFile}`);
    }

    const safeCode = issue.code.replace(/`/g, "'");
    lines.push(
      `- [${issue.severity.toUpperCase()}] Line ${issue.line}: ${issue.issue}`,
      `  \`${safeCode}\``
    );
  });

  return lines.join('\n');
};

const main = () => {
  if (!fs.existsSync(srcDir)) {
    console.error('Hydration scan skipped: src directory not found.');
    process.exit(0);
  }

  walkDir(srcDir);
  ensureReportDir();

  fs.writeFileSync(reportJsonPath, JSON.stringify(report, null, 2));
  fs.writeFileSync(reportMarkdownPath, buildMarkdownReport());

  console.log(`Hydration source scan complete: ${report.totalIssues} finding(s).`);
  console.log(`Report written to: ${reportMarkdownPath}`);
};

main();
