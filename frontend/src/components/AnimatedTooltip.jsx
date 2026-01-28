import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    useFloating,
    autoUpdate,
    offset,
    flip,
    shift,
    useHover,
    useFocus,
    useDismiss,
    useInteractions,
    FloatingPortal,
    arrow,
} from '@floating-ui/react';

// Check for reduced motion preference
const prefersReducedMotion = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * AnimatedTooltip - A premium animated tooltip with Floating UI positioning
 * Inspired by Framer Motion best practices
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Trigger element
 * @param {React.ReactNode} props.content - Tooltip content
 * @param {string} props.placement - Tooltip placement ('top' | 'bottom' | 'left' | 'right')
 * @param {number} props.delay - Show delay in ms (default: 300)
 * @param {string} props.className - Additional CSS classes for tooltip
 */
const AnimatedTooltip = ({
    children,
    content,
    placement = 'top',
    delay = 300,
    className = '',
    showArrow = true,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const arrowRef = useRef(null);
    const reducedMotion = prefersReducedMotion();

    const { refs, floatingStyles, context, middlewareData } = useFloating({
        open: isOpen,
        onOpenChange: setIsOpen,
        placement,
        whileElementsMounted: autoUpdate,
        middleware: [
            offset(10),
            flip({
                fallbackAxisSideDirection: 'start',
            }),
            shift({ padding: 8 }),
            arrow({ element: arrowRef }),
        ],
    });

    const hover = useHover(context, {
        delay: {
            open: delay,
            close: 100,
        },
        restMs: 40,
    });

    const focus = useFocus(context);
    const dismiss = useDismiss(context);

    const { getReferenceProps, getFloatingProps } = useInteractions([
        hover,
        focus,
        dismiss,
    ]);

    // Animation variants
    const tooltipVariants = reducedMotion
        ? {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
        }
        : {
            initial: {
                opacity: 0,
                y: placement === 'bottom' ? -8 : placement === 'top' ? 8 : 0,
                x: placement === 'right' ? -8 : placement === 'left' ? 8 : 0,
                scale: 0.96,
            },
            animate: {
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
                transition: {
                    type: 'spring',
                    stiffness: 400,
                    damping: 25,
                },
            },
            exit: {
                opacity: 0,
                y: placement === 'bottom' ? -4 : placement === 'top' ? 4 : 0,
                x: placement === 'right' ? -4 : placement === 'left' ? 4 : 0,
                scale: 0.98,
                transition: {
                    duration: 0.15,
                    ease: 'easeOut',
                },
            },
        };

    // Arrow positioning
    const arrowX = middlewareData.arrow?.x ?? 0;
    const arrowY = middlewareData.arrow?.y ?? 0;
    const staticSide = {
        top: 'bottom',
        right: 'left',
        bottom: 'top',
        left: 'right',
    }[placement.split('-')[0]];

    return (
        <>
            {/* Trigger Element */}
            <div
                ref={refs.setReference}
                {...getReferenceProps()}
                className="inline-block"
            >
                {children}
            </div>

            {/* Tooltip */}
            <FloatingPortal>
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            ref={refs.setFloating}
                            style={floatingStyles}
                            {...getFloatingProps()}
                            variants={tooltipVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            className={`
                z-50
                px-3 py-2
                text-sm
                bg-slate-900
                text-white
                rounded-lg
                shadow-xl
                max-w-xs
                ${className}
              `}
                        >
                            {content}

                            {/* Arrow */}
                            {showArrow && (
                                <div
                                    ref={arrowRef}
                                    className="absolute w-2 h-2 bg-slate-900 rotate-45"
                                    style={{
                                        left: arrowX != null ? `${arrowX}px` : '',
                                        top: arrowY != null ? `${arrowY}px` : '',
                                        [staticSide]: '-4px',
                                    }}
                                />
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </FloatingPortal>
        </>
    );
};

/**
 * BusinessTooltip - Specialized tooltip for "Why before What" explanations
 * Shows business meaning of technical concepts
 */
export const BusinessTooltip = ({
    children,
    technicalTerm,
    businessMeaning,
    example,
    placement = 'top',
}) => {
    const content = (
        <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-wide">
                <span className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                Why This Matters
            </div>
            <p className="text-white font-medium">{businessMeaning}</p>
            {example && (
                <p className="text-slate-400 text-xs italic">
                    e.g., {example}
                </p>
            )}
        </div>
    );

    return (
        <AnimatedTooltip
            content={content}
            placement={placement}
            className="min-w-[200px]"
        >
            <span className="underline decoration-dotted decoration-teal-500 underline-offset-2 cursor-help">
                {children}
            </span>
        </AnimatedTooltip>
    );
};

/**
 * InfoTooltip - Simple informational tooltip
 */
export const InfoTooltip = ({
    children,
    info,
    placement = 'top',
}) => {
    return (
        <AnimatedTooltip content={info} placement={placement}>
            {children}
        </AnimatedTooltip>
    );
};

export default AnimatedTooltip;
