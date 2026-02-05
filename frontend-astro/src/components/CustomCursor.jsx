import React, { useEffect, useRef, useCallback, memo, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useAnimationPreference from '../hooks/useAnimationPreference';
import useIsTouchDevice from '../hooks/useIsTouchDevice';
import useIsReactSnap from '../hooks/useIsReactSnap';

/**
 * CustomCursor - Premium custom cursor with smooth following and hover effects
 * Hides on touch devices and respects reduced motion preferences
 * Performance optimized with useCallback and memo
 */
const CustomCursor = memo(() => {
    const cursorRef = useRef(null);
    const cursorDotRef = useRef(null);

    // Mouse position with spring physics
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const dotX = useMotionValue(-100);
    const dotY = useMotionValue(-100);

    // Spring configuration for smooth movement
    const springConfig = { damping: 25, stiffness: 300 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // SSR-safe: Check capabilities
    const { shouldAnimate } = useAnimationPreference();
    const isTouchDevice = useIsTouchDevice();
    const isReactSnap = useIsReactSnap();

    // Event listeners are attached in useEffect below

    // Memoized event handlers for better performance
    const moveCursor = useCallback((e) => {
        cursorX.set(e.clientX - 16);
        cursorY.set(e.clientY - 16);
        dotX.set(e.clientX - 4);
        dotY.set(e.clientY - 4);
    }, [cursorX, cursorY, dotX, dotY]);

    const isHoveringRef = useRef(false);

    const handleMouseEnter = useCallback(() => {
        if (cursorRef.current && !isHoveringRef.current) {
            isHoveringRef.current = true;
            cursorRef.current.style.transform = 'scale(1.5)';
            cursorRef.current.style.borderColor = 'rgba(20, 184, 166, 0.8)';
        }
    }, []);

    const handleMouseLeave = useCallback(() => {
        if (cursorRef.current && isHoveringRef.current) {
            isHoveringRef.current = false;
            cursorRef.current.style.transform = 'scale(1)';
            cursorRef.current.style.borderColor = 'rgba(20, 184, 166, 0.5)';
        }
    }, []);

    useEffect(() => {
        // Don't show custom cursor on touch devices or if reduced motion preferred
        if (isTouchDevice || !shouldAnimate) return;

        // Add move listener
        window.addEventListener('mousemove', moveCursor, { passive: true });

        // Event delegation for hover effects
        // Instead of attaching listeners to every element, listen on body and check target
        const handleMouseOver = (e) => {
            const target = e.target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]');
            if (target) {
                handleMouseEnter();
            } else {
                handleMouseLeave();
            }
        };

        const handleMouseOut = (e) => {
            // Check if we moved to a non-interactive element or left the window
            if (!e.relatedTarget || !e.relatedTarget.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')) {
                handleMouseLeave();
            }
        };

        document.body.addEventListener('mouseover', handleMouseOver, { passive: true });
        document.body.addEventListener('mouseout', handleMouseOut, { passive: true });


        // Hide default cursor
        document.body.style.cursor = 'none';

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            document.body.removeEventListener('mouseover', handleMouseOver);
            document.body.removeEventListener('mouseout', handleMouseOut);
            // Cleanup cursor style
            document.body.style.cursor = 'auto';
        };
    }, [isTouchDevice, shouldAnimate, moveCursor, handleMouseEnter, handleMouseLeave]);

    // Don't render on touch devices or if reduced motion preferred
    if (isTouchDevice || !shouldAnimate || isReactSnap) return null;

    return (
        <>
            {/* Outer ring - follows with spring physics */}
            <motion.div
                ref={cursorRef}
                className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-teal-500/50 pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    transition: 'transform 0.15s ease, border-color 0.15s ease',
                }}
            />

            {/* Inner dot - follows precisely */}
            <motion.div
                ref={cursorDotRef}
                className="fixed top-0 left-0 w-2 h-2 rounded-full bg-teal-400 pointer-events-none z-[9999]"
                style={{
                    x: dotX,
                    y: dotY,
                }}
            />
        </>
    );
});

CustomCursor.displayName = 'CustomCursor';

export default CustomCursor;

