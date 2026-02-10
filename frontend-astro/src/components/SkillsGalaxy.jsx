/* eslint-disable react/no-unknown-property */
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { usePerformanceGate } from '../hooks/usePerformanceGate';
import useIsReactSnap from '../hooks/useIsReactSnap';
import SkillsList from './skills-galaxy/SkillsList';

// Lazy load the entire 3D section (contains Three.js)
const SkillsGalaxy3D = lazy(() => import('./skills-galaxy/SkillsGalaxy3D'));

/**
 * SkillsGalaxy - Main component with Canvas wrapper
 * Uses WebGL renderer (WebGPU support will be added in Phase 2)
 * Enhanced with advanced particle systems (performance-gated)
 */
const SkillsGalaxy = ({ className = '' }) => {
    const [selectedSkill, setSelectedSkill] = useState(null);
    const [announcement, setAnnouncement] = useState("");
    const [rendererType, setRendererType] = useState('Detecting...'); // Track which renderer is used
    const [fpsData, setFpsData] = useState({ fps: 60, averageFps: 60 });
    const [isListView, setIsListView] = useState(false); // Toggle state for List/3D view

    // Performance gate for particle systems
    const { meetsThreshold, systemMetrics } = usePerformanceGate();
    const isHeavyVisualsEnabled = meetsThreshold;

    // Check if device can handle 3D at all
    const canHandle3D = meetsThreshold && (systemMetrics?.webgl ?? true);


    // Check for ReactSnap to prevent hydration mismatches
    const isReactSnap = useIsReactSnap();

    // Additional check: Only enable particles on high-end devices (6+ cores or 6GB+ RAM)
    const [enableParticles, setEnableParticles] = useState(false);

    useEffect(() => {
        if (typeof navigator === 'undefined' || isReactSnap) return;

        const isPowerful = navigator.hardwareConcurrency >= 6 ||
            (navigator.deviceMemory && navigator.deviceMemory >= 6);

        setEnableParticles(isHeavyVisualsEnabled && isPowerful);
    }, [isHeavyVisualsEnabled, isReactSnap]);

    useEffect(() => {
        if (isReactSnap) return;

        // Detect WebGPU availability (for future use)
        const hasWebGPU = typeof navigator !== 'undefined' && navigator.gpu !== undefined;

        // Note: Currently using WebGLRenderer via React Three Fiber
        if (hasWebGPU) {
            setRendererType('WebGL (WebGPU ready)');
        } else {
            setRendererType('WebGL');
        }
    }, [isReactSnap]);

    const handleSkillClick = (skill) => {
        setSelectedSkill(skill);
        setAnnouncement(`Selected skill: ${skill}`);
    };

    // If device cannot handle 3D, force list view (but reuse the new component)
    if (!canHandle3D) {
        return (
            <div className={`relative w-full h-screen bg-slate-950 ${className}`}>
                {/* Fallback Warning */}
                <div className="absolute top-4 left-0 right-0 z-20 flex justify-center pointer-events-none">
                    <div className="bg-amber-500/10 text-amber-200 px-4 py-2 rounded-full text-xs border border-amber-500/20 backdrop-blur-md">
                        running in simplified mode
                    </div>
                </div>
                <SkillsList />
            </div>
        );
    }

    return (
        <div
            className={`relative w-full h-screen bg-slate-950 ${className}`}
            role="region"
            aria-label="Interactive 3D Skills Galaxy"
        >
            {/* Screen-reader only live region for announcements */}
            <div
                aria-live="polite"
                aria-atomic="true"
                className="sr-only"
            >
                {announcement}
            </div>

            {/* View Toggle Button */}
            <div className="absolute top-8 right-8 z-50 flex gap-2">
                <button
                    onClick={() => setIsListView(!isListView)}
                    className="bg-slate-800/80 hover:bg-slate-700/80 text-white backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10 transition-colors flex items-center gap-2 text-sm font-medium z-50 pointer-events-auto"
                    aria-label={isListView ? "Switch to 3D Galaxy View" : "Switch to List View"}
                >
                    {isListView ? (
                        <>
                            <span aria-hidden="true">🌌</span> 3D Galaxy
                        </>
                    ) : (
                        <>
                            <span aria-hidden="true">📝</span> List View
                        </>
                    )}
                </button>
            </div>

            {/* Conditionally Render List or 3D */}
            {isListView ? (
                <SkillsList />
            ) : (
                <Suspense fallback={
                    <div className="flex items-center justify-center h-full">
                        <div className="text-slate-400">Loading 3D Galaxy...</div>
                    </div>
                }>
                    <SkillsGalaxy3D 
                        enableParticles={enableParticles}
                        handleSkillClick={handleSkillClick}
                        fpsData={fpsData}
                        rendererType={rendererType}
                        setFpsData={setFpsData}
                    />
                </Suspense>
            )}
        </div>
    );
};



export default SkillsGalaxy;
