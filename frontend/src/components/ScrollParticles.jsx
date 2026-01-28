import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points } from '@react-three/drei/core/Points';
import { PointMaterial } from '@react-three/drei/core/PointMaterial';
import { AdditiveBlending, Color } from 'three';
import { createSeededRandom } from '../utils/seededRandom';

/**
 * ScrollParticles - Scroll-triggered particle animation system
 * 
 * Creates particles that respond to scroll position, creating dynamic
 * transitions and visual feedback as users scroll through content.
 * 
 * Features:
 * - Scroll-based particle density and movement
 * - Smooth transitions between scroll states
 * - Performance optimized with instanced rendering
 * - Configurable scroll sensitivity
 * 
 * @param {Object} props
 * @param {number} props.count - Base particle count (default: 2000)
 * @param {number} props.scrollProgress - Scroll progress (0-1, from useScroll hook)
 * @param {string} props.color - Particle color (default: '#14b8a6')
 * @param {number} props.size - Particle size (default: 0.05)
 * @param {boolean} props.enabled - Enable scroll effects (default: true)
 */
const ScrollParticles = ({ 
    count = 2000,
    scrollProgress = 0,
    color = '#14b8a6',
    size = 0.05,
    enabled = true
}) => {
    const particlesRef = useRef();
    const materialRef = useRef();
    
    // Generate initial particle positions
    const positions = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const random = createSeededRandom(`scroll-particles-positions-${count}-${color}`);
        for (let i = 0; i < count * 3; i += 3) {
            // Create a more spread-out distribution for scroll effects
            positions[i] = (random() - 0.5) * 30;
            positions[i + 1] = (random() - 0.5) * 30;
            positions[i + 2] = (random() - 0.5) * 30;
        }
        return positions;
    }, [count]);
    
    // Generate colors with variation
    const colors = useMemo(() => {
        const colors = new Float32Array(count * 3);
        const colorObj = new Color(color);
        const random = createSeededRandom(`scroll-particles-colors-${count}-${color}`);
        
        for (let i = 0; i < count; i++) {
            const variation = (random() - 0.5) * 0.4;
            const r = Math.max(0, Math.min(1, colorObj.r + variation));
            const g = Math.max(0, Math.min(1, colorObj.g + variation));
            const b = Math.max(0, Math.min(1, colorObj.b + variation));
            
            const index = i * 3;
            colors[index] = r;
            colors[index + 1] = g;
            colors[index + 2] = b;
        }
        return colors;
    }, [count, color]);
    
    // Store initial positions for scroll-based transformations
    const initialPositions = useRef(positions);
    
    useFrame((state) => {
        if (!particlesRef.current || !enabled) return;
        
        const elapsedTime = state.clock.elapsedTime;
        
        // Scroll-based effects
        const scrollEffect = scrollProgress;
        
        // Rotate particles based on scroll
        particlesRef.current.rotation.y = elapsedTime * 0.1 + scrollEffect * Math.PI * 2;
        particlesRef.current.rotation.x = Math.sin(elapsedTime * 0.15) * 0.2 + scrollEffect * 0.5;
        
        // Adjust opacity based on scroll (more visible at certain scroll positions)
        if (materialRef.current) {
            const opacity = 0.3 + Math.sin(scrollEffect * Math.PI * 2) * 0.3;
            materialRef.current.opacity = Math.max(0.1, Math.min(0.8, opacity));
        }
        
        // Transform particle positions based on scroll
        // Create a wave effect that moves with scroll
        const positions = particlesRef.current.geometry.attributes.position.array;
        const originalPositions = initialPositions.current;
        
        for (let i = 0; i < positions.length; i += 3) {
            const index = i;
            const x = originalPositions[index];
            const y = originalPositions[index + 1];
            const z = originalPositions[index + 2];
            
            // Create wave effect based on scroll
            const wave = Math.sin((x + y) * 0.1 + scrollEffect * Math.PI * 4) * scrollEffect * 2;
            
            positions[index] = x + wave * 0.5;
            positions[index + 1] = y + wave * 0.3;
            positions[index + 2] = z + Math.cos(scrollEffect * Math.PI * 2) * scrollEffect * 1;
        }
        
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
    });
    
    return (
        <Points ref={particlesRef} positions={positions} colors={colors}>
            <PointMaterial
                ref={materialRef}
                size={size}
                sizeAttenuation={true}
                transparent
                opacity={0.5}
                vertexColors={true}
                depthWrite={false}
                alphaTest={0.1}
                blending={AdditiveBlending}
            />
        </Points>
    );
};

export default ScrollParticles;
