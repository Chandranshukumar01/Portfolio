import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import useAnimationPreference from '../hooks/useAnimationPreference';

/**
 * HorizontalScroll - Premium horizontal scroll section
 * Creates a scroll-jacking effect for horizontal content
 */
const HorizontalScroll = ({
    children,
    className = '',
    speed = 1, // Multiplier for scroll speed
}) => {
    const containerRef = useRef(null);
    const scrollRef = useRef(null);
    const [scrollWidth, setScrollWidth] = useState(0);
    const [containerWidth, setContainerWidth] = useState(0);
    // Use centralized animation preference hook
    const { shouldAnimate } = useAnimationPreference();

    useEffect(() => {
        if (!scrollRef.current || !containerRef.current) return;

        const updateDimensions = () => {
            setScrollWidth(scrollRef.current.scrollWidth);
            setContainerWidth(containerRef.current.offsetWidth);
        };

        updateDimensions();

        // Use ResizeObserver for more robust dimension tracking
        // (handles layout shifts, font loads, etc. that window resize misses)
        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver(updateDimensions);
            observer.observe(containerRef.current);
            // Also observe scroll content for width changes
            observer.observe(scrollRef.current);
            return () => observer.disconnect();
        }

        // Fallback for older browsers
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // Scroll progress
    const scrollY = useMotionValue(0);
    const springConfig = { damping: 50, stiffness: 300 };
    const smoothScroll = useSpring(scrollY, springConfig);

    // Transform scroll progress to horizontal movement
    const travel = Math.max(0, scrollWidth - containerWidth);
    const x = useTransform(
        smoothScroll,
        [0, 1],
        [0, -travel]
    );

    useEffect(() => {
        if (!shouldAnimate || !containerRef.current) return;

        let rafId;
        const handleScroll = () => {
            if (rafId) return;

            rafId = requestAnimationFrame(() => {
                const container = containerRef.current;
                if (!container) return;

                const rect = container.getBoundingClientRect();
                const viewportHeight = window.innerHeight;

                // Calculate scroll progress (0 to 1)
                const start = rect.top - viewportHeight;
                const end = rect.bottom;
                const total = end - start;
                const current = -start;
                const progress = Math.max(0, Math.min(1, current / total));

                scrollY.set(progress * speed);
                rafId = null;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [scrollY, speed, shouldAnimate]);

    if (!shouldAnimate) {
        // Fallback: regular horizontal scroll
        return (
            <div
                ref={containerRef}
                className={`horizontal-scroll-fallback overflow-x-auto ${className}`}
            >
                <div ref={scrollRef} className="flex">
                    {children}
                </div>
            </div>
        );
    }

    return (
        <>
            <a href="#after-horizontal-scroll" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-teal-700">
                Skip horizontal section
            </a>
            <div
                ref={containerRef}
                className={`horizontal-scroll-container sticky top-0 h-screen overflow-hidden ${className}`}
                role="region"
                aria-label="Horizontal Scroll Section"
            >
                <motion.div
                    ref={scrollRef}
                    className="horizontal-scroll-track flex h-full items-center"
                    style={{ x }}
                >
                    {children}
                </motion.div>
            </div>
            <div
                id="after-horizontal-scroll"
                tabIndex={-1}
                className="outline-none"
            />
        </>
    );
};

/**
 * HorizontalScrollItem - Single item in horizontal scroll
 */
export const HorizontalScrollItem = ({
    children,
    className = '',
    width = 'w-screen md:w-[80vw]'
}) => (
    <div className={`horizontal-scroll-item shrink-0 ${width} h-full p-8 ${className}`}>
        {children}
    </div>
);

/**
 * HorizontalScrollProgress - Progress indicator
 */
export const HorizontalScrollProgress = ({ progress, className = '' }) => (
    <div className={`horizontal-scroll-progress fixed bottom-8 left-1/2 -translate-x-1/2 z-50 ${className}`} aria-live="polite" aria-atomic="true">
        <div className="w-48 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
                className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full"
                style={{ width: `${progress * 100}%` }}
            />
        </div>
    </div>
);

HorizontalScroll.displayName = 'HorizontalScroll';
HorizontalScrollItem.displayName = 'HorizontalScrollItem';
HorizontalScrollProgress.displayName = 'HorizontalScrollProgress';

export default React.memo(HorizontalScroll);
