# Deployment Guide: Cloudflare Pages

This project is optimized for **Cloudflare Pages** with server-side hybrid features. Follow these steps to deploy your site.

## 1. Prerequisites

- A [Cloudflare Account](https://dash.cloudflare.com/sign-up)
- This project pushed to a GitHub repository

## 2. Connect to Cloudflare Pages

1.  Log in to the **Cloudflare Dashboard**.
2.  Go to **Compute (Workers & Pages)** > **Create Application** > **Pages**.
3.  Select **Connect to Git** and choose your repository.

## 3. Configure Build Settings

Use the following settings for the Astro build:

| Setting | Value |
| :--- | :--- |
| **Framework Preset** | `Astro` |
| **Build Command** | `npm run build` |
| **Build Output Directory** | `dist` |
| **Node.js Version** | `18` or higher (compatible with `20`) |

## 4. Environment Variables (Critical)

You MUST set these variables in **Settings > Environment variables** for the contact form and analytics to work.

| Variable Name | Where to FIND it | Where to SAVE it (Cloudflare) |
| :--- | :--- | :--- |
| `PUBLIC_EMAILJS_SERVICE_ID` | EmailJS > **Email Services** | Settings > Environment variables |
| `PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS > **Email Templates** > Settings | Settings > Environment variables |
| `PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS > **Account** > API Keys | Settings > Environment variables |
| `TURNSTILE_SECRET_KEY` | Cloudflare > **Turnstile** > [Site Name] > **Secret Key** | Settings > Environment variables |

> **Note**: The frontend `ContactForm.jsx` uses a dummy site key (`0x4AAAAAAAxgr0lX9q00405k`) for development. 
> Update `src/components/ContactForm.jsx` with your **Production Site Key** before deploying if you want to use a real CAPTCHA.

## 5. R2 Storage (Optional)

If your 3D models (`src/components/models/*.glb`) exceed 25MB, move them to a Cloudflare R2 bucket:

1.  Upload models to R2.
2.  Update `SkillsGalaxyScene.jsx` to fetch from the R2 public URL.

## 6. Verification

After deployment, check:
- [ ] **Home Page**: Loads fast with no FOUC.
- [ ] **Skills Galaxy**: 3D scene renders correctly (WebGL).
- [ ] **Contact Form**: Submits successfully (check Console for API 200 OK).
- [ ] **Navigation**: No full page reloads (View Transitions active).
