import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import TiltCard from './TiltCard';
import OptimizedImage from './OptimizedImage';
import TLDRToggle from './TLDRToggle';
import ProjectMetrics from './ProjectMetrics';

/**
 * ProjectCard - Memoized project card component for performance
 * 
 * This component is memoized to prevent unnecessary re-renders when
 * parent components update but project data hasn't changed.
 */
const ProjectCard = memo(({
    project,
    index = 0,
    tiltAmount = 5,
    spotlightColor = "rgba(20, 184, 166, 0.1)"
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1]
            }}
        >
            <TiltCard
                tiltAmount={tiltAmount}
                spotlightColor={spotlightColor}
                className="rounded-2xl"
            >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="grid lg:grid-cols-12 gap-0">
                        {/* Image Side */}
                        <div className="lg:col-span-4 relative h-64 lg:h-auto overflow-hidden group">
                            <OptimizedImage
                                src={project.image}
                                alt={project.name}
                                width={600}
                                height={400}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent lg:bg-gradient-to-r" />

                            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                                <Badge className={`${project.type === 'hybrid' ? 'bg-indigo-600' : 'bg-teal-700'} text-white border-0`}>
                                    {project.type === 'hybrid' ? 'Hybrid' : 'Technical'}
                                </Badge>
                            </div>
                        </div>

                        {/* Content Side */}
                        <CardContent className="lg:col-span-8 p-6 lg:p-8 flex flex-col h-full">
                            <div className="flex items-start justify-between mb-2">
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                        {project.name}
                                    </h3>
                                    <p className="text-sm font-medium text-slate-500">{project.role}</p>
                                </div>
                            </div>

                            <p className="text-slate-600 mb-6 text-lg">{project.shortDescription}</p>

                            {/* Project Metrics */}
                            {project.metrics && (
                                <div className="mb-6">
                                    <ProjectMetrics metrics={project.metrics} />
                                </div>
                            )}

                            {/* Tech Stack */}
                            {project.techStack && project.techStack.length > 0 && (
                                <div className="mb-6">
                                    <p className="text-sm font-semibold text-slate-700 mb-2">Tech Stack:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.slice(0, 6).map((tech) => (
                                            <Badge
                                                key={tech}
                                                variant="secondary"
                                                className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                                            >
                                                {tech}
                                            </Badge>
                                        ))}
                                        {project.techStack.length > 6 && (
                                            <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700">
                                                +{project.techStack.length - 6} more
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* TLDR Toggle */}
                            <div className="mb-6">
                                <TLDRToggle project={project} />
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 mt-auto">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                    >
                                        <Github className="w-4 h-4" />
                                        <span className="text-sm font-medium">Code</span>
                                    </a>
                                )}
                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        <span className="text-sm font-medium">Demo</span>
                                    </a>
                                )}
                                <Link
                                    to={`/case-study/${project.id}`}
                                    className="ml-auto flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors"
                                >
                                    <span>View Details</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </CardContent>
                    </div>
                </Card>
            </TiltCard>
        </motion.div>
    );
}, (prevProps, nextProps) => {
    // Custom comparison: only re-render if project data changes
    return prevProps.project.id === nextProps.project.id &&
        prevProps.project.name === nextProps.project.name &&
        prevProps.index === nextProps.index;
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;
