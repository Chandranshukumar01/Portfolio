#!/usr/bin/env node

/**
 * Pre-Deployment Testing Script
 * 
 * This script helps automate some of the pre-deployment checks
 * Run with: node scripts/test-pre-deployment.js
 */

const fs = require('fs');
const path = require('path');

console.log('🧪 Pre-Deployment Testing Script\n');
console.log('=====================================\n');

// Check if build directory exists
const buildDir = path.join(__dirname, '..', 'build');
const buildExists = fs.existsSync(buildDir);

console.log('1. Build Verification');
console.log('---------------------');
if (buildExists) {
  console.log('✅ Build directory exists');
  
  // Check for key files
  const manifestPath = path.join(buildDir, 'asset-manifest.json');
  const indexPath = path.join(buildDir, 'index.html');
  
  if (fs.existsSync(manifestPath)) {
    console.log('✅ asset-manifest.json found');
    try {
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      console.log(`   - Entry points: ${Object.keys(manifest.files || {}).length}`);
    } catch (error) {
      console.log('⚠️  Could not parse manifest', error);
    }
  } else {
    console.log('❌ asset-manifest.json missing');
  }
  
  if (fs.existsSync(indexPath)) {
    console.log('✅ index.html found');
  } else {
    console.log('❌ index.html missing');
  }
  
  // Check bundle sizes
  const staticDir = path.join(buildDir, 'static');
  if (fs.existsSync(staticDir)) {
    console.log('\n2. Bundle Analysis');
    console.log('------------------');
    
    const jsDir = path.join(staticDir, 'js');
    const cssDir = path.join(staticDir, 'css');
    
    if (fs.existsSync(jsDir)) {
      const jsFiles = fs.readdirSync(jsDir).filter(f => f.endsWith('.js'));
      let totalJSSize = 0;
      jsFiles.forEach(file => {
        const filePath = path.join(jsDir, file);
        const stats = fs.statSync(filePath);
        const sizeKB = (stats.size / 1024).toFixed(2);
        totalJSSize += stats.size;
        console.log(`   ${file}: ${sizeKB} KB`);
      });
      console.log(`   Total JS: ${(totalJSSize / 1024).toFixed(2)} KB`);
    }
    
    if (fs.existsSync(cssDir)) {
      const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
      let totalCSSSize = 0;
      cssFiles.forEach(file => {
        const filePath = path.join(cssDir, file);
        const stats = fs.statSync(filePath);
        const sizeKB = (stats.size / 1024).toFixed(2);
        totalCSSSize += stats.size;
        console.log(`   ${file}: ${sizeKB} KB`);
      });
      console.log(`   Total CSS: ${(totalCSSSize / 1024).toFixed(2)} KB`);
    }
  }
} else {
  console.log('❌ Build directory does not exist');
  console.log('   Run: npm run build');
  process.exit(1);
}

console.log('\n3. Dependency Check');
console.log('-------------------');
const packageJsonPath = path.join(__dirname, '..', 'package.json');
if (fs.existsSync(packageJsonPath)) {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  console.log(`✅ React: ${packageJson.dependencies.react || 'not found'}`);
  console.log(`✅ React Router: ${packageJson.dependencies['react-router-dom'] || 'not found'}`);
  console.log(`✅ GSAP: ${packageJson.dependencies.gsap || 'not found'}`);
}

console.log('\n4. Next Steps');
console.log('-------------');
console.log('✅ Automated checks complete');
console.log('\n📋 Manual Testing Required:');
console.log('   1. Run Lighthouse audit in Chrome DevTools');
console.log('   2. Test all routes manually');
console.log('   3. Check console for errors');
console.log('   4. Test on multiple browsers');
console.log('   5. Test with network throttling');
console.log('   6. Verify accessibility with screen reader');
console.log('\n📝 Record results in: docs/PRE_DEPLOYMENT_TEST_RESULTS.md');
