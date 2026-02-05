import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import useAnimationPreference from '../hooks/useAnimationPreference';

/**
 * TLDRToggle - Expandable content with "TL;DR" summary visible first
 * Implements progressive disclosure for choosing engagement depth
 * 
 * @param {Object} props
 * @param {string} props.summary - The TL;DR summary (always visible)
 * @param {React.ReactNode} props.children - The full content (expanded)
 * @param {string} props.summaryLabel - Label for summary (default: "TL;DR")
 * @param {string} props.expandLabel - Label for expand button (default: "Read More")
 * @param {string} props.collapseLabel - Label for collapse button (default: "Show Less")
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.defaultExpanded - Start expanded (default: false)
 */
const TLDRToggle = ({
    summary,
    children,
    summaryLabel = "TL;DR",
    expandLabel = "Read More",
    collapseLabel = "Show Less",
    className = '',
    defaultExpanded = false,
}) => {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    // Use centralized animation preference hook
    const { shouldAnimate } = useAnimationPreference();

    const contentVariants = !shouldAnimate
        ? {
            collapsed: { opacity: 0, height: 0 },
            expanded: { opacity: 1, height: 'auto' },
        }
        : {
            collapsed: {
                opacity: 0,
                height: 0,
                transition: { duration: 0.2, ease: 'easeOut' }
            },
            expanded: {
                opacity: 1,
                height: 'auto',
                transition: {
                    height: { duration: 0.3, ease: 'easeOut' },
                    opacity: { duration: 0.2, delay: 0.1 }
                }
            },
        };

    return (
        <div className={`tldr-toggle ${className}`}>
            {/* TL;DR Summary - Always Visible */}
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                        <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                            {summaryLabel}
                        </span>
                        <p className="text-slate-700 dark:text-slate-300 mt-1 font-medium">
                            {summary}
                        </p>
                    </div>
                </div>
            </div>

            {/* Expand/Collapse Button */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-3 flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors group"
                aria-expanded={isExpanded}
            >
                {isExpanded ? (
                    <>
                        <ChevronUp className="w-4 h-4" />
                        {collapseLabel}
                    </>
                ) : (
                    <>
                        <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                        {expandLabel}
                    </>
                )}
            </button>

            {/* Expandable Content */}
            <AnimatePresence initial={false}>
                {isExpanded && (
                    <motion.div
                        initial="collapsed"
                        animate="expanded"
                        exit="collapsed"
                        variants={contentVariants}
                        className="overflow-hidden"
                    >
                        <div className="pt-4 border-t border-slate-200 mt-4">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

/**
 * ExpandableSection - Generic expandable section for any content
 */
export const ExpandableSection = ({
    title,
    children,
    defaultExpanded = false,
    variant = 'default', // 'default' | 'compact' | 'card'
    className = '',
}) => {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    // Use centralized animation preference hook
    const { shouldAnimate } = useAnimationPreference();

    const variantStyles = {
        default: 'bg-white rounded-lg p-4 border border-slate-200 shadow-sm',
        compact: '',
        card: 'bg-white rounded-xl p-6 border border-slate-200 shadow-md',
    };

    return (
        <div className={`${variantStyles[variant]} ${className}`}>
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between text-left"
                aria-expanded={isExpanded}
            >
                <h4 className="font-semibold text-slate-900">{title}</h4>
                <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''
                        }`}
                />
            </button>

            <AnimatePresence initial={false}>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                            opacity: 1,
                            height: 'auto',
                            transition: !shouldAnimate
                                ? { duration: 0 }
                                : { duration: 0.3, ease: 'easeOut' }
                        }}
                        exit={{
                            opacity: 0,
                            height: 0,
                            transition: !shouldAnimate
                                ? { duration: 0 }
                                : { duration: 0.2, ease: 'easeOut' }
                        }}
                        className="overflow-hidden"
                    >
                        <div className="pt-4">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

TLDRToggle.displayName = 'TLDRToggle';
ExpandableSection.displayName = 'ExpandableSection';

export default React.memo(TLDRToggle);
