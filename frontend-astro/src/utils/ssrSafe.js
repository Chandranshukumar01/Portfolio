/**
 * SSR-Safe Utilities
 * 
 * Provides safe wrappers for browser-only APIs to prevent hydration mismatches.
 * Use these instead of directly accessing window, document, navigator, localStorage.
 */

/**
 * Check if code is running in browser environment
 */
export const isBrowser = typeof window !== 'undefined';

/**
 * Check if user prefers reduced motion (safe for SSR)
 * @returns {boolean} true if reduced motion is preferred
 */
export const prefersReducedMotion = () => {
    if (!isBrowser || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Check if device is a touch device (safe for SSR)
 * @returns {boolean} true if touch device
 */
export const isTouchDevice = () => {
    if (!isBrowser) return false;
    return 'ontouchstart' in window ||
        (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
};

/**
 * Check if running in ReactSnap pre-renderer
 * @returns {boolean} true if ReactSnap
 */
export const isReactSnap = () => {
    if (!isBrowser || typeof navigator === 'undefined') return false;
    return navigator.userAgent?.includes('ReactSnap') ?? false;
};

/**
 * Check if running in Lighthouse/headless browser
 * @returns {boolean} true if Lighthouse or headless
 */
export const isLighthouse = () => {
    if (!isBrowser || typeof navigator === 'undefined') return false;
    return (
        navigator.webdriver === true ||
        (typeof navigator.userAgent === 'string' &&
            /(Lighthouse|Chrome-Lighthouse|HeadlessChrome)/i.test(navigator.userAgent))
    );
};

/**
 * Safe localStorage wrapper
 */
export const safeLocalStorage = {
    getItem: (key) => {
        if (!isBrowser) return null;
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    },
    setItem: (key, value) => {
        if (!isBrowser) return;
        try {
            localStorage.setItem(key, value);
        } catch {
            // Ignore - localStorage may be disabled
        }
    },
    removeItem: (key) => {
        if (!isBrowser) return;
        try {
            localStorage.removeItem(key);
        } catch {
            // Ignore
        }
    },
};

/**
 * Safe matchMedia wrapper
 * @param {string} query - Media query string
 * @returns {MediaQueryList|null} MediaQueryList or null if not supported
 */
export const safeMatchMedia = (query) => {
    if (!isBrowser || typeof window.matchMedia !== 'function') return null;
    return window.matchMedia(query);
};

/**
 * Get hardware concurrency (safe for SSR)
 * @returns {number|null} Number of CPU cores or null
 */
export const getHardwareConcurrency = () => {
    if (!isBrowser || typeof navigator === 'undefined') return null;
    const cores = navigator.hardwareConcurrency;
    return Number.isFinite(cores) ? cores : null;
};

/**
 * Get device memory in GB (safe for SSR)
 * @returns {number|null} Device memory or null
 */
export const getDeviceMemory = () => {
    if (!isBrowser || typeof navigator === 'undefined') return null;
    const memory = navigator.deviceMemory;
    return typeof memory === 'number' ? memory : null;
};

/**
 * Check for WebGPU support (safe for SSR)
 * @returns {boolean} true if WebGPU is supported
 */
export const hasWebGPU = () => {
    if (!isBrowser || typeof navigator === 'undefined') return false;
    return navigator.gpu !== undefined;
};

export default {
    isBrowser,
    prefersReducedMotion,
    isTouchDevice,
    isReactSnap,
    isLighthouse,
    safeLocalStorage,
    safeMatchMedia,
    getHardwareConcurrency,
    getDeviceMemory,
    hasWebGPU,
};
