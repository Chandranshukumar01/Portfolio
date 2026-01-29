import { useEffect, useRef } from 'react';
import { scheduleHeavyTask, cancelScheduledTask, debounce } from '../utils/taskScheduler';

/**
 * useLenis - Smooth scroll hook with GSAP ScrollTrigger integration
 * Creates butter-smooth Apple-like scrolling with momentum
 * 
 * @param {Object} options - Lenis configuration options
 * @returns {Object} - Lenis instance ref
 */
export const useLenis = (options = {}) => {
    const lenisRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const isReactSnap = typeof navigator !== 'undefined' &&
            navigator.userAgent?.includes('ReactSnap');

        if (prefersReducedMotion || isReactSnap) {
            // Don't initialize Lenis if user prefers reduced motion or if pre-rendering
            return;
        }

        let isCancelled = false;
        let tickerTask;
        let lenis;
        let gsap;
        let tickerFn;
        let initScheduled = false;

        const init = async () => {
            if (initScheduled) return;
            initScheduled = true;

            const [lenisModule, gsapModule, scrollTriggerModule] = await Promise.all([
                import('@studio-freight/lenis'),
                import('gsap'),
                import('gsap/ScrollTrigger'),
            ]);

            if (isCancelled) return;

            const Lenis = lenisModule.default;
            gsap = gsapModule.gsap || gsapModule.default;
            const ScrollTrigger = scrollTriggerModule.ScrollTrigger || scrollTriggerModule.default;

            gsap.registerPlugin(ScrollTrigger);

            // Initialize Lenis with default options
            lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
                direction: 'vertical',
                gestureDirection: 'vertical',
                smooth: true,
                smoothTouch: false, // Disable on touch devices for native feel
                touchMultiplier: 2,
                ...options,
            });

            lenisRef.current = lenis;

            // Debounced scroll handler for INP optimization
            // Reduces main thread blocking during scroll (target: 60fps = 16ms)
            const debouncedScrollUpdate = debounce(() => {
                ScrollTrigger.update();
            }, 16);

            // Integrate with GSAP ScrollTrigger (debounced for better INP)
            lenis.on('scroll', debouncedScrollUpdate);

            // Sync GSAP ticker with Lenis (scheduled as heavy task)
            tickerFn = (time) => {
                lenis.raf(time * 1000);
            };

            tickerTask = scheduleHeavyTask(() => {
                gsap.ticker.add(tickerFn);
            }, 'idle');

            // Disable GSAP's default lag smoothing for Lenis compatibility
            gsap.ticker.lagSmoothing(0);
        };

        const start = () => {
            void init();
        };

        const userEvents = ['mousedown', 'keydown', 'touchstart'];
        userEvents.forEach((event) => {
            window.addEventListener(event, start, { once: true, passive: true });
        });

        // Cleanup
        return () => {
            isCancelled = true;
            userEvents.forEach((event) => {
                window.removeEventListener(event, start);
            });

            if (tickerTask) cancelScheduledTask(tickerTask);
            if (lenis) lenis.destroy();
            if (gsap && tickerFn) gsap.ticker.remove(tickerFn);
        };
    }, [options]);

    return lenisRef;
};

/**
 * useLenisScroll - Hook to programmatically scroll
 * @returns {Function} scrollTo function
 */
export const useLenisScroll = () => {
    const scrollTo = (target, options = {}) => {
        const lenis = window.lenis;
        if (lenis) {
            lenis.scrollTo(target, {
                offset: 0,
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                ...options,
            });
        } else {
            // Fallback for non-Lenis browsers
            const element = typeof target === 'string' ? document.querySelector(target) : target;
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return scrollTo;
};

export default useLenis;
