import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei/web/Html';
import { OrbitControls } from '@react-three/drei';
import { DoubleSide, PCFSoftShadowMap, Vector3, WebGLRenderer } from 'three';
import { skills } from '../data/mock';
import ParticleField from './ParticleField';
import NebulaShader from './NebulaShader';
import { usePerformanceGate } from '../hooks/usePerformanceGate';
import { createSeededRandom } from '../utils/seededRandom';
import FPSMonitor, { useFPS } from './FPSMonitor';

// Colors for skill categories
const COLORS = {
    programming: '#14b8a6', // teal
    frameworks: '#0ea5e9',  // sky
    databases: '#8b5cf6',   // violet
    cloud: '#f59e0b',       // amber
    analysis: '#f59e0b',    // amber
    strategy: '#f97316',    // orange
    frameworks_biz: '#ec4899', // pink
    communication: '#10b981', // emerald
};

/**
 * ParticleTrail - Particle trail effect for enhanced interactions
 */
const ParticleTrail = ({ position, color, active }) => {
    const trailRef = useRef();
    const particles = useMemo(() => {
        const count = 50;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const radius = 0.5 + (i / count) * 2;
            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = Math.sin(angle) * radius;
            positions[i * 3 + 2] = 0;
        }
        return positions;
    }, []);

    useFrame(() => {
        if (!trailRef.current || !active) return;
        trailRef.current.rotation.z += 0.02;
    });

    if (!active) return null;

    return (
        <points ref={trailRef} position={position}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color={color}
                transparent
                opacity={0.6}
                sizeAttenuation={true}
            />
        </points>
    );
};

/**
 * SkillNode - Individual 3D sphere representing a skill
 * Enhanced with advanced interactions and visual effects
 */
const SkillNode = ({ skill, position, color, onClick }) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);
    const [clicked, setClicked] = useState(false);
    const hoverTime = useRef(0);

    useFrame((state) => {
        if (!meshRef.current) return;

        const elapsedTime = state.clock.elapsedTime;
        hoverTime.current = hovered ? hoverTime.current + 0.016 : 0;

        // Enhanced floating animation with hover boost
        const floatOffset = Math.sin(elapsedTime + position[0]) * 0.1;
        const hoverBoost = hovered ? Math.sin(hoverTime.current * 5) * 0.05 : 0;
        meshRef.current.position.y = position[1] + floatOffset + hoverBoost;

        // Rotate on hover with acceleration
        if (hovered) {
            meshRef.current.rotation.y += 0.02 + hoverTime.current * 0.01;
            meshRef.current.rotation.x = Math.sin(elapsedTime) * 0.1;
        } else {
            meshRef.current.rotation.x = 0;
        }

        // Smooth scale animation with spring-like effect
        const targetScale = clicked ? 1.6 : hovered ? 1.3 : 1;
        meshRef.current.scale.lerp(
            new Vector3(targetScale, targetScale, targetScale),
            0.15
        );
    });

    const handleClick = () => {
        setClicked(!clicked);
        onClick?.(skill);
    };

    return (
        <group position={position}>
            {/* Main sphere */}
            <mesh
                ref={meshRef}
                onClick={handleClick}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => {
                    setHovered(false);
                    hoverTime.current = 0;
                }}
            >
                <sphereGeometry args={[0.3, 32, 32]} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={clicked ? 0.8 : hovered ? 0.5 : 0.2}
                    metalness={clicked ? 0.8 : 0.5}
                    roughness={clicked ? 0.1 : 0.2}
                />
            </mesh>

            {/* Outer glow ring on hover/click */}
            {(hovered || clicked) && (
                <mesh>
                    <ringGeometry args={[0.35, 0.45, 32]} />
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={hovered ? 0.3 : 0.5}
                        side={DoubleSide}
                    />
                </mesh>
            )}

            {/* Particle trail effect on click */}
            {clicked && (
                <ParticleTrail position={[0, 0, 0]} color={color} active={clicked} />
            )}

            {/* Label with enhanced styling */}
            {(hovered || clicked) && (
                <Html distanceFactor={10} center>
                    <div className={`bg-slate-900/95 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shadow-xl border-2 ${clicked ? 'border-teal-400' : 'border-white/20'
                        } transform transition-all duration-200 ${clicked ? 'scale-110' : 'scale-100'
                        }`}>
                        {skill}
                        {clicked && <span className="ml-2 text-teal-400">●</span>}
                    </div>
                </Html>
            )}

            {/* Enhanced point light on click */}
            {clicked && (
                <>
                    <pointLight color={color} intensity={3} distance={4} />
                    <pointLight color={color} intensity={1} distance={6} position={[1, 1, 1]} />
                </>
            )}
        </group>
    );
};

