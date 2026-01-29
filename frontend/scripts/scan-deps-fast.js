/**
 * FAST Dependency Scanner - Batched by subfolder
 * Run: node scripts/scan-deps-fast.js
 */

const fs = require('fs');
const path = require('path');

const root = process.cwd();
const pkgPath = path.join(root, 'package.json');

if (!fs.existsSync(pkgPath)) {
    console.error('ERROR: No package.json found in', root);
    process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const deps = Object.keys(pkg.dependencies || {});
const exts = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs']);
const used = new Set();

function extractPkgName(spec) {
    if (!spec || spec.startsWith('.') || spec.startsWith('/') || spec.startsWith('#')) return null;
    if (spec.startsWith('@')) {
        const parts = spec.split('/');
        return parts.length >= 2 ? parts.slice(0, 2).join('/') : null;
    }
    return spec.split('/')[0];
}

function scanFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const patterns = [
            /\bfrom\s+['"]([^'"]+)['"]/g,
            /\brequire\(\s*['"]([^'"]+)['"]\s*\)/g,
            /\bimport\(\s*['"]([^'"]+)['"]\s*\)/g
        ];
        for (const regex of patterns) {
            let match;
            while ((match = regex.exec(content))) {
                const pkgName = extractPkgName(match[1]);
                if (pkgName) used.add(pkgName);
            }
        }
    } catch (error) {
        console.warn('WARN: Failed to scan file', filePath, error);
    }
}

function walkDir(dir) {
    let files = [];
    try {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                if (['node_modules', 'build', 'coverage', '.git', 'dist'].includes(entry.name)) continue;
                files = files.concat(walkDir(fullPath));
            } else if (exts.has(path.extname(entry.name))) {
                files.push(fullPath);
            }
        }
    } catch (error) {
        console.warn('WARN: Failed to read directory', dir, error);
    }
    return files;
}

console.log('Fast Dependency Scanner');
console.log('='.repeat(50));

const srcDir = path.join(root, 'src');
const startTime = Date.now();

// Scan all src files
const allFiles = walkDir(srcDir);
console.log('Scanning ' + allFiles.length + ' source files...');

for (const file of allFiles) {
    scanFile(file);
}

// Scan config files
const configFiles = ['craco.config.js', '.lighthouserc.js', 'tailwind.config.js', 'postcss.config.js'];
for (const configFile of configFiles) {
    const configPath = path.join(root, configFile);
    if (fs.existsSync(configPath)) {
        scanFile(configPath);
    }
}

const usedDeps = deps.filter(d => used.has(d)).sort();
const unusedDeps = deps.filter(d => !used.has(d)).sort();
const totalTime = Date.now() - startTime;

console.log('Scan completed in ' + totalTime + 'ms');
console.log('='.repeat(50));

console.log('');
console.log('USED_DEPENDENCIES(' + usedDeps.length + '):');
usedDeps.forEach(d => console.log(d));

console.log('');
console.log('POSSIBLY_UNUSED_DEPENDENCIES(' + unusedDeps.length + '):');
unusedDeps.forEach(d => console.log(d));
