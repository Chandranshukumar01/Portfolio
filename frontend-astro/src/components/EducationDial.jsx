import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, ArrowRight, Zap } from 'lucide-react';

// GSAP is client-only - lazy register plugins to avoid SSR issues
let gsapCore = null;
let Draggable = null;


/**
 * EducationDial - The flagship interactive component of Phase 4.
 * A spatial dial UI for exploring academic milestones with GSAP Inertia and Haptics.
 */
const EducationDial = ({ education = [] }) => {
    const dialRef = useRef(null);
    const containerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [rotation, setRotation] = useState(0);

    // Snapshot count for snapping logic
    const itemCount = education.length;
    const angleStep = 360 / Math.max(itemCount, 4); // Distribute or use fixed steps

    useEffect(() => {
        if (!dialRef.current || typeof window === 'undefined') return;

        let draggableInstance = null;

        // Dynamic import GSAP on client only to avoid SSR bundling issues
        const initDraggable = async () => {
            try {
                const gsapModule = await import('gsap');
                gsapCore = gsapModule.gsap;

                // Use dynamic import for Draggable - note the capitalized path
                const draggableModule = await import('gsap/Draggable');
                Draggable = draggableModule.Draggable;

                // Register the plugin
                gsapCore.registerPlugin(Draggable);

                // Create draggable instance
                const instances = Draggable.create(dialRef.current, {
                    type: "rotation",
                    inertia: true,
                    snap: (value) => {
                        const snapped = Math.round(value / angleStep) * angleStep;
                        return snapped;
                    },
                    onDrag: function () {
                        updateActiveIndex(this.rotation);
                    },
                    onThrowUpdate: function () {
                        updateActiveIndex(this.rotation);
                    },
                    onThrowComplete: function () {
                        // Trigger haptics on snap completion
                        triggerHaptic();
                    }
                });
                draggableInstance = instances[0];
            } catch (err) {
                console.warn('GSAP Draggable failed to load:', err);
            }
        };

        initDraggable();

        return () => {
            if (draggableInstance) draggableInstance.kill();
        };
    }, [angleStep]);


    const updateActiveIndex = (rot) => {
        // Normalize rotation to positive 0-360
        const normalized = ((-rot % 360) + 360) % 360;
        const index = Math.round(normalized / angleStep) % itemCount;
        if (index !== activeIndex) {
            setActiveIndex(index);
            triggerHaptic(10); // Subtle 'tick' during rotation
        }
        setRotation(rot);
    };

    const triggerHaptic = (duration = 5) => {
        if (typeof window !== 'undefined' && 'vibrate' in navigator) {
            try {
                navigator.vibrate(duration);
            } catch (e) {
                // Silently ignore if blocked by browser
            }
        }
    };

    const activeEdu = education[activeIndex] || education[0];

    return (
        <div ref={containerRef} className="relative w-full aspect-square md:aspect-video flex flex-col items-center justify-center overflow-hidden">
            {/* Dial Background Decoration */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-20 dark:opacity-10 pointer-events-none">
                <div className="w-[150%] aspect-square border-2 border-dashed border-indigo-500 rounded-full animate-spin-slow" />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-5xl px-4">
                {/* Interactive Dial Side */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0">
                    {/* SVG Dial */}
                    <div ref={dialRef} className="w-full h-full cursor-grab active:cursor-grabbing relative z-10">
                        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                            {/* Outer Ring */}
                            <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-200 dark:text-slate-700" />
                            <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="4" className="text-slate-100 dark:text-slate-800" />

                            {/* Milestone Markers */}
                            {Array.from({ length: 12 }).map((_, i) => {
                                const angle = (i * 30) * (Math.PI / 180);
                                const x1 = 50 + 42 * Math.cos(angle);
                                const y1 = 50 + 42 * Math.sin(angle);
                                const x2 = 50 + 46 * Math.cos(angle);
                                const y2 = 50 + 46 * Math.sin(angle);
                                return (
                                    <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" className="text-slate-300 dark:text-slate-600" />
                                );
                            })}

                            {/* Active Milestone Indicator */}
                            {education.map((_, i) => {
                                const angle = (i * angleStep) * (Math.PI / 180);
                                const isActive = i === activeIndex;
                                return (
                                    <g key={i}>
                                        <circle
                                            cx={50 + 42 * Math.cos(angle)}
                                            cy={50 + 42 * Math.sin(angle)}
                                            r={isActive ? 4 : 2}
                                            className={`${isActive ? 'fill-indigo-500 shadow-indigo-500/50' : 'fill-slate-400 dark:fill-slate-600'} transition-all duration-300`}
                                        />
                                    </g>
                                );
                            })}

                            {/* Center Logo/Icon */}
                            <g className="pointer-events-none">
                                <circle cx="50" cy="50" r="10" className="fill-white dark:fill-slate-900 shadow-xl" />
                                <GraduationCap x="42.5" y="42.5" width="15" height="15" className="text-indigo-500" />
                            </g>
                        </svg>

                        {/* Graduation Year Labels on the Dial */}
                        {education.map((edu, i) => {
                            const angle = (i * angleStep);
                            return (
                                <div
                                    key={i}
                                    style={{
                                        position: 'absolute',
                                        left: '50%',
                                        top: '50%',
                                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-110px) rotate(-${angle}deg)`,
                                        opacity: i === activeIndex ? 1 : 0.3,
                                        scale: i === activeIndex ? 1.1 : 0.8
                                    }}
                                    className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 px-2 py-0.5 rounded shadow-sm border border-slate-100 dark:border-slate-800 transition-all duration-300"
                                >
                                    {edu.year}
                                </div>
                            );
                        })}
                    </div>

                    {/* Static Pointer */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 z-20">
                        <div className="w-0.5 h-8 bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                        <div className="w-2 h-2 rounded-full bg-indigo-500 -translate-x-[3.5px]" />
                    </div>
                </div>

                {/* Content Panel Side */}
                <div className="flex-1 min-w-[300px] h-[350px] flex flex-col">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-slate-50 dark:bg-slate-900/50 p-8 rounded-3xl h-full flex flex-col border border-slate-100 dark:border-slate-800"
                        >
                            <div className="mb-4">
                                <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-900/50">
                                    {activeEdu.year}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                                {activeEdu.degree}
                            </h3>
                            <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-6">
                                {activeEdu.school}
                            </p>

                            <div className="space-y-4 mb-8">
                                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                    <Zap size={14} className="text-amber-500" />
                                    Phase Insight
                                </h4>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm italic">
                                    {activeIndex === 0
                                        ? "Technologist Phase: Shifted from implementation-first to systems-level abstraction. Mastered the architectural trade-offs of performance vs memory."
                                        : "Strategist Phase: Added strategic lens—analyzing risk-adjusted returns of technical debt and aligning system architecture with stakeholder outcomes."}
                                </p>
                            </div>

                            <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
                                <div className="flex flex-wrap gap-2">
                                    {activeEdu.highlights.slice(0, 3).map((h, i) => (
                                        <div key={i} className="text-[11px] font-medium text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-2 py-1 rounded-lg">
                                            {h}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Hint */}
                    <div className="mt-6 flex items-center justify-center gap-2 text-slate-400 dark:text-slate-500 text-xs font-medium animate-pulse">
                        <ArrowRight size={14} className="rotate-180" />
                        Rotate the dial to evolve
                        <ArrowRight size={14} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EducationDial;