/**
 * ConnectionLines - Draw connections between related skills
 */
const ConnectionLines = ({ nodes }) => {
    const linesRef = useRef();

    const points = useMemo(() => {
        const pts = [];
        const random = createSeededRandom(`skills-galaxy-connections-${nodes.length}`);
        // Connect some random nodes for visual interest
        for (let i = 0; i < nodes.length; i++) {
            const connections = Math.floor(random() * 2) + 1;
            for (let j = 0; j < connections; j++) {
                const targetIndex = Math.floor(random() * nodes.length);
                if (targetIndex !== i) {
                    pts.push(nodes[i].position);
                    pts.push(nodes[targetIndex].position);
                }
            }
        }
        return pts;
    }, [nodes]);

    return (
        <lineSegments ref={linesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={points.length}
                    array={new Float32Array(points.flat())}
                    itemSize={3}
                />
            </bufferGeometry>
            <lineBasicMaterial color="#334155" opacity={0.2} transparent />
        </lineSegments>
    );
};

/**
 * FPSDisplay - Component to display FPS inside Canvas (for useFrame hook)
 */
const FPSDisplay = ({ onFPSUpdate }) => {
    const { fps, averageFps } = useFPS();

    useEffect(() => {
        if (onFPSUpdate) {
            onFPSUpdate({ fps, averageFps });
        }
    }, [fps, averageFps, onFPSUpdate]);

    return null; // This component doesn't render anything
};

/**
 * SkillsGalaxyScene - The main 3D scene
 */
const SkillsGalaxyScene = ({ onSkillClick, onFPSUpdate }) => {
    // Convert skills data to 3D nodes
    const nodes = useMemo(() => {
        const allSkills = [];

        // Technical skills
        Object.entries(skills.technical).forEach(([category, skillList]) => {
            skillList.forEach((skill) => {
                allSkills.push({
                    skill,
                    category,
                    color: COLORS[category] || COLORS.programming,
                    type: 'technical',
                });
            });
        });

        // Business skills
        Object.entries(skills.business).forEach(([category, skillList]) => {
            skillList.forEach((skill) => {
                allSkills.push({
                    skill,
                    category,
                    color: category === 'frameworks' ? COLORS.frameworks_biz : COLORS[category] || COLORS.analysis,
                    type: 'business',
                });
            });
        });

        // Position nodes in a sphere-like formation
        return allSkills.map((skillData, index) => {
            const phi = Math.acos(-1 + (2 * index) / allSkills.length);
            const theta = Math.sqrt(allSkills.length * Math.PI) * phi;
            const radius = 4;

            return {
                ...skillData,
                position: [
                    radius * Math.cos(theta) * Math.sin(phi),
                    radius * Math.sin(theta) * Math.sin(phi),
                    radius * Math.cos(phi),
                ],
            };
        });
    }, []);

    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#14b8a6" />

            {/* Connection lines */}
            <ConnectionLines nodes={nodes} />

            {/* Skill nodes */}
            {nodes.map((node, index) => (
                <SkillNode
                    key={index}
                    skill={node.skill}
                    position={node.position}
                    color={node.color}
                    onClick={onSkillClick}
                />
            ))}

            {/* Camera controls */}
            <OrbitControls
                enableDamping
                dampingFactor={0.05}
                rotateSpeed={0.5}
                minDistance={5}
                maxDistance={15}
                autoRotate
                autoRotateSpeed={0.5}
            />

            {/* Background stars */}
            <Stars />

            {/* FPS Monitor (inside Canvas for useFrame hook) */}
            <FPSDisplay onFPSUpdate={onFPSUpdate} />
        </>
    );
};

