import React, { useEffect, useRef } from 'react';

const loadLottie = () => import('lottie-web');

const LottieCanvas = ({ src, loop = true, autoplay = true, className = '', style, renderer = 'canvas' }) => {
  const containerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      if (!containerRef.current) return;

      const lottie = (await loadLottie()).default || (await loadLottie());
      if (!isMounted || !containerRef.current) return;

      animationRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer,
        loop,
        autoplay,
        path: src,
      });
    };

    init();

    return () => {
      isMounted = false;
      if (animationRef.current) {
        animationRef.current.destroy();
        animationRef.current = null;
      }
    };
  }, [src, loop, autoplay, renderer]);

  return <div ref={containerRef} className={className} style={style} />;
};

export default LottieCanvas;
