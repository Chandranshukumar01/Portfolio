/* eslint-disable react/no-unknown-property */
import React, { useMemo, useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { skills } from '../../data/mock';
import SkillNode from './SkillNode';
import ConnectionLines from './ConnectionLines';
import Stars from './Stars';
import { COLORS } from './constants';
import FPSMonitor, { useFPS } from '../FPSMonitor';

/**
 * FPSDisplay - Component to display FPS inside Canvas (for useFrame hook)
 */
const FPSDisplay = ({ onFPSUpdate }) => {
    const { fps, averageFps } = useFPS();
    const mountedRef = useRef(true);

    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
        };
    }, []);

    useEffect(() => {
        if (onFPSUpdate && mountedRef.current) {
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

        // Tools & Systems
        Object.entries(skills.tools).forEach(([category, skillList]) => {
            skillList.forEach((skill) => {
                allSkills.push({
                    skill,
                    category,
                    color: COLORS[category] || COLORS.productivity,
                    type: 'tools',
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

export default React.memo(SkillsGalaxyScene);

