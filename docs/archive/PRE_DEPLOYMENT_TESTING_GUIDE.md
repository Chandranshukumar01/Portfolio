# 🧪 Pre-Deployment Testing Guide

**Purpose**: Systematic testing before implementing critical improvements  
**Date**: January 25, 2026

---

## 🚀 Quick Start

### Step 1: Run Automated Checks
```bash
cd frontend
npm run test:pre-deploy
```

This will check:
- ✅ Build directory exists
- ✅ Key files present
- ✅ Bundle sizes
- ✅ Dependencies

### Step 2: Build Production Bundle
```bash
cd frontend
npm run build
```

**Expected Output**: Build should complete without errors

**If Build Fails**:
- Check for TypeScript/ESLint errors
- Verify all dependencies are installed
- Check console for specific error messages

### Step 3: Serve Production Build
```bash
cd frontend
npm run serve
```

Or manually:
```bash
npx serve -s build -l 3000
```

Visit: `http://localhost:3000`

---

## 📊 Step-by-Step Testing Process

### Phase 1: Build & Basic Verification (15 min)

#### 1.1 Build Test
```bash
cd frontend
npm run build
```

**Check**:
- [ ] Build completes without errors
- [ ] Build time is reasonable (< 2 minutes)
- [ ] No warnings in console

**Record in**: `docs/PRE_DEPLOYMENT_TEST_RESULTS.md`

#### 1.2 Bundle Analysis
```bash
npm run build:analyze
```

**Check**:
- [ ] Total bundle size
- [ ] Largest chunks
- [ ] Unused code detected

**Record**:
- Total JS size: ___ KB
- Total CSS size: ___ KB
- Largest chunk: ___ KB

---

### Phase 2: Lighthouse Audit (30 min)

#### 2.1 Desktop Audit
1. Open Chrome DevTools (F12)
2. Go to Lighthouse tab
3. Select "Desktop"
4. Check all categories
5. Click "Analyze page load"

**Record**:
- Performance: ___ / 100
- Accessibility: ___ / 100
- Best Practices: ___ / 100
- SEO: ___ / 100

**Core Web Vitals**:
- LCP: ___ s
- FCP: ___ s
- CLS: ___
- TBT: ___ ms
- **INP: ___ ms** ⚠️ (NEW - Critical!)

**Top 5 Opportunities** (from Lighthouse):
1. 
2. 
3. 
4. 
5. 

#### 2.2 Mobile Audit
Repeat with "Mobile" selected

**Record**: Same metrics as desktop

---

### Phase 3: Performance Testing (20 min)

#### 3.1 Network Throttling
1. Open Chrome DevTools
2. Go to Network tab
3. Set throttling to "Slow 3G"
4. Reload page
5. Check Performance tab

**Record**:
- LCP on Slow 3G: ___ s
- FCP on Slow 3G: ___ s
- Time to Interactive: ___ s

#### 3.2 Long Task Detection
1. Open Chrome DevTools
2. Go to Performance tab
3. Click Record
4. Interact with page (click buttons, scroll)
5. Stop recording
6. Look for red bars (long tasks >50ms)

**Record**:
- Number of long tasks: ___
- Longest task: ___ ms
- Location of long tasks: ___

---

### Phase 4: Accessibility Testing (15 min)

#### 4.1 Chrome DevTools Accessibility
1. Open Chrome DevTools
2. Go to Lighthouse
3. Run Accessibility audit
4. Check "Accessibility" section

**Record**:
- Score: ___ / 100
- Issues found: ___

#### 4.2 Manual Checks
- [ ] Tab through page - all interactive elements focusable?
- [ ] Skip link appears on Tab?
- [ ] All images have alt text?
- [ ] Color contrast meets 4.5:1?

**Record Issues**: In test results document

---

### Phase 5: Cross-Browser Testing (30 min)

Test in each browser:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest) - if on Mac
- [ ] Edge (latest)

**For each browser, check**:
- [ ] Page loads correctly
- [ ] Animations work
- [ ] No console errors
- [ ] All features functional

**Record Issues**: Browser-specific problems

---

### Phase 6: Functionality Testing (20 min)

#### 6.1 Navigation
- [ ] All links work
- [ ] View transitions work
- [ ] Back/forward buttons work
- [ ] Mobile menu opens/closes

#### 6.2 Interactive Features
- [ ] Theme toggle works
- [ ] Forms submit correctly
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Performance gating works (3D features)

**Record Issues**: Any broken functionality

---

### Phase 7: Console & Network Analysis (15 min)

#### 7.1 Console Check
1. Open Chrome DevTools Console
2. Reload page
3. Check for:
   - [ ] JavaScript errors (red)
   - [ ] Warnings (yellow)
   - [ ] React warnings

**Record**:
- Errors: Count ___
- Warnings: Count ___

#### 7.2 Network Analysis
1. Open Network tab
2. Reload page
3. Check:
   - [ ] Total requests: ___
   - [ ] Failed requests: ___
   - [ ] Blocking requests: ___

**Record Issues**: Failed or slow requests

---

## 📝 Recording Results

### Use the Template
Open `docs/PRE_DEPLOYMENT_TEST_RESULTS.md` and fill in:

1. **Check boxes** as you complete tests
2. **Record metrics** in the provided spaces
3. **List issues** in the Issues sections
4. **Prioritize** in Critical Issues Summary

### Example Entry:
```markdown
#### Desktop Mode
- [x] **Performance**: 85 / 100
- [x] **LCP**: 2.1s (Target: <2.5s) ✅
- [x] **INP**: 350ms (Target: <200ms) ❌
- [x] **Issues Found**: 
  1. Long tasks in GSAP animations (150ms)
  2. Large bundle size (2.5MB)
```

---

## 🎯 After Testing: Prioritization

Once you've completed testing, we'll:

1. **Identify Critical Issues** from test results
2. **Prioritize Fixes** based on:
   - Impact on Core Web Vitals
   - Ease of implementation
   - User experience impact
3. **Implement Fixes** from `IMPROVEMENT_RECOMMENDATIONS_2026.md`
4. **Re-test** to verify improvements

---

## 🚨 Common Issues & Quick Fixes

### Build Fails
```bash
# Clean and rebuild
rm -rf build node_modules
npm install
npm run build
```

### Large Bundle Size
- Check `npm run build:analyze`
- Look for duplicate dependencies
- Check for unused imports

### Poor INP Score
- Check Performance tab for long tasks
- Look for heavy animations
- Check event handlers

### Accessibility Issues
- Use Chrome DevTools Accessibility panel
- Check color contrast ratios
- Verify ARIA labels

---

## ✅ Testing Checklist Summary

- [ ] Build completes successfully
- [ ] Bundle sizes recorded
- [ ] Lighthouse Desktop audit complete
- [ ] Lighthouse Mobile audit complete
- [ ] Core Web Vitals recorded
- [ ] INP measured (critical!)
- [ ] Network throttling tested
- [ ] Long tasks identified
- [ ] Accessibility audit complete
- [ ] Cross-browser testing done
- [ ] Functionality verified
- [ ] Console errors checked
- [ ] Network requests analyzed
- [ ] Results documented

---

## 📞 Next Steps

After completing all tests:

1. **Review** `PRE_DEPLOYMENT_TEST_RESULTS.md`
2. **Identify** top 3-5 critical issues
3. **Share** results with me
4. **Implement** fixes from recommendations
5. **Re-test** to verify improvements

---

**Ready to start?** Begin with Step 1: `npm run test:pre-deploy`
