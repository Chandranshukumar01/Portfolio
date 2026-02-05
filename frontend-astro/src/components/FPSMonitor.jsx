import React, { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * useFPS - Hook to measure FPS in React Three Fiber scenes
 * 
 * @returns {Object} { fps: number, averageFps: number }
 */
export const useFPS = () => {
    const [fps, setFps] = useState(60);
    const [averageFps, setAverageFps] = useState(60);
    const frameCount = useRef(0);
    const lastTime = useRef(performance.now());
    const fpsHistory = useRef([]);
    const MAX_HISTORY = 60; // Keep last 60 frames for average

    useFrame(() => {
        frameCount.current++;
        const currentTime = performance.now();
        const delta = currentTime - lastTime.current;

        if (delta >= 1000) {
            // Calculate FPS every second
            const currentFps = Math.round((frameCount.current * 1000) / delta);
            setFps(currentFps);

            // Update history for average
            fpsHistory.current.push(currentFps);
            if (fpsHistory.current.length > MAX_HISTORY) {
                fpsHistory.current.shift();
            }

            // Calculate average
            const avg = Math.round(
                fpsHistory.current.reduce((a, b) => a + b, 0) / fpsHistory.current.length
            );
            setAverageFps(avg);

            // Reset counters
            frameCount.current = 0;
            lastTime.current = currentTime;
        }
    });

    return { fps, averageFps };
};

/**
 * FPSMonitor - Visual FPS counter overlay
 * 
 * Displays real-time FPS and average FPS for performance testing.
 * Can be toggled via query parameter: ?showFPS=true
 * 
 * @param {Object} props
 * @param {number} props.fps - Current FPS value
 * @param {number} props.averageFps - Average FPS value
 * @param {boolean} props.show - Force show/hide (optional)
 */
const FPSMonitor = ({ fps, averageFps, show }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check query parameter
        const params = new URLSearchParams(window.location.search);
        const showFPS = params.get('showFPS') === 'true' || params.get('showFPS') === '';
        
        // Also check localStorage for persistent setting
        const stored = localStorage.getItem('showFPS');
        const shouldShow = show !== undefined ? show : (showFPS || stored === 'true');
        
        setIsVisible(shouldShow);
    }, [show]);

    if (!isVisible) return null;

    // Color coding based on FPS
    const getColor = (fpsValue) => {
        if (fpsValue >= 60) return 'text-emerald-400';
        if (fpsValue >= 45) return 'text-yellow-400';
        if (fpsValue >= 30) return 'text-orange-400';
        return 'text-red-400';
    };

    const getStatus = (fpsValue) => {
        if (fpsValue >= 60) return '✅ Excellent';
        if (fpsValue >= 45) return '⚠️ Good';
        if (fpsValue >= 30) return '⚠️ Fair';
        return '❌ Poor';
    };

    return (
        <div className="fixed top-4 right-4 z-50 bg-slate-900/95 backdrop-blur-sm p-3 rounded-lg border border-white/10 shadow-lg">
            <div className="text-xs text-slate-400 mb-2 font-semibold">Performance Monitor</div>
            <div className="space-y-1">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-300">FPS:</span>
                    <span className={`text-sm font-bold ${getColor(fps)}`}>
                        {fps}
                    </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-300">Avg:</span>
                    <span className={`text-sm font-semibold ${getColor(averageFps)}`}>
                        {averageFps}
                    </span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-1 border-t border-white/10">
                    <span className="text-xs text-slate-400">Status:</span>
                    <span className={`text-xs font-medium ${getColor(averageFps)}`}>
                        {getStatus(averageFps)}
                    </span>
                </div>
            </div>
            <div className="mt-2 pt-2 border-t border-white/10">
                <button
                    onClick={() => {
                        setIsVisible(false);
                        localStorage.setItem('showFPS', 'false');
                    }}
                    className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
                    title="Hide FPS monitor"
                >
                    Hide
                </button>
            </div>
        </div>
    );
};

export default FPSMonitor;
