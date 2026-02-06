import React, { useRef, useState, useEffect, Suspense, lazy } from 'react';
import { ArrowRight, Download, Github, Linkedin, Star } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../data/mock';
// import AuroraBackground from './AuroraBackground'; // Make lazy
import OptimizedImage from './OptimizedImage';
import useAnimationPreference from '../hooks/useAnimationPreference';
import RationaleBlock from './RationaleBlock';

const AuroraBackground = lazy(() => import('./AuroraBackground'));

const KineticHero = () => {
  const containerRef = useRef(null);
  const spotlightRef = useRef(null);
  const imageContainerRef = useRef(null);
  const floatingCardRef = useRef(null);

  const [isHovering, setIsHovering] = useState(false);
  const [showAurora, setShowAurora] = useState(false);

  // Use centralized animation preference hook
  const { shouldAnimate } = useAnimationPreference();

  // Use refs for animation state to avoid re-renders
  const requestRef = useRef(null);
  const mouseRef = useRef({ x: 50, y: 50 });

  const greeting = "Hi, I'm";
  const name = personalInfo.name.split(' ')[0];

  // Defer heavy interactivity (Aurora & Mouse Parallax) until idle
  useEffect(() => {
    if (!shouldAnimate) return;

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => setShowAurora(true));
    } else {
      setTimeout(() => setShowAurora(true), 2000);
    }
  }, [shouldAnimate]);

  // RAF-based mouse tracking (Only attaches AFTER load)
  useEffect(() => {
    if (!shouldAnimate || !containerRef.current || !showAurora) return;

    const updatePosition = () => {
      const { x, y } = mouseRef.current;

      // Update Spotlight
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(600px circle at ${x}% ${y}%, oklch(65% 0.15 175 / 0.12), transparent 40%)`;
      }

      // Update Image Container (Parallax)
      if (imageContainerRef.current) {
        const xOffset = (x - 50) * 0.05;
        const yOffset = (y - 50) * 0.05;
        imageContainerRef.current.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      }

      // Update Floating Card (Parallax - Inverse/Different Speed)
      if (floatingCardRef.current) {
        const xOffset = (x - 50) * -0.1;
        const yOffset = (y - 50) * -0.1;
        floatingCardRef.current.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      }

      requestRef.current = null;
    };

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      mouseRef.current = { x, y };

      if (!requestRef.current) {
        requestRef.current = requestAnimationFrame(updatePosition);
      }
    };

    const container = containerRef.current;
    container.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [shouldAnimate, showAurora]);

  const splitIntoLetters = (text, className = '', baseDelay = 0) => {
    return text.split('').map((letter, index) => (
      <span
        key={index}
        className={`letter inline-block ${letter === ' ' ? 'w-3' : ''} ${className} animate-fly-up`}
        style={{
          transformOrigin: 'bottom center',
          animationDelay: `${baseDelay + (index * 0.05)}s`
        }}
      >
        {letter === ' ' ? '\u00A0' : letter}
      </span>
    ));
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {showAurora ? (
        <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-indigo-50/50 dark:from-slate-900 dark:to-slate-800" />}>
          <AuroraBackground
            intensity="medium"
            interactive={shouldAnimate}
            showBlobs={shouldAnimate}
            className="absolute inset-0 w-full h-full z-0"
          />
        </Suspense>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-indigo-50/50 dark:from-slate-900 dark:to-slate-800" />
      )}

      <section
        ref={containerRef}
        className="relative z-10 py-20 lg:py-28"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {shouldAnimate && (
          <div
            ref={spotlightRef}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovering ? 1 : 0,
              // Initial background fallback
              background: 'radial-gradient(600px circle at 50% 50%, oklch(65% 0.15 175 / 0.12), transparent 40%)',
            }}
          />
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-full">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-teal-700">Open to Opportunities</span>
              </div>

              <RationaleBlock
                title="Deferred Shader Strategy"
                rationale="Non-critical visual Shaders are deferred until the main thread is idle or 2s has elapsed. This prevents animation-heavy assets from blocking First Contentful Paint (FCP) and Time to Interactive (TTI)."
                metric="TTI < 1.5s (Target)"
                businessImpact="8% Conversion Lift (CWV Projection)"
                className="mb-2"
              />

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight overflow-hidden">
                <span className="hero-greeting inline-block">
                  {splitIntoLetters(greeting, '', 0.1)}
                </span>{' '}
                <span className="hero-name inline-block text-teal-600 dark:text-teal-400">
                  {splitIntoLetters(name, '', 0.4)}
                </span>
              </h1>

              <p className="hero-tagline text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-medium animate-fly-up delay-300">
                {personalInfo.tagline}
              </p>

              <p className="hero-bio text-lg text-slate-500 dark:text-slate-400 max-w-xl animate-fly-up delay-400">
                {personalInfo.bios.integrator}
              </p>

              <div className="hero-buttons flex flex-wrap gap-4 pt-4 animate-fly-up delay-500">
                <a href="/integrated">
                  <Button
                    size="lg"
                    className="bg-teal-700 hover:bg-teal-800 text-white gap-2 group transition-all duration-300 hover:shadow-lg hover:shadow-teal-200"
                  >
                    View My Work
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <a href="/resume.pdf" download>
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all duration-300"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </Button>
                </a>
              </div>

              <div className="hero-social flex items-center gap-4 pt-4 animate-fly-up delay-600">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 hover:scale-110 transition-all duration-200"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5 text-slate-700" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 hover:scale-110 transition-all duration-200"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5 text-slate-700" />
                </a>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end order-1 lg:order-2 animate-fly-up delay-200">
              <div
                ref={imageContainerRef}
                className="hero-image-container relative will-change-transform"
                style={{
                  transition: shouldAnimate && showAurora ? 'transform 0.2s ease-out' : 'none'
                }}
              >
                <div className="w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
                  <OptimizedImage
                    src={personalInfo.photo}
                    alt={personalInfo.name}
                    priority={true}
                    sizes="(max-width: 768px) 240px, 384px"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  ref={floatingCardRef}
                  className="hero-floating-card absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-slate-100 will-change-transform"
                  style={{
                    transition: shouldAnimate ? 'transform 0.15s ease-out' : 'none'
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">CSE + MBA</p>
                      <p className="text-sm text-slate-500">Dual Degree</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

KineticHero.displayName = 'KineticHero';

export default React.memo(KineticHero);