/**
 * Stars - Background particle field
 */
const Stars = () => {
    const starsRef = useRef();

    const starPositions = useMemo(() => {
        const positions = [];
        const random = createSeededRandom('skills-galaxy-stars');
        for (let i = 0; i < 1000; i++) {
            const x = (random() - 0.5) * 50;
            const y = (random() - 0.5) * 50;
            const z = (random() - 0.5) * 50;
            positions.push(x, y, z);
        }
        return new Float32Array(positions);
    }, []);

    useFrame(() => {
        if (starsRef.current) {
            starsRef.current.rotation.y += 0.0002;
        }
    });

    return (
        <points ref={starsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={starPositions.length / 3}
                    array={starPositions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.6} />
        </points>
    );
};

/**
 * Creates a WebGPU renderer with WebGL fallback
 * Note: React Three Fiber currently uses WebGLRenderer by default.
 * WebGPU support in R3F is experimental. This function prepares for future WebGPU support.
 * 
 * @param {HTMLCanvasElement} canvas - Canvas element
 * @returns {WebGLRenderer} - Renderer instance (WebGPU when R3F supports it)
 */
const createRenderer = (canvas) => {
    // Check for WebGPU support in browser
    const hasWebGPU = typeof navigator !== 'undefined' && navigator.gpu !== undefined;

    // Note: React Three Fiber (R3F) currently uses WebGLRenderer internally.
    // To use WebGPU with R3F, we'd need to:
    // 1. Import WebGPURenderer from 'three/webgpu'
    // 2. Configure R3F to use it (may require R3F updates)
    // For now, we use WebGLRenderer but detect WebGPU availability for future use

    if (hasWebGPU) {
        // WebGPU is available - log for future implementation
        console.log('[SkillsGalaxy] 🌐 WebGPU detected - preparing for future R3F WebGPU support');

        // Future: When R3F supports WebGPU, uncomment this:
        // try {
        //     const { WebGPURenderer } = await import('three/webgpu');
        //     const webgpuRenderer = new WebGPURenderer({ 
        //         canvas, 
        //         antialias: true,
        //         powerPreference: 'high-performance'
        //     });
        //     webgpuRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        //     return webgpuRenderer;
        // } catch (error) {
        //     console.warn('[SkillsGalaxy] WebGPU renderer failed:', error);
        // }
    }

    // Use WebGL renderer (current standard for R3F)
    const webglRenderer = new WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: true // Transparent background
    });
    webglRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for performance
    webglRenderer.shadowMap.enabled = true;
    webglRenderer.shadowMap.type = PCFSoftShadowMap;

    return webglRenderer;
};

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

    // Performance gate for particle systems
    const { meetsThreshold, systemMetrics } = usePerformanceGate();
    const isHeavyVisualsEnabled = meetsThreshold;

    // Check if device can handle 3D at all
    const canHandle3D = meetsThreshold && (systemMetrics?.webgl ?? true);

    // Check for ReactSnap to prevent hydration mismatches
    const isReactSnap = typeof navigator !== 'undefined' && navigator.userAgent?.includes('ReactSnap');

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
        // WebGPU support in R3F is experimental - detect availability for future
        if (hasWebGPU) {
            // WebGPU is available but R3F uses WebGL by default
            // Set to WebGL for now, but indicate WebGPU is available
            setRendererType('WebGL (WebGPU ready)');
        } else {
            setRendererType('WebGL');
        }
    }, [isReactSnap]);

    const handleSkillClick = (skill) => {
        setSelectedSkill(skill);
        setAnnouncement(`Selected skill: ${skill}`);
    };

    // Fallback UI for devices that can't handle 3D
    if (!canHandle3D) {
        return (
            <div className={`relative w-full h-screen bg-slate-950 ${className}`}>
                <div className="flex items-center justify-center h-full">
                    <div className="text-center max-w-md mx-auto p-8">
                        <div className="mb-8">
                            <div className="w-16 h-16 bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Skills Galaxy</h2>
                            <p className="text-slate-400 mb-6">
                                Your device may not support the 3D visualization required for this experience.
                            </p>
                        </div>

                        <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-lg border border-white/10">
                            <h3 className="text-white font-semibold mb-3">Alternative View</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="text-left">
                                    <h4 className="text-teal-400 font-medium mb-2">Technical Skills</h4>
                                    <ul className="text-slate-300 space-y-1">
                                        <li>• React/JavaScript</li>
                                        <li>• Python/Machine Learning</li>
                                        <li>• Cloud Architecture</li>
                                        <li>• Database Design</li>
                                    </ul>
                                </div>
                                <div className="text-left">
                                    <h4 className="text-amber-400 font-medium mb-2">Business Skills</h4>
                                    <ul className="text-slate-300 space-y-1">
                                        <li>• Strategic Planning</li>
                                        <li>• Market Analysis</li>
                                        <li>• Project Management</li>
                                        <li>• Communication</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <p className="text-slate-500 text-sm mt-6">
                            Try viewing on a desktop device with updated graphics drivers for the full 3D experience.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`relative w-full h-screen bg-slate-950 ${className}`}
            role="application"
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

            {/* Title Overlay */}
            <div className="absolute top-8 left-8 z-10">
                <h2 className="text-3xl font-bold text-white mb-2">
                    Skills Galaxy
                </h2>
                <p className="text-slate-400">
                    Interactive 3D visualization • Drag to rotate • Click nodes to explore
                </p>
            </div>

            {/* Legend */}
            <div className="absolute top-8 right-8 z-10 bg-slate-900/90 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                <h3 className="text-white font-semibold mb-3 text-sm">Legend</h3>
                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-teal-500" />
                        <span className="text-slate-300">Technical Skills</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-500" />
                        <span className="text-slate-300">Business Skills</span>
                    </div>
                </div>
            </div>

            {/* Selected Skill Info */}
            {selectedSkill && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 bg-slate-900/95 backdrop-blur-sm p-6 rounded-xl border border-white/10 max-w-md">
                    <h3 className="text-xl font-bold text-white mb-2">{selectedSkill}</h3>
                    <p className="text-slate-400 text-sm">
                        Click other nodes to explore connections
                    </p>
                </div>
            )}

            {/* Renderer Type Badge */}
            <div className="absolute top-24 left-8 z-10">
                <div className={`bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border ${rendererType === 'WebGPU' ? 'border-emerald-500/50' : 'border-white/10'
                    }`}>
                    <span className="text-xs text-slate-400">
                        Renderer: <span className={`font-semibold ${rendererType === 'WebGPU' ? 'text-emerald-400' : 'text-teal-400'
                            }`}>
                            {rendererType}
                            {rendererType === 'WebGPU' && ' ⚡'}
                        </span>
                    </span>
                </div>
            </div>

            {/* 3D Canvas with WebGPU support */}
            <Canvas
                camera={{ position: [0, 0, 10], fov: 60 }}
                gl={createRenderer}
                dpr={[1, 2]} // Device pixel ratio range
            >
                <color attach="background" args={['#020617']} />
                <fog attach="fog" args={['#020617', 10, 30]} />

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
            </Canvas>

            {/* FPS Monitor Overlay */}
            <FPSMonitor fps={fpsData.fps} averageFps={fpsData.averageFps} />

            {/* Controls hint */}
            <div className="absolute bottom-8 right-8 z-10 text-slate-500 text-sm text-right">
                <div>🖱️ Drag to orbit</div>
                <div>🔍 Scroll to zoom</div>
                <div>👆 Click nodes to select</div>
            </div>
        </div>
    );
};

export default SkillsGalaxy;
