/**
 * Performance Monitoring Hook  * Tracks Core Web Vitals including INP (2026)
 * Monitors long tasks and reports performance metrics
 * 
 * @see https://web.dev/articles/vitals
 * @see https://web.dev/articles/optimize-inp
 */

import { useEffect } from 'react';

/**
 * Logs Web Vitals metrics to console and analytics
 * @param {Object} metric - Web Vitals metric object
 */
const logMetric = (metric, sampleRate = 1) => {
  const { name, value, rating, delta } = metric;

  // Color-code based on rating
  const colors = {
    good: '#0CCE6B',
    'needs-improvement': '#FFA400',
    poor: '#FF4E42',
  };

  console.log(
    `%c[Web Vitals] ${name}: ${value.toFixed(2)}ms (${rating})`,
    `color: ${colors[rating]}; font-weight: bold;`
  );

  // Send to analytics with sampling (PostHog, GA4, etc.)
  // Only send a percentage of events to prevent spam
  if (typeof posthog !== 'undefined' && Math.random() < sampleRate) {
    posthog.capture('web_vital', {
      metric_name: name,
      value,
      rating,
      delta,
    });
  }

  // Warn on poor performance
  if (rating === 'poor') {
    console.warn(
      `⚠️ Poor ${name} detected! Consider optimizing for better user experience.`
    );
  }
};

/**
 * Monitor long tasks that block the main thread
 * Long tasks are > 50ms and hurt INP
 */
const monitorLongTasks = () => {
  if (!('PerformanceObserver' in window)) return;

  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.duration > 50) {
          console.warn(
            `🐢 Long task detected: ${entry.duration.toFixed(2)}ms`,
            entry
          );

          // Send to analytics with 10% sampling to prevent spam
          if (typeof posthog !== 'undefined' && Math.random() < 0.1) {
            posthog.capture('long_task', {
              duration: entry.duration,
              start_time: entry.startTime,
            });
          }
        }
      }
    });

    observer.observe({ entryTypes: ['longtask'] });

    return () => observer.disconnect();
  } catch (error) {
    console.error('[Performance Monitor] Failed to observe long tasks:', error);
  }
};

/**
 * usePerformanceMonitoring Hook
 * Tracks all Core Web Vitals and monitors long tasks
 * 
 * @param {Object} options - Configuration options
 * @param {boolean} options.reportLongTasks - Enable long task monitoring (default: true)
 * @param {boolean} options.logToConsole - Enable console logging (default: true in dev)
 */
export const usePerformanceMonitoring = (options = {}) => {
  const {
    reportLongTasks = true,
    logToConsole = process.env.NODE_ENV === 'development',
    enableInProduction = false,
  } = options;

  useEffect(() => {
    if (!logToConsole) return;
    if (process.env.NODE_ENV === 'production' && !enableInProduction) return;

    let cancelled = false;

    // Track Core Web Vitals (2026 standards)
    // LCP - Largest Contentful Paint (target: < 2.5s)
    import('web-vitals')
      .then(({ onCLS, onFCP, onLCP, onINP, onTTFB }) => {
        if (cancelled) return;

        onLCP(logMetric);

        // FCP - First Contentful Paint (target: < 1.8s)
        onFCP(logMetric);

        // CLS - Cumulative Layout Shift (target: < 0.1)
        onCLS(logMetric);

        // INP - Interaction to Next Paint (target: < 200ms) - NEW for 2026
        onINP(logMetric);

        // TTFB - Time to First Byte (target: < 800ms)
        onTTFB(logMetric);
      })
      .catch((err) => {
        if (process.env.NODE_ENV === 'development') {
          console.error('[Performance Monitor] Failed to load web-vitals:', err);
        }
      });

    console.log(
      '%c[Performance Monitor] Tracking Core Web Vitals (2026)',
      'color: #0CCE6B; font-weight: bold; font-size: 12px;'
    );
    return () => {
      cancelled = true;
    };
  }, [logToConsole, enableInProduction]);

  useEffect(() => {
    if (!reportLongTasks) return;
    if (process.env.NODE_ENV === 'production' && !enableInProduction) return;

    const cleanup = monitorLongTasks();
    return cleanup;
  }, [reportLongTasks, enableInProduction]);
};

export default usePerformanceMonitoring;
