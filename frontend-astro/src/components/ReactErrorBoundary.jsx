import React from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';

/**
 * ReactErrorBoundary - Class component error boundary for catching React errors
 * 
 * This catches errors during rendering, in lifecycle methods, and in constructors
 * of the whole tree below them. This is different from the router ErrorBoundary
 * which only catches route errors.
 */
class ReactErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        // Log error to console always
        console.error('React Error Boundary caught an error:', error, errorInfo);

        this.setState({
            error,
            errorInfo
        });

        // In production, lazy load Sentry and report
        if (import.meta.env.PROD && import.meta.env.PUBLIC_SENTRY_DSN) {
            import('@sentry/react').then((Sentry) => {
                Sentry.withScope((scope) => {
                    scope.setExtras(errorInfo);
                    Sentry.captureException(error);
                });
            }).catch(err => console.error('Failed to load Sentry:', err));
        }
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });
    };

    render() {
        if (this.state.hasError) {
            // Custom fallback UI
            if (this.props.fallback) {
                return this.props.fallback(this.state.error, this.handleReset);
            }

            // Default error UI
            return (
                <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
                    <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center border border-slate-200 dark:border-slate-700">
                        <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle className="w-8 h-8 text-rose-500" />
                        </div>

                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                            Something went wrong
                        </h1>

                        <p className="text-slate-600 dark:text-slate-300 mb-4">
                            An unexpected error occurred while rendering this component.
                        </p>

                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <details className="mb-6 text-left">
                                <summary className="cursor-pointer text-sm text-slate-500 mb-2">
                                    Error Details (Development Only)
                                </summary>
                                <pre className="text-xs bg-slate-100 dark:bg-slate-900 p-3 rounded overflow-auto max-h-40">
                                    {this.state.error.toString()}
                                    {this.state.errorInfo?.componentStack}
                                </pre>
                            </details>
                        )}

                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Button
                                variant="outline"
                                onClick={this.handleReset}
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
        }

        return this.props.children;
    }
}

export default ReactErrorBoundary;
