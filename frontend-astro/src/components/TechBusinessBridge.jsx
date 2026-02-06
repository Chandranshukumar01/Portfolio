import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, TrendingUp, Target, ShieldCheck, Zap, Cpu, BarChart3, Clock } from 'lucide-react';

const Icons = {
    Activity,
    ShieldCheck,
    Target,
    Zap,
    Cpu,
    BarChart3,
    Clock,
    TrendingUp
};

/**
 * TechBusinessBridge - A visual mapping component.
 * Maps a Technical Metric to its corresponding Business Outcome.
 */
const TechBusinessBridge = ({ mappings = [] }) => {
    // Default mappings if none provided
    const defaultMappings = [
        {
            tech: "LCP < 1.0s",
            business: "Lower User Bounce Rate",
            icon: Activity,
            color: "text-teal-500",
            bg: "bg-teal-500/10"
        },
        {
            tech: "Zero Hydration",
            business: "Reduced Server/Edge Cost",
            icon: ShieldCheck,
            color: "text-indigo-500",
            bg: "bg-indigo-500/10"
        },
        {
            tech: "XAI Explainability",
            business: "Stakeholder Trust & Buy-in",
            icon: Target,
            color: "text-amber-500",
            bg: "bg-amber-500/10"
        }
    ];

    const displayMappings = mappings.length > 0 ? mappings : defaultMappings;

    return (
        <div className="grid gap-4 w-full">
            <div className="flex items-center justify-between px-4 mb-2">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Engineering Metric</span>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">Strategic Impact</span>
            </div>

            {displayMappings.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow group"
                >
                    {/* Tech Side */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <div className={`p-1.5 rounded-lg ${item.bg}`}>
                                {(() => {
                                    const IconComponent = Icons[item.iconName] || Activity;
                                    return <IconComponent size={14} className={item.color} />;
                                })()}
                            </div>
                            <span className="text-xs font-bold text-slate-900 dark:text-white truncate uppercase tracking-tighter">
                                {item.tech}
                            </span>
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex-shrink-0 text-slate-300 dark:text-slate-700 group-hover:text-teal-500 transition-colors">
                        <ArrowRight size={18} />
                    </div>

                    {/* Business Side */}
                    <div className="flex-1 min-w-0 text-right">
                        <div className="flex items-center justify-end gap-2 mb-1">
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate uppercase tracking-tighter">
                                {item.business}
                            </span>
                            <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                <TrendingUp size={14} className="text-slate-400" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default TechBusinessBridge;
