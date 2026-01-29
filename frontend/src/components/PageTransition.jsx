import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

// SSR-safe hook for reduced motion preference
const useReducedMotion = () => {
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    useEffect(() => {
        setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, []);
    return prefersReducedMotion;
};

/**
 * PageTransition - Smooth animated page transitions
 * Wraps page content with fade/slide animations
 */
const PageTransition = ({ children }) => {
    const location = useLocation();
    const prefersReducedMotion = useReducedMotion();

    const pageVariants = prefersReducedMotion
        ? {
            initial: { opacity: 1 },
            animate: { opacity: 1 },
            exit: { opacity: 1 },
        }
        : {
            initial: {
                opacity: 0,
                y: 20,
            },
            animate: {
                opacity: 1,
                y: 0,
                transition: {
                    duration: 0.4,
                    ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
                },
            },
            exit: {
                opacity: 0,
                y: -20,
                transition: {
                    duration: 0.3,
                    ease: [0.55, 0.06, 0.68, 0.19], // easeInQuad
                },
            },
        };

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
};

/**
 * SlidePageTransition - Horizontal slide transition
 */
export const SlidePageTransition = ({ children, direction = 'right' }) => {
    const location = useLocation();
    const prefersReducedMotion = useReducedMotion();

    const xOffset = direction === 'right' ? 100 : -100;

    const pageVariants = prefersReducedMotion
        ? {
            initial: { opacity: 1 },
            animate: { opacity: 1 },
            exit: { opacity: 1 },
        }
        : {
            initial: {
                opacity: 0,
                x: xOffset,
            },
            animate: {
                opacity: 1,
                x: 0,
                transition: {
                    duration: 0.4,
                    ease: 'easeOut',
                },
            },
            exit: {
                opacity: 0,
                x: -xOffset,
                transition: {
                    duration: 0.3,
                    ease: 'easeIn',
                },
            },
        };

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
};

/**
 * FadeScaleTransition - Fade with subtle scale
 */
export const FadeScaleTransition = ({ children }) => {
    const location = useLocation();
    const prefersReducedMotion = useReducedMotion();

    const pageVariants = prefersReducedMotion
        ? {
            initial: { opacity: 1 },
            animate: { opacity: 1 },
            exit: { opacity: 1 },
        }
        : {
            initial: {
                opacity: 0,
                scale: 0.98,
            },
            animate: {
                opacity: 1,
                scale: 1,
                transition: {
                    duration: 0.35,
                    ease: 'easeOut',
                },
            },
            exit: {
                opacity: 0,
                scale: 1.02,
                transition: {
                    duration: 0.25,
                    ease: 'easeIn',
                },
            },
        };

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    );
};

export default PageTransition;
