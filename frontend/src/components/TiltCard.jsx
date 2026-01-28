import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { throttle } from '../utils/taskScheduler';

// Check for reduced motion preference
const prefersReducedMotion = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * TiltCard - A premium card component with 3D tilt and spotlight effects
 * Inspired by Aceternity UI and Magic UI
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {number} props.tiltAmount - Max tilt angle in degrees (default: 15)
 * @param {number} props.glareOpacity - Glare overlay opacity (default: 0.15)
 * @param {string} props.spotlightColor - Spotlight gradient color (default: 'rgba(20, 184, 166, 0.15)')
 * @param {boolean} props.showGlare - Whether to show glare effect (default: true)
 * @param {boolean} props.showSpotlight - Whether to show spotlight border (default: true)
 */
const TiltCard = ({
    children,
    className = '',
    tiltAmount = 15,
    glareOpacity = 0.15,
    spotlightColor = 'rgba(20, 184, 166, 0.15)',
    showGlare = true,
    showSpotlight = true,
    ...props
}) => {
    const cardRef = useRef(null);
    const [transform, setTransform] = useState({
        rotateX: 0,
        rotateY: 0,
        scale: 1,
    });
    const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
    const [spotlightPosition, setSpotlightPosition] = useState({ x: 50, y: 50 });
    const [isHovering, setIsHovering] = useState(false);

    const reducedMotion = prefersReducedMotion();

    // Throttled mouse move handler for better INP (60fps = 16ms)
    const handleMouseMove = throttle((e) => {
        if (reducedMotion || !cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();

        // Calculate mouse position relative to center (-0.5 to 0.5)
        const mouseX = (e.clientX - rect.left) / rect.width;
        const mouseY = (e.clientY - rect.top) / rect.height;

        // Calculate rotation (inverted for natural feel)
        const rotateY = (mouseX - 0.5) * tiltAmount;
        const rotateX = (0.5 - mouseY) * tiltAmount;

        setTransform({
            rotateX,
            rotateY,
            scale: 1.02,
        });

        // Glare follows cursor
        setGlarePosition({
            x: mouseX * 100,
            y: mouseY * 100,
        });

        // Spotlight position
        setSpotlightPosition({
            x: mouseX * 100,
            y: mouseY * 100,
        });
    }, 16);

    const handleMouseEnter = () => {
        setIsHovering(true);
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        setTransform({
            rotateX: 0,
            rotateY: 0,
            scale: 1,
        });
    };

    const cardStyle = reducedMotion ? {} : {
        transform: `
      perspective(1000px)
      rotateX(${transform.rotateX}deg)
      rotateY(${transform.rotateY}deg)
      scale(${transform.scale})
    `,
        transition: isHovering
            ? 'transform 0.1s ease-out'
            : 'transform 0.4s ease-out',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
    };

    const glareStyle = {
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        opacity: isHovering ? glareOpacity : 0,
        background: `
      radial-gradient(
        circle at ${glarePosition.x}% ${glarePosition.y}%,
        rgba(255, 255, 255, 0.8) 0%,
        rgba(255, 255, 255, 0.4) 20%,
        transparent 50%
      )
    `,
        transition: 'opacity 0.3s ease-out',
        pointerEvents: 'none',
        zIndex: 10,
    };

    const spotlightStyle = {
        position: 'absolute',
        inset: -1,
        borderRadius: 'inherit',
        opacity: isHovering ? 1 : 0,
        background: `
      radial-gradient(
        400px circle at ${spotlightPosition.x}% ${spotlightPosition.y}%,
        ${spotlightColor},
        transparent 40%
      )
    `,
        transition: 'opacity 0.3s ease-out',
        pointerEvents: 'none',
        zIndex: -1,
    };

    // Enhanced hover variants with spring physics and improved micro-interactions
    const hoverVariants = {
        hover: {
            scale: 1.02,
            rotateY: transform.rotateY,
            rotateX: transform.rotateX,
            boxShadow: "0 20px 40px rgba(0,0,0,0.15), 0 0 0 1px rgba(20, 184, 166, 0.1)",
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 20
            }
        },
        rest: {
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 20
            }
        }
    };

    return (
        <motion.div
            ref={cardRef}
            className={`relative ${className}`}
            style={reducedMotion ? {} : { perspective: '1000px', transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            variants={reducedMotion ? {} : hoverVariants}
            initial="rest"
            animate={isHovering ? "hover" : "rest"}
            {...props}
        >
            {/* Spotlight Border Effect */}
            {showSpotlight && !reducedMotion && (
                <div style={spotlightStyle} />
            )}

            {/* Card Content */}
            <div className="relative z-[1]">
                {children}
            </div>

            {/* Glare Overlay */}
            {showGlare && !reducedMotion && (
                <motion.div 
                    style={glareStyle}
                    animate={{
                        opacity: isHovering ? glareOpacity : 0,
                    }}
                    transition={{ duration: 0.3 }}
                />
            )}
        </motion.div>
    );
};

/**
 * SpotlightBorder - A standalone spotlight border component
 * Can wrap any element to add the spotlight border effect
 */
export const SpotlightBorder = ({
    children,
    className = '',
    color = 'rgba(20, 184, 166, 0.4)',
    size = 400,
    ...props
}) => {
    const containerRef = useRef(null);
    const [position, setPosition] = useState({ x: 50, y: 50 });
    const [isHovering, setIsHovering] = useState(false);
    const reducedMotion = prefersReducedMotion();

    const handleMouseMove = (e) => {
        if (reducedMotion || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setPosition({ x, y });
    };

    const borderStyle = {
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        padding: '1px',
        background: `
      radial-gradient(
        ${size}px circle at ${position.x}% ${position.y}%,
        ${color},
        transparent 40%
      )
    `,
        opacity: isHovering ? 1 : 0,
        transition: 'opacity 0.3s ease-out',
        pointerEvents: 'none',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
    };

    return (
        <div
            ref={containerRef}
            className={`relative ${className}`}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            {...props}
        >
            {/* Spotlight Border */}
            {!reducedMotion && <div style={borderStyle} />}

            {children}
        </div>
    );
};

export default TiltCard;
