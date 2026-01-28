import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * SuspenseFallback - Enhanced loading fallback for Suspense boundaries
 * 
 * Provides a consistent, accessible loading experience across the app.
 * Can be customized with different variants for different contexts.
 * 
 * @param {Object} props
 * @param {'page'|'section'|'inline'} props.variant - Loading variant (default: 'page')
 * @param {string} props.message - Custom loading message
 * @param {string} props.className - Additional CSS classes
 */
const SuspenseFallback = ({ 
    variant = 'page',
    message,
    className = ''
}) => {
    const variants = {
        page: {
            container: 'fixed inset-0 flex items-center justify-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-50',
            spinner: 'h-12 w-12',
            text: 'text-lg'
        },
        section: {
            container: 'flex items-center justify-center py-16 px-4',
            spinner: 'h-8 w-8',
            text: 'text-base'
        },
        inline: {
            container: 'flex items-center justify-center py-4',
            spinner: 'h-5 w-5',
            text: 'text-sm'
        }
    };

    const config = variants[variant];

    return (
        <div className={`${config.container} ${className}`} role="status" aria-live="polite">
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <Loader2 className={`${config.spinner} text-teal-500 animate-spin`} />
                    <div className="absolute inset-0 border-4 border-teal-500/20 rounded-full animate-ping" />
                </div>
                {message && (
                    <p className={`${config.text} text-slate-600 dark:text-slate-400 font-medium`}>
                        {message}
                    </p>
                )}
                {!message && variant === 'page' && (
                    <p className={`${config.text} text-slate-600 dark:text-slate-400 font-medium`}>
                        Loading...
                    </p>
                )}
            </div>
            <span className="sr-only">Loading content</span>
        </div>
    );
};

export default SuspenseFallback;
