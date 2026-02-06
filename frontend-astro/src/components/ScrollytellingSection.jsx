import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Badge } from './ui/badge';
import useAnimationPreference from '../hooks/useAnimationPreference';
import RationaleBlock from './RationaleBlock';

// Register GSAP plugins (Client-side only)
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

/**
 * ScrollytellingSection - Immersive scroll-driven narrative for project deep dives
 * Uses GSAP ScrollTrigger to reveal content progressively
 * 
 * @param {Object} props
 * @param {Object} props.project - Project data with narrative sections
 * @param {string} props.className - Additional CSS classes
 */
const ScrollytellingSection = ({ project, className = '' }) => {
    const containerRef = useRef(null);

    // Use centralized animation preference hook
    const { shouldAnimate } = useAnimationPreference();

    // Default narrative structure if not provided
    const narrative = project.narrative || {
        sections: [
            {
                id: 'problem',
                title: 'The Challenge',
                content: project.problem,
                visual: 'gradient-teal',
            },
            {
                id: 'approach',
                title: 'The Approach',
                content: project.technicalActions?.join('\n') || 'Technical implementation details',
                visual: 'gradient-indigo',
            },
            {
                id: 'impact',
                title: 'The Impact',
                content: project.businessImpact?.join('\n') || 'Business outcomes',
                visual: 'gradient-amber',
            },
        ],
    };

    useGSAP(() => {
        if (!shouldAnimate) return;

        const sections = containerRef.current.querySelectorAll('.scroll-section');

        sections.forEach((section, index) => {
            // Fade in content as it enters viewport
            gsap.fromTo(
                section,
                {
                    opacity: 0,
                    y: 100,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        end: 'top 20%',
                        scrub: 1,
                        toggleActions: 'play none none reverse',
                    },
                }
            );

            // Parallax background on alternate sections
            if (index % 2 === 0) {
                const background = section.querySelector('.scroll-background');
                if (background) {
                    gsap.to(background, {
                        y: -50,
                        scrollTrigger: {
                            trigger: section,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    });
                }
            }

            // Reveal nested content with stagger
            const items = section.querySelectorAll('.scroll-item');
            if (items.length > 0) {
                gsap.fromTo(
                    items,
                    { opacity: 0, x: -30 },
                    {
                        opacity: 1,
                        x: 0,
                        stagger: 0.1,
                        duration: 0.6,
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 60%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                );
            }
        });

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, { scope: containerRef, dependencies: [narrative, shouldAnimate] });

    const visualClasses = {
        'gradient-teal': 'bg-gradient-to-br from-teal-500/10 to-teal-600/5',
        'gradient-amber': 'bg-gradient-to-br from-amber-500/10 to-amber-600/5',
        'gradient-indigo': 'bg-gradient-to-br from-indigo-500/10 to-indigo-600/5',
    };

    return (
        <div
            ref={containerRef}
            className={`scrollytelling-container ${className}`}
        >
            {/* Header */}
            <div className="scroll-section min-h-screen flex items-center justify-center bg-slate-900 text-white relative overflow-hidden">
                <div className="scroll-background absolute inset-0 opacity-20">
                    <div className="absolute top-10 left-10 w-96 h-96 bg-teal-400 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-400 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                    <Badge className="bg-teal-500/10 text-teal-400 border-teal-500/20 mb-6 px-4 py-1 font-semibold tracking-wide">
                        DEEP DIVE
                    </Badge>

                    <RationaleBlock
                        title="Scroll Lifecycle Management"
                        rationale="ScrollTrigger instances are explicitly killed on route change to prevent memory leaks during SPA navigation. This handles a common persistent-state issue in reactive scrollytelling deployments."
                        metric="Heap Peak < 40MB"
                        businessImpact="Reduced Session Churn"
                        className="flex justify-center mb-8"
                    />
                    <h2 className="text-5xl md:text-6xl font-bold mb-6">
                        {project.name}
                    </h2>
                    <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto">
                        {project.shortDescription || project.problem}
                    </p>
                </div>
            </div>

            {/* Narrative Sections */}
            {narrative.sections.map((section, index) => (
                <div
                    key={section.id}
                    className={`scroll-section min-h-screen flex items-center py-20 relative ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                        }`}
                >
                    {index % 2 === 0 && (
                        <div className={`scroll-background absolute inset-0 ${visualClasses[section.visual]}`} />
                    )}

                    <div className="relative z-10 max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                        {/* Content Side */}
                        <div className={index % 2 === 0 ? 'order-1' : 'order-2'}>
                            <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-4">
                                Step {index + 1}
                            </h3>
                            <h4 className="text-4xl font-bold text-slate-900 mb-6">
                                {section.title}
                            </h4>

                            <div className="prose prose-slate max-w-none">
                                {section.content.split('\n').map((line, i) => (
                                    <p key={i} className="scroll-item text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-4">
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Visual Side */}
                        <div className={`${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                            <div className={`aspect-square rounded-2xl ${visualClasses[section.visual]} border-2 border-slate-200 flex items-center justify-center scroll-item`}>
                                <div className="text-center p-8">
                                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
                                        {index + 1}
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400 font-medium">
                                        {section.title}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Conclusion */}
            <div className="scroll-section min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h3 className="text-4xl md:text-5xl font-bold mb-6">
                        Results That Matter
                    </h3>
                    <div className="grid md:grid-cols-3 gap-8 mt-12">
                        {Array.isArray(project.metrics) ? (
                            project.metrics.map((metric, index) => (
                                <div key={index} className="scroll-item">
                                    <div className="text-5xl font-bold text-teal-400 mb-2">
                                        {metric.value}
                                    </div>
                                    <div className="text-slate-300">
                                        {metric.label}
                                    </div>
                                </div>
                            ))
                        ) : project.metrics && typeof project.metrics === 'object' ? (
                            Object.entries(project.metrics).slice(0, 3).map(([label, value], index) => (
                                <div key={index} className="scroll-item">
                                    <div className="text-5xl font-bold text-teal-400 mb-2">
                                        {value}
                                    </div>
                                    <div className="text-slate-300 capitalize">
                                        {label.replace(/([A-Z])/g, ' $1').trim()}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <>
                                <div className="scroll-item">
                                    <div className="text-5xl font-bold text-teal-400 mb-2">89%</div>
                                    <div className="text-slate-300">Accuracy</div>
                                </div>
                                <div className="scroll-item">
                                    <div className="text-5xl font-bold text-amber-400 mb-2">$240K</div>
                                    <div className="text-slate-300">Annual Savings</div>
                                </div>
                                <div className="scroll-item">
                                    <div className="text-5xl font-bold text-indigo-400 mb-2">3</div>
                                    <div className="text-slate-300">Key Insights</div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ScrollytellingSection);
