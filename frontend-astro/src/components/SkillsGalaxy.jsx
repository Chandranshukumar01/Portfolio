/* eslint-disable react/no-unknown-property */
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { usePerformanceGate } from '../hooks/usePerformanceGate';
import useIsReactSnap from '../hooks/useIsReactSnap';
import SkillsList from './skills-galaxy/SkillsList';

import { TitleOverlay, Legend, SelectedSkillOverlay, RendererBadge, ControlsHint } from './skills-galaxy/Overlays';

// Lazy load heavy 3D components and FPS monitor
const SkillsGalaxyScene = lazy(() => import('./skills-galaxy/SkillsGalaxyScene'));
const ParticleField = lazy(() => import('./ParticleField'));
const NebulaShader = lazy(() => import('./NebulaShader'));
const FPSMonitor = lazy(() => import('./FPSMonitor'));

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
                <>
                    <TitleOverlay />
                    <Legend />
                    <SelectedSkillOverlay skill={selectedSkill} />
                    <RendererBadge rendererType={rendererType} />

                    {/* 3D Canvas with WebGPU support */}
                    <Canvas
                        camera={{ position: [0, 0, 10], fov: 60 }}
                        gl={{
                            antialias: true,
                            alpha: true,
                            powerPreference: 'high-performance',
                            // Note: R3F handles pixel ratio automatically, but we can clamp it
                        }}
                        dpr={[1, 2]} // Device pixel ratio range (clamped to 2)
                        shadows // Enable default shadow map
                        onCreated={({ gl }) => {
                            gl.shadowMap.enabled = true;
                            gl.shadowMap.type = 2; // PCFSoftShadowMap constant
                        }}
                    >
                        <color attach="background" args={['#020617']} />
                        <fog attach="fog" args={['#020617', 10, 30]} />

                        <Suspense fallback={null}>
                            {/* Nebula Shader Background (performance-gated) */}
                            {enableParticles && (
                                <NebulaShader
                                    position={[0, 0, -5]}
                                    intensity={0.4}
                                    speed={0.5}
                                    color1="#14b8a6"
                                    color2="#6366f1"
                                />
                            )}

                            {/* Advanced Particle Field (performance-gated) */}
                            {enableParticles && (
                                <ParticleField
                                    count={3000}
                                    color="#14b8a6"
                                    size={0.03}
                                    animated={true}
                                    speed={0.8}
                                />
                            )}

                            <SkillsGalaxyScene onSkillClick={handleSkillClick} onFPSUpdate={setFpsData} />
                        </Suspense>
                    </Canvas>

                    {/* FPS Monitor Overlay */}
                    <Suspense fallback={null}>
                        <FPSMonitor fps={fpsData.fps} averageFps={fpsData.averageFps} />
                    </Suspense>

                    <ControlsHint />
                </>
            )}
        </div>
    );
};



export default SkillsGalaxy;
