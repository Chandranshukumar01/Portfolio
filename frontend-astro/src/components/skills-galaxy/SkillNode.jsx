/* eslint-disable react/no-unknown-property */
import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei/web/Html';
import { DoubleSide, Vector3 } from 'three';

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

    // Reusable vector for lerping to avoid per-frame allocation
    const targetVector = useMemo(() => new Vector3(), []);
    const frameRef = useRef(0); // Track frames for optimization

    useFrame((state) => {
        if (!meshRef.current) return;

        // Skip frame updates for non-hovered nodes (update every 2nd frame)
        // This effectively halves the CPU cost for the majority of nodes
        if (!hovered && !clicked && frameRef.current % 2 !== 0) {
            frameRef.current++;
            return;
        }
        frameRef.current++;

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
            targetVector.set(targetScale, targetScale, targetScale),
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
                <sphereGeometry args={[0.3, 16, 16]} />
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

export default SkillNode;
