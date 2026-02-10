/* eslint-disable react/no-unknown-property */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { createSeededRandom } from '../../utils/seededRandom';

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

Stars.displayName = 'Stars';

export default React.memo(Stars);
