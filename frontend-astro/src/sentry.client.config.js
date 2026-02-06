import * as Sentry from "@sentry/astro";

Sentry.init({
    dsn: import.meta.env.PUBLIC_SENTRY_DSN,
    integrations: [
        Sentry.browserTracingIntegration(),
        Sentry.replayIntegration(),
    ],
    // Performance Monitoring - reduce sampling in production
    tracesSampleRate: import.meta.env.PROD ? 0.1 : 1.0,
    // Session Replay - reduce sampling in production
    replaysSessionSampleRate: import.meta.env.PROD ? 0.05 : 0.1,
    replaysOnErrorSampleRate: 1.0, // Always capture sessions with errors
});
