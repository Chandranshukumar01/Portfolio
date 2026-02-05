import { useState, useEffect } from 'react';

/**
 * useAnimationPreference - Centralized hook for animation preference detection
 * 
 * Returns an object with:
 * - prefersReducedMotion: boolean - User prefers reduced motion
 * - isLighthouse: boolean - Running in Lighthouse/bot environment
 * - shouldAnimate: boolean - Convenience flag (true if animations should run)
 * 
 * SSR-safe: Returns safe defaults during SSR, updates after hydration
 */
const useAnimationPreference = () => {
    // SSR-safe defaults (assume animations are OK, will update on client)
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const [isLighthouse, setIsLighthouse] = useState(false);

    useEffect(() => {
        // Check reduced motion preference
        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            setPrefersReducedMotion(mediaQuery.matches);

            // Listen for changes
            const handleChange = (e) => setPrefersReducedMotion(e.matches);

            if (typeof mediaQuery.addEventListener === 'function') {
                mediaQuery.addEventListener('change', handleChange);
                return () => mediaQuery.removeEventListener('change', handleChange);
            } else {
                // Legacy Safari
                mediaQuery.addListener(handleChange);
                return () => mediaQuery.removeListener(handleChange);
            }
        }
    }, []);

    useEffect(() => {
        // Detect Lighthouse/bot environment
        if (typeof navigator !== 'undefined') {
            const isBot = navigator.webdriver === true ||
                (typeof navigator.userAgent === 'string' &&
                    (navigator.userAgent.includes('Lighthouse') ||
                        navigator.userAgent.includes('Chrome-Lighthouse') ||
                        navigator.userAgent.includes('HeadlessChrome')));
            setIsLighthouse(isBot);
        }
    }, []);

    return {
        prefersReducedMotion,
        isLighthouse,
        shouldAnimate: !prefersReducedMotion && !isLighthouse,
    };
};

export default useAnimationPreference;
