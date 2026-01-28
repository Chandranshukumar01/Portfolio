# Security Headers Configuration Guide

This document outlines the recommended security headers for production deployment. These headers **must be configured at the server level** (Nginx, Apache, Vercel, Netlify, Cloudflare, etc.) as they provide stronger protection than HTML meta tags.

---

## Required Security Headers

### 1. Content-Security-Policy (CSP)

**Purpose**: Prevents XSS attacks by restricting which resources can be loaded.

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://us.i.posthog.com https://us-assets.i.posthog.com https://cdn.tailwindcss.com https://*.lottiefiles.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://images.unsplash.com https://avatars.githubusercontent.com https://*.lottiefiles.com; connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com https://*.lottiefiles.com; frame-src 'self' https://slides.com; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;
```

> **Note**: `'unsafe-inline'` and `'unsafe-eval'` are required for React and inline scripts.

---

### 2. Strict-Transport-Security (HSTS)

**Purpose**: Forces HTTPS connections, preventing SSL stripping attacks.

```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

> **Warning**: Only enable after confirming HTTPS works correctly.

---

### 3. Cross-Origin-Opener-Policy (COOP)

**Purpose**: Prevents cross-origin attacks via window references.

```
Cross-Origin-Opener-Policy: same-origin-allow-popups
```

---

### 4. X-Frame-Options

**Purpose**: Prevents clickjacking by controlling iframe embedding.

```
X-Frame-Options: DENY
```

---

### 5. X-Content-Type-Options

**Purpose**: Prevents MIME-type sniffing attacks.

```
X-Content-Type-Options: nosniff
```

---

### 6. Referrer-Policy

**Purpose**: Controls information sent in the Referer header.

```
Referrer-Policy: strict-origin-when-cross-origin
```

---

### 7. Permissions-Policy

**Purpose**: Controls browser feature permissions.

```
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

---

## Server Configuration Examples

### Vercel (vercel.json)

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://us.i.posthog.com https://us-assets.i.posthog.com https://cdn.tailwindcss.com https://*.lottiefiles.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://images.unsplash.com https://avatars.githubusercontent.com; connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com; frame-src 'self' https://slides.com; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self';"
        },
        { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains; preload" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin-allow-popups" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), payment=()" }
      ]
    }
  ]
}
```

### Netlify (_headers file in public folder)

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://us.i.posthog.com https://us-assets.i.posthog.com https://assets.emergent.sh https://*.lottiefiles.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://images.unsplash.com https://avatars.githubusercontent.com; connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com https://assets.emergent.sh; frame-src 'self' https://slides.com; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self';
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Cross-Origin-Opener-Policy: same-origin-allow-popups
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

### Nginx

```nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://us.i.posthog.com https://us-assets.i.posthog.com https://cdn.tailwindcss.com https://*.lottiefiles.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://images.unsplash.com https://avatars.githubusercontent.com; connect-src 'self' https://us.i.posthog.com https://us-assets.i.posthog.com; frame-src 'self' https://slides.com; media-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self';" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Cross-Origin-Opener-Policy "same-origin-allow-popups" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()" always;
```

---

## Verification

1. **Security Headers Scanner**: https://securityheaders.com (Target: A+ grade)
2. **Observatory by Mozilla**: https://observatory.mozilla.org
3. **Lighthouse Best Practices**: Run Chrome DevTools Lighthouse audit

---

## Checklist

- [ ] CSP header configured on server
- [ ] HSTS enabled (after HTTPS verified)
- [ ] COOP set to `same-origin-allow-popups`
- [ ] X-Frame-Options set to `DENY`
- [ ] X-Content-Type-Options set to `nosniff`
- [ ] Referrer-Policy configured
- [ ] Permissions-Policy set
- [ ] Security Headers scan shows A+ grade
