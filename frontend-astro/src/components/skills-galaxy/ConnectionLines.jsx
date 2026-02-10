/* eslint-disable react/no-unknown-property */
import React, { useRef, useMemo } from 'react';
import { createSeededRandom } from '../../utils/seededRandom';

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

export default ConnectionLines;
