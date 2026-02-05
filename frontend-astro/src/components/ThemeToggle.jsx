import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../store/useThemeStore';

/**
 * ThemeToggle - Animated theme switcher button
 * Cycles between light, dark, and system modes
 */
const ThemeToggle = ({ className = '' }) => {
    const { theme, toggleTheme } = useTheme();

    const iconVariants = {
        initial: { scale: 0, rotate: -180 },
        animate: { scale: 1, rotate: 0 },
        exit: { scale: 0, rotate: 180 },
    };

    return (
        <motion.button
            onClick={toggleTheme}
            className={`
        relative p-2 rounded-full 
        bg-slate-100 dark:bg-slate-800 
        hover:bg-slate-200 dark:hover:bg-slate-700
        text-slate-700 dark:text-slate-200
        transition-colors duration-200
        focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2
        ${className}
      `}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <motion.div
                key={theme}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={iconVariants}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                suppressHydrationWarning
            >
                {theme === 'light' ? (
                    <Sun className="w-5 h-5" />
                ) : (
                    <Moon className="w-5 h-5" />
                )}
            </motion.div>
        </motion.button>
    );
};

/**
 * ThemeToggleExpanded - Expanded toggle with labels
 */
export const ThemeToggleExpanded = ({ className = '' }) => {
    const { theme, setTheme } = useTheme();

    const options = [
        { value: 'light', icon: Sun, label: 'Light' },
        { value: 'dark', icon: Moon, label: 'Dark' },
    ];

    return (
        <div className={`flex items-center gap-1 p-1 rounded-full bg-slate-100 dark:bg-slate-800 ${className}`}>
            {options.map(({ value, icon: Icon, label }) => (
                <button
                    key={value}
                    onClick={() => setTheme(value)}
                    className={`
            flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium
            transition-all duration-200
            ${theme === value
                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                        }
          `}
                    aria-label={`Set ${label} theme`}
                >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                </button>
            ))}
        </div>
    );
};

export default ThemeToggle;
