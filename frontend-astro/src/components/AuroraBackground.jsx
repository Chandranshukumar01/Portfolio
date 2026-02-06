import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * AuroraBackground - Premium animated aurora effect
 * Inspired by northern lights with smooth GSAP-style animations
 */
const AuroraBackground = ({
    children,
    className = '',
    intensity = 'medium', // low, medium, high
    interactive = true,
    showBlobs = true
}) => {
    const containerRef = useRef(null);
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    // Smooth spring following
    const springConfig = { damping: 30, stiffness: 100 };
    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);

    // Transform mouse position to gradient positions
    const gradient1X = useTransform(smoothX, [0, 1], ['10%', '30%']);
    const gradient1Y = useTransform(smoothY, [0, 1], ['20%', '40%']);
    const gradient2X = useTransform(smoothX, [0, 1], ['70%', '90%']);
    const gradient2Y = useTransform(smoothY, [0, 1], ['60%', '80%']);

    // Check for reduced motion
    // Check for reduced motion (Client-side only to prevent hydration mismatch)
    const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            setPrefersReducedMotion(mediaQuery.matches);

            const handler = (e) => setPrefersReducedMotion(e.matches);
            mediaQuery.addEventListener('change', handler);
            return () => mediaQuery.removeEventListener('change', handler);
        }
    }, []);

    useEffect(() => {
        if (!interactive || !containerRef.current || prefersReducedMotion) return;

        // Capture ref value to use in cleanup
        const container = containerRef.current;

        const handleMouseMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            mouseX.set(x);
            mouseY.set(y);
        };

        container.addEventListener('mousemove', handleMouseMove);
        return () => {
            container.removeEventListener('mousemove', handleMouseMove);
        };
    }, [interactive, mouseX, mouseY, prefersReducedMotion]);

    // Force strict static mode if reduced motion
    if (prefersReducedMotion) {
        return (
            <div className={`aurora-container relative overflow-hidden ${className} bg-slate-900`}>
                <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 to-indigo-900/20" />
                <div className="relative z-10">{children}</div>
            </div>
        );
    }

    // Intensity settings
    const intensityMap = {
        low: { opacity: 0.15, blur: 80 },
        medium: { opacity: 0.25, blur: 100 },
        high: { opacity: 0.35, blur: 120 },
    };

    const settings = intensityMap[intensity] || intensityMap.medium;

    return (
        <div
            ref={containerRef}
            className={`aurora-container relative overflow-hidden ${className}`}
            style={{ isolation: 'isolate' }}
        >
            {/* Aurora layers */}
            <div className="aurora-layer absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                {/* Primary teal aurora */}
                <motion.div
                    className="absolute rounded-full"
                    style={{
                        width: '60vmax',
                        height: '60vmax',
                        left: gradient1X,
                        top: gradient1Y,
                        transform: 'translate(-50%, -50%)',
                        background: 'radial-gradient(circle, oklch(65% 0.15 175 / var(--opacity)) 0%, transparent 70%)',
                        '--opacity': settings.opacity,
                        filter: `blur(${settings.blur}px)`,
                        willChange: 'transform' // Performance optimization
                    }}
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 20, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />

                {/* Secondary indigo aurora */}
                <motion.div
                    className="absolute rounded-full"
                    style={{
                        width: '50vmax',
                        height: '50vmax',
                        left: gradient2X,
                        top: gradient2Y,
                        transform: 'translate(-50%, -50%)',
                        background: 'radial-gradient(circle, oklch(55% 0.18 280 / var(--opacity)) 0%, transparent 70%)',
                        '--opacity': settings.opacity,
                        filter: `blur(${settings.blur}px)`,
                        willChange: 'transform' // Performance optimization
                    }}
                    animate={{
                        scale: [1, 1.15, 1],
                        rotate: [0, -15, 0],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 2,
                    }}
                />

                {/* Accent amber aurora */}
                <motion.div
                    className="absolute rounded-full"
                    style={{
                        width: '40vmax',
                        height: '40vmax',
                        left: '50%',
                        top: '60%',
                        transform: 'translate(-50%, -50%)',
                        background: 'radial-gradient(circle, oklch(72% 0.16 80 / calc(var(--opacity) * 0.5)) 0%, transparent 60%)',
                        '--opacity': settings.opacity,
                        filter: `blur(${settings.blur * 1.2}px)`,
                        willChange: 'transform' // Performance optimization
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 5,
                    }}
                />
            </div>

            {/* Morphing blobs */}
            {showBlobs && (
                <div className="blob-layer absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
                    <motion.div
                        className="absolute w-96 h-96 blob"
                        style={{
                            left: '20%',
                            top: '30%',
                            background: 'oklch(60% 0.12 175 / 0.1)',
                            filter: 'blur(40px)',
                        }}
                        animate={{
                            borderRadius: [
                                '60% 40% 30% 70% / 60% 30% 70% 40%',
                                '30% 60% 70% 40% / 50% 60% 30% 60%',
                                '60% 40% 30% 70% / 60% 30% 70% 40%',
                            ],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                    <motion.div
                        className="absolute w-80 h-80 blob"
                        style={{
                            right: '15%',
                            bottom: '20%',
                            background: 'oklch(55% 0.15 280 / 0.1)',
                            filter: 'blur(50px)',
                        }}
                        animate={{
                            borderRadius: [
                                '40% 60% 70% 30% / 40% 70% 30% 60%',
                                '70% 30% 30% 70% / 60% 40% 60% 40%',
                                '40% 60% 70% 30% / 40% 70% 30% 60%',
                            ],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 3,
                        }}
                    />
                </div>
            )}

            {/* Content */}
            <div className="aurora-content relative" style={{ zIndex: 10 }}>
                {children}
            </div>
        </div>
    );
};

/**
 * MeshGradient - CSS mesh gradient background
 */
export const MeshGradient = ({ className = '' }) => (
    <div
        className={`mesh-gradient absolute inset-0 pointer-events-none ${className}`}
        style={{
            background: `
        radial-gradient(at 20% 20%, oklch(70% 0.12 180 / 0.3) 0%, transparent 50%),
        radial-gradient(at 80% 30%, oklch(60% 0.15 280 / 0.25) 0%, transparent 50%),
        radial-gradient(at 40% 80%, oklch(72% 0.14 85 / 0.2) 0%, transparent 50%),
        radial-gradient(at 70% 70%, oklch(55% 0.12 200 / 0.2) 0%, transparent 40%)
      `,
        }}
    />
);

/**
 * NeonGlow - Neon glow effect for text or elements
 */
export const NeonGlow = ({ children, color = 'teal', className = '' }) => {
    const glowColors = {
        teal: 'oklch(65% 0.15 175)',
        indigo: 'oklch(55% 0.18 280)',
        amber: 'oklch(72% 0.18 70)',
    };

    const glowColor = glowColors[color] || glowColors.teal;

    return (
        <div
            className={`neon-glow ${className}`}
            style={{
                textShadow: `
          0 0 10px ${glowColor},
          0 0 20px ${glowColor},
          0 0 40px ${glowColor},
          0 0 80px ${glowColor}
        `,
            }}
        >
            {children}
        </div>
    );
};

export default AuroraBackground;
