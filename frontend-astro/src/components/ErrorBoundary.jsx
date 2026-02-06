import React from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';

/**
 * ErrorDisplay - A simple error display component for Astro pages.
 * This is NOT a router-specific ErrorBoundary. Use ReactErrorBoundary for
 * catching React component errors.
 */
/**
 * ErrorBoundary - Catches React component errors
 * Wraps children and displays ErrorDisplay on failure
 */
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    reset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return <ErrorDisplay error={this.state.error} reset={this.reset} />;
        }

        return this.props.children;
    }
}

/**
 * ErrorDisplay - Presentation component for errors
 */
const ErrorDisplay = ({ error, reset }) => {
    const errorMessage = error?.message || 'An unexpected error has occurred.';
    const errorStatus = error?.status || 'Error';

    return (
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-6 h-6 text-rose-500" />
            </div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                Component Error
            </h3>

            <p className="text-slate-500 dark:text-slate-400 mb-4 text-sm font-mono">
                {errorMessage}
            </p>

            <Button
                variant="outline"
                size="sm"
                onClick={reset}
                className="gap-2"
            >
                <RefreshCw className="w-3 h-3" />
                Try Again
            </Button>
        </div>
    );
};

export default ErrorBoundary;
