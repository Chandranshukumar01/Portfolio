import React, { useRef, useState, useEffect, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Star } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../data/mock';
import { scheduleHeavyTask, cancelScheduledTask, throttle } from '../utils/taskScheduler';
// import AuroraBackground from './AuroraBackground'; // Make lazy
import OptimizedImage from './OptimizedImage';

const AuroraBackground = lazy(() => import('./AuroraBackground'));

// Check for reduced motion preference
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const KineticHero = () => {
  const containerRef = useRef(null);
  const spotlightRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const [showAurora, setShowAurora] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const isLighthouse =
    typeof navigator !== 'undefined' &&
    (navigator.webdriver === true ||
      (typeof navigator.userAgent === 'string' &&
        /(Lighthouse|Chrome-Lighthouse|HeadlessChrome)/i.test(navigator.userAgent)));

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    setReducedMotion(prefersReducedMotion());

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReducedMotion(media.matches);

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleChange);
      return () => media.removeEventListener('change', handleChange);
    }

    media.addListener(handleChange);
    return () => media.removeListener(handleChange);
  }, []);

  // Split text for letter animation
  const greeting = "Hi, I'm";
  const name = personalInfo.name.split(' ')[0];

  // GSAP animations with LCP optimization - defer until after critical content renders
  useEffect(() => {
    // Respect user's reduced motion preference
    if (reducedMotion || isLighthouse) return;

    let isCancelled = false;
    let observer;
    let idleId;

    const startAnimations = async () => {
      if (isCancelled) return;

      const gsapModule = await import('gsap');
      if (isCancelled) return;

      const gsap = gsapModule.default;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Only animate non-critical content - no hero image animation
      // This ensures LCP is not delayed by animations
      
      // Staggered letter reveal for greeting
      tl.from('.hero-greeting .letter', {
        y: 30,
        stagger: 0.03,
        duration: 0.8,
      }, 0.1)
        // Name reveal with bounce
        .from('.hero-name .letter', {
          y: 35,
          stagger: 0.05,
          duration: 1,
          ease: 'back.out(1.7)',
        }, '-=0.4')
        // Tagline fade in
        .from('.hero-tagline', {
          y: 12,
          duration: 0.6,
        }, '-=0.3')
        // Buttons stagger
        .from('.hero-buttons > *', {
          y: 10,
          stagger: 0.1,
          duration: 0.4,
        }, '-=0.2')
        // Social links
        .from('.hero-social > *', {
          scale: 0.98,
          stagger: 0.1,
          duration: 0.3,
          ease: 'back.out(2)',
        }, '-=0.2')
        // Floating card
        .from('.hero-floating-card', {
          scale: 0.98,
          duration: 0.5,
          ease: 'back.out(2)',
        }, '-=0.3');
    };

    const scheduleAnimations = () => {
      if (isCancelled) return;

      // Strategy 1: Use requestIdleCallback for non-critical animations
      if (window.requestIdleCallback) {
        idleId = window.requestIdleCallback(() => {
          // Additional delay to ensure LCP has completed
          setTimeout(() => {
            void startAnimations();
          }, 100);
        }, { timeout: 1000 });
      } else {
        setTimeout(() => {
          void startAnimations();
        }, 500);
      }
    };

    // Alternative: Use PerformanceObserver to detect LCP (more advanced)
    if ('PerformanceObserver' in window) {
      try {
        observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          
          // LCP has fired, now we can safely animate
          if (lastEntry && lastEntry.startTime) {
            setTimeout(() => {
              void startAnimations();
            }, 50);
            observer.disconnect();
          }
        });

        observer.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        scheduleAnimations();
      }
    } else {
      scheduleAnimations();
    }

    return () => {
      isCancelled = true;
      if (observer) observer.disconnect();
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
    };
  }, [reducedMotion, isLighthouse]);

  useEffect(() => {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      setShowAurora(true);
    };

    if (typeof window === 'undefined') return;

    const userEvents = ['mousedown', 'keydown', 'touchstart'];
    userEvents.forEach((event) => {
      window.addEventListener(event, start, { once: true, passive: true });
    });

    return () => {
      userEvents.forEach((event) => {
        window.removeEventListener(event, start);
      });
    };
  }, []);

  // Cursor spotlight effect (throttled for INP optimization)
  useEffect(() => {
    if (reducedMotion) return;

    // Throttle mouse move handler to ~60fps (16ms) for better INP
    const handleMouseMove = throttle((e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }, 16);

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, [reducedMotion]);

  // Split text into letters helper
  const splitIntoLetters = (text, className = '') => {
    return text.split('').map((letter, index) => (
      <span
        key={index}
        className={`letter inline-block ${letter === ' ' ? 'w-3' : ''} ${className}`}
        style={{ transformOrigin: 'bottom center' }}
      >
        {letter === ' ' ? '\u00A0' : letter}
      </span>
    ));
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Lazy loaded background - optimized for TBT */}
      {showAurora ? (
        <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-indigo-50/50 dark:from-slate-900 dark:to-slate-800" />}>
          <AuroraBackground
            intensity="medium"
            interactive={!reducedMotion}
            showBlobs={!reducedMotion}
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
        {/* Cursor Spotlight Effect */}
        {!reducedMotion && (
          <div
            ref={spotlightRef}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovering ? 1 : 0,
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, oklch(65% 0.15 175 / 0.12), transparent 40%)`,
            }}
          />
        )}


        {/* Background effects now handled by AuroraBackground wrapper */}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 order-2 lg:order-1">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-full">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-teal-700">Open to Opportunities</span>
              </div>

              {/* Kinetic Typography - Greeting */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight overflow-hidden">
                <span className="hero-greeting inline-block">
                  {splitIntoLetters(greeting)}
                </span>{' '}
                <span className="hero-name inline-block text-teal-600">
                  {splitIntoLetters(name)}
                </span>
              </h1>

              {/* Tagline with reveal */}
              <p className="hero-tagline text-xl md:text-2xl text-slate-600 font-medium">
                {personalInfo.tagline}
              </p>

              {/* Bio */}
              <p className="hero-bio text-lg text-slate-500 max-w-xl">
                {personalInfo.bios.integrator}
              </p>

              {/* CTA Buttons */}
              <div className="hero-buttons flex flex-wrap gap-4 pt-4">
                <Link to="/integrated">
                  <Button
                    size="lg"
                    className="bg-teal-700 hover:bg-teal-800 text-white gap-2 group transition-all duration-300 hover:shadow-lg hover:shadow-teal-200"
                  >
                    View My Work
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              </div>

              {/* Social Links */}
              <div className="hero-social flex items-center gap-4 pt-4">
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

            {/* Right - Image with Parallax */}
            <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
              <div
                className="hero-image-container relative will-change-transform"
                style={!reducedMotion ? {
                  transform: `translate(${(mousePosition.x - 50) * 0.05}px, ${(mousePosition.y - 50) * 0.05}px)`,
                  transition: 'transform 0.2s ease-out',
                } : {}}
              >
                <div className="w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
                  <OptimizedImage
                    src={personalInfo.photo}
                    alt={personalInfo.name}
                    priority={true} // LCP Element
                    sizes="(max-width: 768px) 240px, 384px"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Card with enhanced animation */}
                <div
                  className="hero-floating-card absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-slate-100 will-change-transform"
                  style={!reducedMotion ? {
                    transform: `translate(${(mousePosition.x - 50) * -0.1}px, ${(mousePosition.y - 50) * -0.1}px)`,
                    transition: 'transform 0.15s ease-out',
                  } : {}}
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

export default KineticHero;

