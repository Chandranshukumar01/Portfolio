import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, ChevronDown, ChevronUp, Zap } from 'lucide-react';

/**
 * RationaleBlock - A collapsible component for "Staff-level" technical justifications.
 * 
 * @param {Object} props
 * @param {string} props.title - The technical decision title
 * @param {string} props.rationale - The "Why" behind the decision
 * @param {string} props.metric - A technical metric related to the decision
 * @param {string} props.businessImpact - The commercial/strategic outcome
 */
const RationaleBlock = ({
    title = "Technical Decision",
    rationale,
    metric,
    businessImpact,
    className = ""
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`relative z-20 ${className}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all group backdrop-blur-sm"
            >
                <div className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500 text-white group-hover:bg-indigo-600 transition-colors">
                    <Info size={12} fill="currentColor" />
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Engineering Rationale
                </span>
                {isOpen ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-3 w-[280px] sm:w-[350px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 z-50 overflow-hidden"
                    >
                        {/* Decorative background flair */}
                        <div className="absolute -top-12 -right-12 w-24 h-24 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

                        <div className="flex items-center justify-between mb-3 border-b border-slate-100 dark:border-slate-800 pb-2">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Zap size={14} className="text-amber-500" />
                                {title}
                            </h4>
                        </div>

                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                            {rationale}
                        </p>

                        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter mb-1">
                                    Technical Metric
                                </p>
                                <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                                    {metric}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter mb-1">
                                    Business Impact
                                </p>
                                <p className="text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                                    {businessImpact}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RationaleBlock;
