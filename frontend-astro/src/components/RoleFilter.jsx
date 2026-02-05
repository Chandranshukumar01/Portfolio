import React, { useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Code2, Briefcase, Layers } from 'lucide-react';

/**
 * RoleFilter - Allows users to filter content based on their role/interest
 * Implements "Why before What" by letting users choose their perspective
 * 
 * @param {Object} props
 * @param {'all'|'technical'|'business'|'integrated'} props.activeRole - Currently selected role
 * @param {function} props.onRoleChange - Callback when role changes
 * @param {boolean} props.showAll - Whether to show "All" option (default: true)
 * @param {string} props.className - Additional CSS classes
 */
const RoleFilter = React.memo(({
    activeRole = 'all',
    onRoleChange,
    showAll = true,
    className = '',
}) => {
    // Memoize roles array to prevent recreation on every render
    const roles = useMemo(() => [
        ...(showAll ? [{
            key: 'all',
            label: 'All Projects',
            icon: Layers,
            color: 'slate'
        }] : []),
        {
            key: 'technical',
            label: 'Technical',
            icon: Code2,
            color: 'teal'
        },
        {
            key: 'business',
            label: 'Business',
            icon: Briefcase,
            color: 'amber'
        },
        {
            key: 'integrated',
            label: 'Integrated',
            icon: Layers,
            color: 'indigo'
        },
    ], [showAll]);

    // Memoize color class function
    const getColorClasses = useCallback((color, isActive) => {
        const colors = {
            slate: {
                active: 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100',
                inactive: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500',
                icon: isActive ? 'text-white dark:text-slate-900' : 'text-slate-500 dark:text-slate-400',
            },
            teal: {
                active: 'bg-teal-700 text-white border-teal-700',
                inactive: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-teal-400 dark:hover:border-teal-500',
                icon: isActive ? 'text-white' : 'text-teal-600 dark:text-teal-400',
            },
            amber: {
                active: 'bg-amber-600 text-white border-amber-600',
                inactive: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500',
                icon: isActive ? 'text-white' : 'text-amber-600 dark:text-amber-400',
            },
            indigo: {
                active: 'bg-indigo-600 text-white border-indigo-600',
                inactive: 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500',
                icon: isActive ? 'text-white' : 'text-indigo-600 dark:text-indigo-400',
            },
        };
        return colors[color];
    }, []);

    return (
        <div className={`role-filter ${className}`}>
            {/* Label */}
            <div className="text-sm font-medium text-slate-500 mb-3">
                Filter by perspective:
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
                {roles.map(({ key, label, icon: Icon, color }) => {
                    const isActive = activeRole === key;
                    const colorClasses = getColorClasses(color, isActive);

                    return (
                        <motion.button
                            key={key}
                            onClick={() => onRoleChange(key)}
                            className={`
                relative flex items-center gap-2 px-4 py-2 rounded-full
                border-2 font-medium text-sm
                transition-colors duration-200
                ${isActive ? colorClasses.active : colorClasses.inactive}
              `}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Icon className={`w-4 h-4 ${colorClasses.icon}`} />
                            <span>{label}</span>

                            {/* Active Indicator */}
                            {isActive && (
                                <motion.div
                                    layoutId="roleIndicator"
                                    className="absolute inset-0 rounded-full -z-10"
                                    initial={false}
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                />
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}, (prevProps, nextProps) => {
    // Custom comparison function for React.memo
    return prevProps.activeRole === nextProps.activeRole &&
        prevProps.showAll === nextProps.showAll &&
        prevProps.className === nextProps.className &&
        prevProps.onRoleChange === nextProps.onRoleChange;
});

RoleFilter.displayName = 'RoleFilter';

/**
 * RoleFilterCompact - Compact version for inline use
 */
export const RoleFilterCompact = ({
    activeRole = 'all',
    onRoleChange,
    showAll = true,
    className = '',
}) => {
    const roles = [
        ...(showAll ? [{ key: 'all', label: 'All' }] : []),
        { key: 'technical', label: 'Tech' },
        { key: 'business', label: 'Biz' },
        { key: 'integrated', label: 'Both' },
    ];

    return (
        <div className={`inline-flex rounded-lg bg-slate-100 p-1 ${className}`}>
            {roles.map(({ key, label }) => {
                const isActive = activeRole === key;

                return (
                    <button
                        key={key}
                        onClick={() => onRoleChange(key)}
                        className={`
              relative px-3 py-1.5 text-sm font-medium rounded-md
              transition-colors duration-200
              ${isActive
                                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }
            `}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
};

/**
 * useRoleFilter - Hook for managing role filter state
 */
export const useRoleFilter = (initialRole = 'all') => {
    const [activeRole, setActiveRole] = React.useState(initialRole);

    // Memoize filterProjects to prevent recreation on every render
    const filterProjects = React.useCallback((projects) => {
        if (activeRole === 'all') return projects;
        if (activeRole === 'integrated') {
            return projects.filter(p => p.type === 'hybrid');
        }
        return projects.filter(p =>
            p.type === activeRole || p.type === 'hybrid'
        );
    }, [activeRole]);

    return {
        activeRole,
        setActiveRole,
        filterProjects,
    };
};

export default RoleFilter;
