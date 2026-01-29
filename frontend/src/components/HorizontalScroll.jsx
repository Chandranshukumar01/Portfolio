import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';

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
    // SSR-safe: Check for reduced motion after hydration
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, []);

    useEffect(() => {
        if (!scrollRef.current || !containerRef.current) return;

        const updateDimensions = () => {
            setScrollWidth(scrollRef.current.scrollWidth);
            setContainerWidth(containerRef.current.offsetWidth);
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // Scroll progress
    const scrollY = useMotionValue(0);
    const springConfig = { damping: 50, stiffness: 300 };
    const smoothScroll = useSpring(scrollY, springConfig);

    // Transform scroll progress to horizontal movement
    const x = useTransform(
        smoothScroll,
        [0, 1],
        [0, -(scrollWidth - containerWidth)]
    );

    useEffect(() => {
        if (prefersReducedMotion || !containerRef.current) return;

        const handleScroll = () => {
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
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [scrollY, speed, prefersReducedMotion]);

    if (prefersReducedMotion) {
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
        <div
            ref={containerRef}
            className={`horizontal-scroll-container sticky top-0 h-screen overflow-hidden ${className}`}
        >
            <motion.div
                ref={scrollRef}
                className="horizontal-scroll-track flex h-full items-center"
                style={{ x }}
            >
                {children}
            </motion.div>
        </div>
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
    <div className={`horizontal-scroll-progress fixed bottom-8 left-1/2 -translate-x-1/2 z-50 ${className}`}>
        <div className="w-48 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
                className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full"
                style={{ width: `${progress * 100}%` }}
            />
        </div>
    </div>
);

export default HorizontalScroll;
