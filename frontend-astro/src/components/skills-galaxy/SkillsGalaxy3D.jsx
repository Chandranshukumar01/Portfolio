/* eslint-disable react/no-unknown-property */
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';

// Import 3D scene components (these are already lazy loaded in parent)
import SkillsGalaxyScene from './skills-galaxy/SkillsGalaxyScene';
import ParticleField from '../ParticleField';
import NebulaShader from '../NebulaShader';
import FPSMonitor from '../FPSMonitor';

import { TitleOverlay, Legend, SelectedSkillOverlay, RendererBadge, ControlsHint } from './skills-galaxy/Overlays';

/**
 * SkillsGalaxy3D - The 3D Canvas wrapper with all Three.js dependencies
 * This component is lazy-loaded to avoid bundling Three.js in the main chunk
 */
const SkillsGalaxy3D = ({ 
    enableParticles, 
    handleSkillClick, 
    fpsData, 
    rendererType,
    setFpsData 
}) => {
    return (
        <>
            <TitleOverlay />
            <Legend />
            <SelectedSkillOverlay skill={null} />
            <RendererBadge rendererType={rendererType} />

            <Canvas
                camera={{ position: [0, 0, 10], fov: 60 }}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance',
                }}
                dpr={[1, 2]}
                shadows
                onCreated={({ gl }) => {
                    gl.shadowMap.enabled = true;
                    gl.shadowMap.type = 2;
                }}
            >
                <color attach="background" args={['#020617']} />
                <fog attach="fog" args={['#020617', 10, 30]} />

                <Suspense fallback={null}>
                    {enableParticles && (
                        <NebulaShader
                            position={[0, 0, -5]}
                            intensity={0.4}
                            speed={0.5}
                            color1="#14b8a6"
                            color2="#6366f1"
                        />
                    )}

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

            <Suspense fallback={null}>
                <FPSMonitor fps={fpsData.fps} averageFps={fpsData.averageFps} />
            </Suspense>

            <ControlsHint />
        </>
    );
};

export default SkillsGalaxy3D;
