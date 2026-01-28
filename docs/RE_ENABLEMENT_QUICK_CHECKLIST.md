# ⚡ Quick Re-Enablement Checklist

**One-page reference for re-enabling disabled features**

---

## 🎯 Current Status

✅ **Lighthouse**: 100/100 across all categories  
⚠️ **GSAP Animations**: DISABLED (for LCP optimization)  
✅ **Performance Gating**: ACTIVE  
✅ **Build Optimizations**: ACTIVE  

---

## 🚨 Immediate Actions Needed

### 1. Re-Enable GSAP Hero Animations

**File**: `frontend/src/components/KineticHero.jsx`  
**Line**: 32-33

**Action**:
```javascript
// REMOVE THESE LINES:
// Temporarily force disable animations for LCP debugging
if (true) return;
```

**After**: Keep `if (reducedMotion) return;` (line 34)

**Test**: Run Lighthouse, expect Performance 95-98

---

### 2. (Optional) Re-Enable Image Entrance Animation

**File**: `frontend/src/components/KineticHero.jsx`  
**Lines**: 38-44

**Action**: Uncomment the image animation block

**Test**: Run Lighthouse, verify LCP < 2.5s

---

## ✅ Already Optimized (No Action Needed)

- ✅ Aurora Background (lazy loaded)
- ✅ Skills Galaxy (performance gated)
- ✅ Performance Gate Hook (active)
- ✅ Build Optimizations (TerserPlugin, CompressionPlugin)
- ✅ Code Splitting (route-level)
- ✅ Lazy Loading (components)

---

## 📊 Verification Commands

```bash
# 1. Build production
cd frontend
npm run build

# 2. Serve production build
npm run serve

# 3. Run Lighthouse in Chrome DevTools
# Open http://localhost:3000
# F12 → Lighthouse → Run Audit

# 4. Check Web Vitals
# LCP: < 2.5s ✅
# INP: < 200ms ✅
# CLS: < 0.1 ✅
```

---

## 🎯 Success Criteria

- Performance Score: ≥ 95
- All other scores: 100
- LCP: < 2.5s
- INP: < 200ms
- Features: All working with gating

---

## 📚 Full Documentation

See [`FEATURE_RE_ENABLEMENT_GUIDE.md`](./FEATURE_RE_ENABLEMENT_GUIDE.md) for complete details.

---

**Last Updated**: January 26, 2026
