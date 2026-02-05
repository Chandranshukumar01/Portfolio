import React from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';

/**
 * ErrorDisplay - A simple error display component for Astro pages.
 * This is NOT a router-specific ErrorBoundary. Use ReactErrorBoundary for
 * catching React component errors.
 */
const ErrorDisplay = ({ error, reset }) => {
    const errorMessage = error?.message || 'An unexpected error has occurred.';
    const errorStatus = error?.status || 'Error';

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center border border-slate-200 dark:border-slate-700">
                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertTriangle className="w-8 h-8 text-rose-500" />
                </div>

                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    Oops! Something went wrong
                </h1>

                <p className="text-slate-500 dark:text-slate-400 mb-2 font-mono text-sm bg-slate-100 dark:bg-slate-900 p-2 rounded">
                    {errorStatus}: {errorMessage}
                </p>

                <p className="text-slate-600 dark:text-slate-300 mb-8">
                    Don&apos;t worry, it&apos;s not you - it&apos;s us. We&apos;ve logged this issue.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                        variant="outline"
                        onClick={reset || (() => window.location.reload())}
                        className="gap-2"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Try Again
                    </Button>

                    <a href="/">
                        <Button className="bg-teal-700 hover:bg-teal-800 text-white gap-2 w-full sm:w-auto">
                            <Home className="w-4 h-4" />
                            Back to Home
                        </Button>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ErrorDisplay;
