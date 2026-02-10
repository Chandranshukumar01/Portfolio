import React, { useMemo, useTransition, useDeferredValue } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@nanostores/react';
import { $fastScanMode } from '../store/fastScanStore';
import RoleFilter, { useRoleFilter } from './RoleFilter';
import ProjectCard from './ProjectCard';

/**
 * ProjectGallery - Generic island for displaying and filtering projects
 * 
 * @param {Object} props
 * @param {Array} props.projects - Array of project objects
 * @param {'all'|'technical'|'business'|'integrated'} props.initialRole - Starting role filter
 * @param {boolean} props.showFilter - Whether to show the filter bar (default: true)
 */
const ProjectGallery = ({
    projects = [],
    initialRole = 'all',
    showFilter = true
}) => {
    const isFastScan = useStore($fastScanMode);
    const { activeRole, setActiveRole, filterProjects } = useRoleFilter(initialRole);
    const [isPending, startTransition] = useTransition();

    // Filter projects based on active role
    const filteredProjects = useMemo(() => filterProjects(projects), [filterProjects, projects]);

    // Use deferred value for smooth transitions during role changes
    const displayedProjects = useDeferredValue(filteredProjects);

    // Handle role change with transition
    const handleRoleChange = (role) => {
        startTransition(() => {
            setActiveRole(role);
        });
    };

    return (
        <div className="space-y-10">
            {showFilter && (
                <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isFastScan ? 'mb-6' : 'mb-10'}`}>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Featured Work</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Showing {displayedProjects.length} Project{displayedProjects.length !== 1 ? 's' : ''}
                        </p>
                    </div>

                    <RoleFilter
                        activeRole={activeRole}
                        onRoleChange={handleRoleChange}
                        showAll={true}
                    />
                </div>
            )}

            {/* Loading indicator */}
            {isPending && (
                <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
                </div>
            )}

            {/* Projects Grid/List */}
            <div className={`${isFastScan ? 'space-y-4' : 'space-y-12'} transition-opacity duration-300 ${isPending ? 'opacity-50' : 'opacity-100'}`}>
                <AnimatePresence mode="popLayout">
                    {displayedProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={isFastScan ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={isFastScan ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                            transition={isFastScan ? { duration: 0 } : {
                                duration: 0.4,
                                delay: index * 0.1,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            layout={!isFastScan}
                        >
                            <ProjectCard project={project} isCondensed={isFastScan} />
                        </motion.div>
                    ))}
                </AnimatePresence>

                {displayedProjects.length === 0 && (
                    <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                        <p className="text-slate-500 dark:text-slate-400">No projects found for this perspective.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectGallery;
