import React, { createContext, useContext, useRef, useEffect, useState, useCallback } from 'react';
import { scheduleHeavyTask, cancelScheduledTask, debounce } from '../utils/taskScheduler';
import useAnimationPreference from '../hooks/useAnimationPreference';

/**
 * LenisContext - React Context for Lenis smooth scroll
 * Replaces global window.lenis assignment for better encapsulation
 */
const LenisContext = createContext(null);

/**
 * LenisProvider - Provides Lenis instance and scrollTo function to children
 */
export const LenisProvider = ({ children, options = {} }) => {
    const lenisRef = useRef(null);
    const [isReady, setIsReady] = useState(false);

    const { shouldAnimate } = useAnimationPreference();

    // Use ref to track options without triggering re-effects
    const optionsRef = useRef(options);
    useEffect(() => {
        optionsRef.current = options;
    }, [options]);

    // Check for react-snap pre-rendering
    const isReactSnap = typeof navigator !== 'undefined' && navigator.userAgent === 'ReactSnap';

    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (!shouldAnimate || isReactSnap) return;

        let isCancelled = false;
        let tickerTask;
        let lenis;
        let gsap;
        let tickerFn;
        let debouncedScrollUpdate;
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

            lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                direction: 'vertical',
                gestureDirection: 'vertical',
                smooth: true,
                smoothTouch: false,
                touchMultiplier: 2,
                ...optionsRef.current,
            });

            // Check again after instantiation to handle race condition
            if (isCancelled) {
                lenis.destroy();
                return;
            }

            lenisRef.current = lenis;
            setIsReady(true);
            debouncedScrollUpdate = debounce(() => {
                ScrollTrigger.update();
            }, 16);

            lenis.on('scroll', debouncedScrollUpdate);

            tickerFn = (time) => {
                lenis.raf(time * 1000);
            };

            tickerTask = scheduleHeavyTask(() => {
                gsap.ticker.add(tickerFn);
            }, 'idle');

            gsap.ticker.lagSmoothing(0);
        };

        const start = () => {
            void init();
        };

        const userEvents = ['mousedown', 'keydown', 'touchstart'];
        userEvents.forEach((event) => {
            window.addEventListener(event, start, { once: true, passive: true });
        });

        return () => {
            isCancelled = true;
            userEvents.forEach((event) => {
                window.removeEventListener(event, start);
            });

            if (tickerTask) cancelScheduledTask(tickerTask);

            if (lenis) {
                if (debouncedScrollUpdate) lenis.off('scroll', debouncedScrollUpdate);
                lenis.destroy();
            }

            if (gsap && tickerFn) gsap.ticker.remove(tickerFn);
            lenisRef.current = null;
            setIsReady(false);
        };
    }, [shouldAnimate, isReactSnap]);

    const scrollTo = useCallback((target, scrollOptions = {}) => {
        const lenis = lenisRef.current;
        if (lenis) {
            lenis.scrollTo(target, {
                offset: 0,
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                ...scrollOptions,
            });
        } else {
            // Fallback for non-Lenis browsers
            const element = typeof target === 'string' ? document.querySelector(target) : target;
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, []);

    const value = {
        lenis: lenisRef.current,
        isReady,
        scrollTo,
    };

    return (
        <LenisContext.Provider value={value}>
            {children}
        </LenisContext.Provider>
    );
};

/**
 * useLenisContext - Hook to access Lenis context
 */
export const useLenisContext = () => {
    const context = useContext(LenisContext);
    if (!context) {
        // Return fallback if used outside provider
        return {
            lenis: null,
            isReady: false,
            scrollTo: (target) => {
                const element = typeof target === 'string' ? document.querySelector(target) : target;
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            },
        };
    }
    return context;
};

/**
 * useLenisScroll - Hook to get scrollTo function (backwards compatible)
 */
export const useLenisScroll = () => {
    const { scrollTo } = useLenisContext();
    return scrollTo;
};

export default LenisContext;
