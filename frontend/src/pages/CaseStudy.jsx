import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Github, ExternalLink, FileText, Users, Target, CheckCircle2, Lightbulb, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import OptimizedImage from '../components/OptimizedImage';
import { projects } from '../data/mock';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

// Check for reduced motion
const useReducedMotion = () => {
    const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
    useEffect(() => {
        setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, []);
    return prefersReducedMotion;
};

/**
 * CaseStudy - Full-page immersive project deep dive
 * Features scroll-driven animations and comprehensive project breakdown
 */
const CaseStudy = () => {
    const { projectId } = useParams();
    const containerRef = useRef(null);
    const reducedMotion = useReducedMotion();

    // Find the project
    const project = projects.find(p => p.id === parseInt(projectId));

    // Get next/prev projects for navigation
    const currentIndex = projects.findIndex(p => p.id === parseInt(projectId));
    const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
    const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [projectId]);

    // GSAP animations
    useGSAP(() => {
        if (reducedMotion || !containerRef.current) return;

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
    }, { scope: containerRef, dependencies: [projectId, reducedMotion] });

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Project Not Found</h1>
                    <Link to="/integrated">
                        <Button>Back to Projects</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const typeColors = {
        technical: { bg: 'bg-teal-500', text: 'text-teal-500', light: 'bg-teal-50' },
        business: { bg: 'bg-amber-500', text: 'text-amber-500', light: 'bg-amber-50' },
        hybrid: { bg: 'bg-indigo-500', text: 'text-indigo-500', light: 'bg-indigo-50' },
    };

    const colors = typeColors[project.type] || typeColors.hybrid;

    return (
        <div ref={containerRef} className="bg-slate-50 dark:bg-slate-900">
            {/* Hero Section */}
            <section className="relative min-h-[70vh] flex items-end bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
                {/* Background Image */}
                <OptimizedImage
                    src={project.image}
                    alt={project.name}
                    priority={true}
                    sizes="100vw"
                    className="absolute inset-0 w-full h-full opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />

                {/* Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
                    <Link to="/integrated" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Projects
                    </Link>

                    <Badge className={`${colors.bg} text-white mb-4`}>
                        {project.type === 'hybrid' ? 'Tech + Business' : project.type === 'technical' ? 'Technical' : 'Business'}
                    </Badge>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                        {project.name}
                    </h1>

                    <p className="text-xl text-slate-300 max-w-3xl mb-6">
                        {project.shortDescription || project.problem}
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
            <section className="case-section py-20 bg-white dark:bg-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                            <Target className="w-6 h-6 text-red-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">The Challenge</h2>
                    </div>
                    <p className="text-xl text-slate-300 dark:text-slate-300 leading-relaxed">
                        {project.problem}
                    </p>
                </div>
            </section>

            {/* The Approach - Two Columns */}
            <section className="case-section py-20 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                            <Lightbulb className="w-6 h-6 text-teal-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">The Approach</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Technical Actions */}
                        <Card className="border-0 shadow-lg dark:bg-slate-800">
                            <CardContent className="p-6">
                                <h3 className="text-lg font-semibold text-teal-600 dark:text-teal-400 mb-4 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center text-sm">💻</span>
                                    Technical Implementation
                                </h3>
                                <ul className="space-y-3">
                                    {project.technicalActions.map((action, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-300 dark:text-slate-300">
                                            <CheckCircle2 className="w-5 h-5 text-teal-500 mt-0.5 flex-shrink-0" />
                                            <span>{action}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Business Impact */}
                        <Card className="border-0 shadow-lg dark:bg-slate-800">
                            <CardContent className="p-6">
                                <h3 className="text-lg font-semibold text-amber-600 dark:text-amber-400 mb-4 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-sm">📈</span>
                                    Business Impact
                                </h3>
                                <ul className="space-y-3">
                                    {project.businessImpact.map((impact, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-slate-300 dark:text-slate-300">
                                            <TrendingUp className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                                            <span>{impact}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* The Narrative */}
            <section className="case-section py-20 bg-gradient-to-br from-indigo-600 to-teal-600">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">The Solution Journey</h2>
                    <p className="text-xl text-white/90 leading-relaxed">
                        {project.integratorNarrative}
                    </p>
                </div>
            </section>

            {/* Tech Stack & Frameworks */}
            <section className="case-section py-20 bg-white dark:bg-slate-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">Tools & Frameworks</h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-sm font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider mb-4">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {project.techStack.map(tech => (
                                    <Badge key={tech} variant="secondary" className="bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-sm px-3 py-1">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-4">Business Frameworks</h3>
                            <div className="flex flex-wrap gap-2">
                                {project.businessFrameworks.map(framework => (
                                    <Badge key={framework} variant="secondary" className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm px-3 py-1">
                                        {framework}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Links */}
            <section className="case-section py-16 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Explore This Project</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {project.links.github && (
                            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" className="gap-2">
                                    <Github className="w-5 h-5" />
                                    View Code
                                </Button>
                            </a>
                        )}
                        {project.links.demo && (
                            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                                <Button className="bg-teal-700 hover:bg-teal-800 text-white gap-2">
                                    <ExternalLink className="w-5 h-5" />
                                    Live Demo
                                </Button>
                            </a>
                        )}
                        {project.links.deck && (
                            <a href={project.links.deck} target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" className="gap-2">
                                    <FileText className="w-5 h-5" />
                                    View Slides
                                </Button>
                            </a>
                        )}
                    </div>
                </div>
            </section>

            {/* Navigation */}
            <section className="py-12 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        {prevProject ? (
                            <Link to={`/case-study/${prevProject.id}`} className="group">
                                <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-1">
                                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                                    Previous
                                </span>
                                <span className="font-semibold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                    {prevProject.name}
                                </span>
                            </Link>
                        ) : <div />}

                        {nextProject ? (
                            <Link to={`/case-study/${nextProject.id}`} className="group text-right">
                                <span className="text-sm text-slate-500 dark:text-slate-400 flex items-center justify-end gap-1 mb-1">
                                    Next
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <span className="font-semibold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                    {nextProject.name}
                                </span>
                            </Link>
                        ) : <div />}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CaseStudy;
