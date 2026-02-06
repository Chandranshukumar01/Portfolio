import React from 'react';
import { motion } from 'framer-motion';
import OptimizedImage from './OptimizedImage';
import useAnimationPreference from '../hooks/useAnimationPreference';

/**
 * Marquee - Premium scrolling text banner
 * Creates infinite horizontal scrolling text effect
 */
const Marquee = ({
    children,
    speed = 20, // seconds for one cycle
    direction = 'left', // left or right
    pauseOnHover = true,
    gradient = true,
    className = '',
}) => {
    const animationDirection = direction === 'left' ? '-50%' : '50%';

    // Use centralized animation preference hook
    const { shouldAnimate } = useAnimationPreference();

    return (
        <div
            className={`marquee-wrapper overflow-hidden relative ${className}`}
            style={{
                maskImage: gradient
                    ? 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
                    : undefined,
                WebkitMaskImage: gradient
                    ? 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
                    : undefined,
            }}
        >
            <motion.div
                className="marquee-track flex whitespace-nowrap"
                animate={!shouldAnimate ? {} : { x: [0, animationDirection] }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: 'loop',
                        duration: speed,
                        ease: 'linear',
                    },
                }}
                whileHover={pauseOnHover ? { animationPlayState: 'paused' } : undefined}
                whileFocus={pauseOnHover ? { animationPlayState: 'paused' } : undefined} // Pause on keyboard focus
                style={pauseOnHover ? { '--play-state': 'running', willChange: 'transform' } : { willChange: 'transform' }}
                tabIndex={0} // Make focusable
                role="region"
                aria-label="Scrolling text marquee"
            >
                {/* Double content for seamless loop */}
                <div className="flex shrink-0">{children}</div>
                <div className="flex shrink-0">{children}</div>
            </motion.div>
        </div>
    );
};

/**
 * MarqueeItem - Single item in the marquee
 */
export const MarqueeItem = ({ children, className = '' }) => (
    <div className={`marquee-item px-4 md:px-8 ${className}`}>
        {children}
    </div>
);

/**
 * TechMarquee - Pre-styled tech stack marquee
 */
export const TechMarquee = ({ techs = [], className = '' }) => (
    <Marquee speed={30} className={className}>
        {techs.map((tech, index) => (
            <MarqueeItem key={index}>
                <div className="flex items-center gap-3 py-4">
                    {tech.icon && <span className="text-2xl">{tech.icon}</span>}
                    <span className="text-xl font-medium text-slate-600 dark:text-slate-300">
                        {tech.name}
                    </span>
                    <span className="text-slate-400 dark:text-slate-600 mx-4">•</span>
                </div>
            </MarqueeItem>
        ))}
    </Marquee>
);

/**
 * LogoMarquee - Pre-styled company logo marquee
 */
export const LogoMarquee = ({ logos = [], className = '' }) => (
    <Marquee speed={40} className={`py-8 ${className}`}>
        {logos.map((logo, index) => (
            <MarqueeItem key={index}>
                <div className="flex items-center justify-center w-32 h-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    {typeof logo === 'string' ? (
                        <OptimizedImage src={logo} alt="" className="max-h-full max-w-full object-contain" width={128} height={64} />
                    ) : (
                        logo
                    )}
                </div>
            </MarqueeItem>
        ))}
    </Marquee>
);

/**
 * TextMarquee - Large text marquee for hero sections
 */
export const TextMarquee = ({
    text,
    fontSize = 'text-6xl md:text-8xl',
    className = ''
}) => (
    <Marquee speed={25} gradient={false} className={className}>
        <MarqueeItem>
            <span className={`${fontSize} font-bold text-slate-200/10 dark:text-slate-800/30 select-none`}>
                {text}
            </span>
        </MarqueeItem>
        <MarqueeItem>
            <span className={`${fontSize} font-bold text-slate-200/10 dark:text-slate-800/30 select-none`}>
                •
            </span>
        </MarqueeItem>
        <MarqueeItem>
            <span className={`${fontSize} font-bold text-slate-200/10 dark:text-slate-800/30 select-none`}>
                {text}
            </span>
        </MarqueeItem>
        <MarqueeItem>
            <span className={`${fontSize} font-bold text-slate-200/10 dark:text-slate-800/30 select-none`}>
                •
            </span>
        </MarqueeItem>
    </Marquee>
);

Marquee.displayName = 'Marquee';
MarqueeItem.displayName = 'MarqueeItem';
TechMarquee.displayName = 'TechMarquee';
LogoMarquee.displayName = 'LogoMarquee';
TextMarquee.displayName = 'TextMarquee';

import ErrorBoundary from './ErrorBoundary';

const MarqueeWithBoundary = (props) => (
    <ErrorBoundary>
        <Marquee {...props} />
    </ErrorBoundary>
);

export default React.memo(MarqueeWithBoundary);
