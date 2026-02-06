import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Github, ExternalLink, FileText, Users, Target, CheckCircle2, Lightbulb, TrendingUp, Code2, ShieldCheck } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import OptimizedImage from './OptimizedImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { projects } from '../data/mock';
import TechBusinessBridge from './TechBusinessBridge';
import RationaleBlock from './RationaleBlock';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const CaseStudyContent = ({ project }) => {
    const containerRef = useRef(null);

    // Get next/prev projects for navigation
    const currentIndex = projects.findIndex(p => p.id === project.id);
    const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
    const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

    useGSAP(() => {
        if (!containerRef.current) return;

        const sections = containerRef.current.querySelectorAll('.case-section');

        sections.forEach((section) => {
            gsap.fromTo(
                section,
                { opacity: 0, y: 60 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, { scope: containerRef, dependencies: [project.id] });

    const typeColors = {
        technical: { bg: 'bg-teal-500', text: 'text-teal-500', light: 'bg-teal-50 dark:bg-teal-900/20' },
        business: { bg: 'bg-amber-500', text: 'text-amber-500', light: 'bg-amber-50 dark:bg-amber-900/20' },
        hybrid: { bg: 'bg-indigo-500', text: 'text-indigo-500', light: 'bg-indigo-50 dark:bg-indigo-900/20' },
    };

    const colors = typeColors[project.type] || typeColors.hybrid;

    return (
        <div ref={containerRef} className="bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative min-h-[60vh] flex items-end bg-slate-900 overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 opacity-30">
                    <OptimizedImage
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

                {/* Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
                    <a href="/integrated" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Projects
                    </a>

                    <Badge className={`${colors.bg} text-white mb-4`}>
                        {project.type === 'hybrid' ? 'Tech + Business' : project.type === 'technical' ? 'Technical' : 'Business'}
                    </Badge>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                        {project.name}
                    </h1>

                    <p className="text-xl text-slate-300 max-w-3xl mb-6">
                        {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            {project.role}
                        </span>
                    </div>
                </div>
            </section>

            {/* The Challenge */}
            <section className="case-section py-20 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                            <Target className="w-6 h-6 text-red-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">The Challenge</h2>
                    </div>
                    <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed italic">
                        "{project.problem}"
                    </p>
                </div>
            </section>

            {/* The Approach - Two Columns */}
            <section className="case-section py-20 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                            <Lightbulb className="w-6 h-6 text-teal-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Strategic Approach</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Technical Actions */}
                        <Card className="border-0 shadow-lg dark:bg-slate-900 overflow-hidden group">
                            <div className="h-2 bg-teal-500" />
                            <CardContent className="p-8">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                    <Code2 className="w-6 h-6 text-teal-500" />
                                    Technical Implementation
                                </h3>
                                <ul className="space-y-4">
                                    {project.technicalActions.map((action, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                                            <CheckCircle2 className="w-5 h-5 text-teal-500 mt-1 flex-shrink-0" />
                                            <span>{action}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Business Impact */}
                        <Card className="border-0 shadow-lg dark:bg-slate-900 overflow-hidden group">
                            <div className="h-2 bg-amber-500" />
                            <CardContent className="p-8">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                    <TrendingUp className="w-6 h-6 text-amber-500" />
                                    Business Impact
                                </h3>
                                <ul className="space-y-4">
                                    {project.businessImpact.map((impact, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                                            <div className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-[10px] mt-1 flex-shrink-0">
                                                ⭐
                                            </div>
                                            <span>{impact}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Ambiguity & Assumptions - THE SENIOR SIGNAL */}
                    {(project.ambiguity || project.assumptions) && (
                        <div className="mt-12 grid md:grid-cols-3 gap-8">
                            <div className="md:col-span-2 p-8 bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl">
                                <h4 className="text-sm font-bold text-amber-700 dark:text-amber-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4" />
                                    Ambiguity Handling
                                </h4>
                                <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
                                    "{project.ambiguity}"
                                </p>
                            </div>
                            <div className="p-8 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl">
                                <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">
                                    Strategic Assumptions
                                </h4>
                                <ul className="space-y-3">
                                    {project.assumptions?.map((assumption, idx) => (
                                        <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                                            <span className="text-indigo-500 font-bold">•</span>
                                            {assumption}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Technical-Business Alignment (The Bridge) */}
            <section className="case-section py-20 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Value Alignment</h2>
                        <p className="text-slate-500 dark:text-slate-400">Mapping specific engineering achievements to strategic organizational outcomes.</p>
                    </div>

                    <TechBusinessBridge mappings={project.bridgeMappings} />
                </div>
            </section>

            {/* The Narrative */}
            <section className="case-section py-24 bg-slate-900 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 to-teal-900/20" />
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-slate-400 uppercase tracking-widest mb-8">Integrated Narrative</h2>
                    <p className="text-2xl md:text-3xl text-white font-medium leading-relaxed italic">
                        "{project.integratorNarrative}"
                    </p>
                </div>
            </section>

            {/* Tech Stack & Frameworks */}
            <section className="case-section py-20 bg-white dark:bg-slate-900">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                <Code2 className="w-5 h-5 text-teal-500" />
                                Technology Stack
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.techStack.map(tech => (
                                    <Badge key={tech} variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm px-4 py-1.5 border-0 hover:bg-teal-500 hover:text-white transition-colors cursor-default">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-amber-500" />
                                Business Frameworks
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.businessFrameworks.map(framework => (
                                    <Badge key={framework} variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm px-4 py-1.5 border-0 hover:bg-amber-500 hover:text-white transition-colors cursor-default">
                                        {framework}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Links */}
            <section className="case-section py-20 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">See it in action</h2>
                    <div className="flex flex-wrap justify-center gap-6">
                        {project.links.github && (
                            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" size="lg" className="px-8 gap-3 border-2 hover:bg-slate-900 hover:text-white transition-all">
                                    <Github className="w-6 h-6" />
                                    View Source
                                </Button>
                            </a>
                        )}
                        {project.links.demo && (
                            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                                <Button size="lg" className="px-8 bg-teal-700 hover:bg-teal-800 text-white gap-3 shadow-xl shadow-teal-900/20">
                                    <ExternalLink className="w-6 h-6" />
                                    Live Deployment
                                </Button>
                            </a>
                        )}
                    </div>
                </div>
            </section>

            {/* Navigation Footer */}
            <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
                        {prevProject ? (
                            <a href={`/case-study/${prevProject.id}`} className="group w-full sm:w-auto p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all border border-transparent hover:border-teal-200">
                                <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 mb-2">
                                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    Previous Project
                                </span>
                                <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400">{prevProject.name}</h4>
                            </a>
                        ) : <div className="hidden sm:block" />}

                        {nextProject ? (
                            <a href={`/case-study/${nextProject.id}`} className="group w-full sm:w-auto p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all border border-transparent hover:border-teal-200 text-right">
                                <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center justify-end gap-2 mb-2">
                                    Next Project
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400">{nextProject.name}</h4>
                            </a>
                        ) : <div className="hidden sm:block" />}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaseStudyContent;
