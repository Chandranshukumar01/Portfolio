import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Briefcase, Layers, Download, Github, Linkedin, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import OptimizedImage from '../components/OptimizedImage';
import { personalInfo, pathwayDescriptions } from '../data/mock';

// Import new premium components
const KineticHero = lazy(() => import('../components/KineticHero'));
const TiltCard = lazy(() => import('../components/TiltCard'));
const TechMarquee = lazy(() => import('../components/Marquee').then((module) => ({ default: module.TechMarquee })));
const GatedLottie = lazy(() => import('../components/GatedLottie'));
const HomeDeferredSections = lazy(() => import('./HomeDeferredSections'));

const TECH_STACK = [
  { name: 'Python', icon: '🐍' },
  { name: 'React', icon: '⚛️' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Machine Learning', icon: '🤖' },
  { name: 'Data Analytics', icon: '📊' },
  { name: 'Go', icon: '🔵' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Docker', icon: '🐋' },
  { name: 'Strategy', icon: '🎯' },
];

const StaticHero = () => {
  const heroName = personalInfo.name.split(' ')[0];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-indigo-50/50 dark:from-slate-900 dark:to-slate-800" />
      <div className="relative z-10 py-20 lg:py-28">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-200 rounded-full">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-teal-700">Open to Opportunities</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                <span className="hero-greeting inline-block">Hi, I&apos;m</span>{' '}
                <span className="hero-name inline-block text-teal-600">{heroName}</span>
              </h1>

              <p className="hero-tagline text-xl md:text-2xl text-slate-600 font-medium">
                {personalInfo.tagline}
              </p>

              <p className="hero-bio text-lg text-slate-500 max-w-xl">
                {personalInfo.bios.integrator}
              </p>

              <div className="hero-buttons flex flex-wrap gap-4 pt-4">
                <Link to="/integrated">
                  <Button size="lg" className="bg-teal-700 hover:bg-teal-800 text-white gap-2">
                    View My Work
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              </div>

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

            <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
                <OptimizedImage
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  priority={true}
                  sizes="(max-width: 768px) 240px, 384px"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [enhancementsReady, setEnhancementsReady] = useState(false);
  const isReactSnap = typeof navigator !== 'undefined' && navigator.userAgent.includes('ReactSnap');

  const pathways = [
    {
      key: 'technical',
      icon: Code2,
      color: 'teal',
      link: '/technical',
      spotlightColor: 'rgba(20, 184, 166, 0.2)',
      metaphor: 'code',
      // Coding/developer animation - LottieFiles CDN
      lottieUrl: 'https://assets10.lottiefiles.com/packages/lf20_w51pcehl.json',
      ...pathwayDescriptions.technical
    },
    {
      key: 'business',
      icon: Briefcase,
      color: 'amber',
      link: '/business',
      spotlightColor: 'rgba(245, 158, 11, 0.2)',
      metaphor: 'scale',
      // Business growth chart animation - LottieFiles CDN
      lottieUrl: 'https://assets3.lottiefiles.com/packages/lf20_kq5rGs.json',
      ...pathwayDescriptions.business
    },
    {
      key: 'integrated',
      icon: Layers,
      color: 'indigo',
      link: '/integrated',
      spotlightColor: 'rgba(99, 102, 241, 0.2)',
      metaphor: 'architecture',
      // Network/connection animation - LottieFiles CDN
      lottieUrl: 'https://assets2.lottiefiles.com/packages/lf20_jtbfg2nb.json',
      ...pathwayDescriptions.integrated
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      teal: {
        bg: 'bg-teal-50',
        border: 'border-teal-200',
        icon: 'bg-teal-100 text-teal-700',
        hover: 'hover:border-teal-400 hover:shadow-teal-100',
        button: 'bg-teal-700 hover:bg-teal-800'
      },
      amber: {
        bg: 'bg-amber-50',
        border: 'border-amber-200',
        icon: 'bg-amber-100 text-amber-700',
        hover: 'hover:border-amber-400 hover:shadow-amber-100',
        button: 'bg-amber-600 hover:bg-amber-700'
      },
      indigo: {
        bg: 'bg-indigo-50',
        border: 'border-indigo-200',
        icon: 'bg-indigo-100 text-indigo-700',
        hover: 'hover:border-indigo-400 hover:shadow-indigo-100',
        button: 'bg-indigo-600 hover:bg-indigo-700'
      }
    };
    return colors[color];
  };

  // Defer motion-heavy enhancements until idle or user interaction
  useEffect(() => {
    if (typeof window === 'undefined' || isReactSnap) return;

    let idleId;
    let timeoutId;
    let enabled = false;
    const minDelay = 2000;
    const startTime = typeof window.performance?.now === 'function'
      ? window.performance.now()
      : Date.now();

    const enableImmediate = () => {
      if (enabled) return;
      enabled = true;
      setEnhancementsReady(true);
    };

    const enableAfterDelay = () => {
      if (enabled) return;
      const now = typeof window.performance?.now === 'function'
        ? window.performance.now()
        : Date.now();
      const elapsed = now - startTime;

      if (elapsed < minDelay) {
        timeoutId = window.setTimeout(enableImmediate, minDelay - elapsed);
        return;
      }

      enableImmediate();
    };

    const userEvents = ['mousedown', 'keydown', 'touchstart'];
    userEvents.forEach((event) => {
      window.addEventListener(event, enableImmediate, { once: true, passive: true });
    });

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(enableAfterDelay, { timeout: minDelay });
    } else {
      timeoutId = window.setTimeout(enableImmediate, minDelay);
    }

    return () => {
      userEvents.forEach((event) => {
        window.removeEventListener(event, enableImmediate);
      });
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [isReactSnap]);

  const techMarqueeFallback = (
    <div className="flex flex-wrap items-center justify-center gap-6 py-4 text-slate-500">
      {TECH_STACK.map((tech) => (
        <span key={tech.name} className="flex items-center gap-2 text-base font-medium">
          <span aria-hidden="true">{tech.icon}</span>
          <span>{tech.name}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div>
      {/* Premium Kinetic Hero Section */}
      {enhancementsReady ? (
        <Suspense fallback={<StaticHero />}>
          <KineticHero />
        </Suspense>
      ) : (
        <StaticHero />
      )}

      {/* Tech Stack Marquee */}
      <div className="py-4 bg-slate-50 border-y border-slate-100 overflow-hidden">
        {enhancementsReady ? (
          <Suspense fallback={techMarqueeFallback}>
            <TechMarquee techs={TECH_STACK} />
          </Suspense>
        ) : (
          techMarqueeFallback
        )}
      </div>

      {/* Three Pathways Section with TiltCard Effects */}
      <section className="py-20 bg-white content-visibility-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Explore My Portfolio
            </h2>
            <p className="text-lg text-slate-300 dark:text-slate-300 max-w-2xl mx-auto">
              Choose a pathway based on what you&apos;re looking for. Each view highlights different aspects of my work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pathways.map(({ key, icon: Icon, color, link, title, subtitle, description, cta, spotlightColor, lottieUrl, metaphor }) => {
              const colorClasses = getColorClasses(color);
              const isHovered = hoveredCard === key;
              const cardBody = (
                <Card className={`h-full border-2 ${colorClasses.border} transition-all duration-300 overflow-hidden`}>
                  <CardContent className="p-6 relative">
                    {/* Lottie Animation Background */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                      {enhancementsReady && isHovered && (
                        <Suspense fallback={null}>
                          <GatedLottie
                            src={lottieUrl}
                            metaphor={metaphor}
                            className="w-full h-full"
                          />
                        </Suspense>
                      )}
                    </div>

                    {/* Icon */}
                    <div className={`relative w-14 h-14 rounded-xl ${colorClasses.icon} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{title}</h3>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">{subtitle}</p>
                    <p className="text-slate-300 dark:text-slate-300 text-sm mb-4">{description}</p>
                    <div className={`inline-flex items-center gap-2 text-sm font-semibold ${color === 'teal' ? 'text-teal-700 dark:text-teal-400' : color === 'amber' ? 'text-amber-700 dark:text-amber-400' : 'text-indigo-700 dark:text-indigo-400'}`}>
                      {cta}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              );

              return (
                <Link
                  key={key}
                  to={link}
                  className="group block"
                  onMouseEnter={() => setHoveredCard(key)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {enhancementsReady ? (
                    <Suspense fallback={cardBody}>
                      <TiltCard
                        tiltAmount={12}
                        glareOpacity={0.1}
                        spotlightColor={spotlightColor}
                        className="h-full"
                      >
                        {cardBody}
                      </TiltCard>
                    </Suspense>
                  ) : (
                    cardBody
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {enhancementsReady && (
        <Suspense fallback={null}>
          <HomeDeferredSections />
        </Suspense>
      )}
    </div>
  );
};

export default Home;