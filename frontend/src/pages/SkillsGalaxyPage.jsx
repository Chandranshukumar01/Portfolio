import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { usePerformanceGate } from '../hooks/usePerformanceGate';

// Lazy load the heavy 3D component
const SkillsGalaxy = lazy(() => import('../components/SkillsGalaxy'));

/**
 * LoadingFallback - Shows while Skills Galaxy loads
 */
const LoadingFallback = () => (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
            <div className="animate-spin w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-white text-lg">Loading Skills Galaxy...</p>
            <p className="text-slate-400 text-sm mt-2">Initializing 3D environment</p>
        </div>
    </div>
);

/**
 * PerformanceFallback - Shows if device can't handle 3D visualization
 */
const PerformanceFallback = ({ systemMetrics }) => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-8">
        <div className="max-w-2xl mx-auto text-center">
            {/* Warning Icon */}
            <div className="w-20 h-20 mx-auto mb-6 bg-amber-500/20 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-10 h-10 text-amber-500" />
            </div>

            {/* Message */}
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Skills Galaxy Unavailable
            </h1>
            <p className="text-xl text-slate-300 mb-8">
                Your device doesn&apos;t meet the minimum performance requirements for the 3D visualization.
            </p>

            {/* System Info */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8 text-left">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    System Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span className="text-slate-400">CPU Cores:</span>
                        <span className="text-white ml-2">{systemMetrics?.cores || 'Unknown'}</span>
                    </div>
                    <div>
                        <span className="text-slate-400">Memory:</span>
                        <span className="text-white ml-2">{systemMetrics?.memory || 'Unknown'}</span>
                    </div>
                    <div>
                        <span className="text-slate-400">Connection:</span>
                        <span className="text-white ml-2">{systemMetrics?.connection || 'Unknown'}</span>
                    </div>
                    <div>
                        <span className="text-slate-400">WebGL:</span>
                        <span className={`ml-2 ${systemMetrics?.webgl ? 'text-green-400' : 'text-red-400'}`}>
                            {systemMetrics?.webgl ? 'Supported' : 'Not Supported'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Alternative Options */}
            <div className="space-y-4">
                <Link to="/technical">
                    <Button size="lg" className="bg-teal-700 hover:bg-teal-800 text-white w-full md:w-auto">
                        View Skills Grid Instead
                        <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                    </Button>
                </Link>
                <p className="text-slate-400 text-sm">
                    You can view all skills in a standard grid layout on the Technical Portfolio page.
                </p>
            </div>

            {/* Requirements Info */}
            <div className="mt-12 text-left">
                <h3 className="text-white font-semibold mb-3">Minimum Requirements:</h3>
                <ul className="text-slate-400 text-sm space-y-2">
                    <li>• Modern browser with WebGL 2.0 support</li>
                    <li>• 4+ CPU cores recommended</li>
                    <li>• 8GB+ RAM</li>
                    <li>• Dedicated or integrated GPU</li>
                    <li>• Stable internet connection</li>
                </ul>
            </div>
        </div>
    </div>
);

/**
 * SkillsGalaxyPage - Main page component with performance gating
 */
const SkillsGalaxyPage = () => {
    const { meetsThreshold, isLoading, systemMetrics } = usePerformanceGate();

    // Loading state
    if (isLoading) {
        return <LoadingFallback />;
    }

    // Performance gate failed
    if (!meetsThreshold) {
        return <PerformanceFallback systemMetrics={systemMetrics} />;
    }

    // Performance gate passed - render 3D galaxy
    return (
        <div className="relative">
            {/* Back Navigation */}
            <div className="absolute top-8 left-8 z-20">
                <Link to="/">
                    <Button variant="outline" className="bg-slate-900/90 border-white/10 text-white hover:bg-slate-800">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Home
                    </Button>
                </Link>
            </div>

            {/* Performance Badge */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
                <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                    <Zap className="w-3 h-3 mr-1" />
                    High Performance Mode
                </Badge>
            </div>

            {/* Skills Galaxy Component */}
            <Suspense fallback={<LoadingFallback />}>
                <SkillsGalaxy />
            </Suspense>
        </div>
    );
};

export default SkillsGalaxyPage;
