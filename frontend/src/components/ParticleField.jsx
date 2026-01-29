import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points } from '@react-three/drei/core/Points';
import { PointMaterial } from '@react-three/drei/core/PointMaterial';
import { AdditiveBlending, Color } from 'three';
import { createSeededRandom } from '../utils/seededRandom';

/**
 * ParticleField - Advanced particle system for visual enhancement
 * 
 * Creates a dynamic particle field with:
 * - Configurable particle count
 * - Color gradients
 * - Rotation and movement animations
 * - Performance optimizations (instanced rendering, efficient updates)
 * - Performance-gated (should only render if device can handle it)
 * 
 * Performance optimizations:
 * - Uses useMemo for position/color calculations (only recalculates when count/color changes)
 * - Efficient rotation updates (only updates transform, not geometry)
 * - Opacity animation uses sin wave (cheap calculation)
 * - PointMaterial with sizeAttenuation for proper depth perception
 * 
 * @param {Object} props
 * @param {number} props.count - Number of particles (default: 5000)
 * @param {string} props.color - Particle color (default: '#ff6b6b')
 * @param {number} props.size - Particle size (default: 0.05)
 * @param {boolean} props.animated - Enable rotation animation (default: true)
 * @param {number} props.speed - Animation speed multiplier (default: 1)
 */
const ParticleField = ({ 
    count = 5000, 
    color = '#ff6b6b',
    size = 0.05,
    animated = true,
    speed = 1
}) => {
    const particlesRef = useRef();
    const materialRef = useRef();
    
    // Generate random particle positions
    const positions = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const random = createSeededRandom(`particle-field-positions-${count}-${color}`);
        for (let i = 0; i < count * 3; i += 3) {
            // Create a spherical distribution
            const radius = random() * 20 + 5;
            const theta = random() * Math.PI * 2;
            const phi = Math.acos(random() * 2 - 1);
            
            positions[i] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i + 2] = radius * Math.cos(phi);
        }
        return positions;
    }, [count, color]);

    // Generate random colors for gradient effect
    const colors = useMemo(() => {
        const colors = new Float32Array(count * 3);
        const colorObj = new Color(color);
        const random = createSeededRandom(`particle-field-colors-${count}-${color}`);
        
        for (let i = 0; i < count; i++) {
            // Vary color slightly for gradient effect
            const variation = (random() - 0.5) * 0.3;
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

    // Animate particles with performance optimizations
    useFrame((state) => {
        if (!particlesRef.current || !animated) return;
        
        const elapsedTime = state.clock.elapsedTime;
        
        // Gentle rotation (only updates transform matrix, very efficient)
        particlesRef.current.rotation.x = elapsedTime * 0.1 * speed;
        particlesRef.current.rotation.y = elapsedTime * 0.15 * speed;
        
        // Subtle pulsing effect (cheap sin calculation)
        if (materialRef.current) {
            materialRef.current.opacity = 0.6 + Math.sin(elapsedTime * 0.5) * 0.2;
        }
    });

    return (
        <Points ref={particlesRef} positions={positions} colors={colors}>
            <PointMaterial
                ref={materialRef}
                size={size}
                sizeAttenuation={true}
                transparent
                opacity={0.8}
                vertexColors={true}
                depthWrite={false}
                // Performance optimizations
                alphaTest={0.1} // Skip rendering fully transparent pixels
                blending={AdditiveBlending} // Better visual effect with less overhead
            />
        </Points>
    );
};

export default ParticleField;
