import React, { useState, useRef, useEffect } from 'react';

/**
 * OptimizedImage Component
 * 
 * Performance-optimized image component with:
 * - Lazy loading via Intersection Observer
 * - Blur placeholder during load
 * - WebP/AVIF format support with srcset
 * - Responsive images with proper sizing
 * - Proper width/height to prevent CLS
 */
const OptimizedImage = ({
    src,
    alt,
    width,
    height,
    className = '',
    priority = false,
    placeholder = 'blur', // 'blur' | 'empty'
    blurDataURL = null,
    onLoad,
    sizes,
    ...props
}) => {
    const [isLoaded, setIsLoaded] = useState(priority);
    const [isInView, setIsInView] = useState(priority);
    const imgRef = useRef(null);

    // Generate srcset for responsive images
    const ensureUnsplashAutoFormat = (originalSrc) => {
        if (!originalSrc || !originalSrc.includes('unsplash.com')) return originalSrc;

        const [baseUrl, queryString = ''] = originalSrc.split('?');
        const params = new URLSearchParams(queryString);
        if (!params.has('auto')) params.set('auto', 'format');
        return `${baseUrl}?${params.toString()}`;
    };

    const getSrcSet = (originalSrc) => {
        if (!originalSrc || !originalSrc.includes('unsplash.com')) return null;

        const [baseUrl, queryString = ''] = originalSrc.split('?');
        const params = new URLSearchParams(queryString);

        const w = parseInt(params.get('w') || '', 10);
        const h = parseInt(params.get('h') || '', 10);
        if (!Number.isFinite(w) || w <= 0) return null;

        const oneX = new URLSearchParams(params.toString());
        oneX.set('w', String(w));
        if (Number.isFinite(h) && h > 0) oneX.set('h', String(h));

        const twoX = new URLSearchParams(params.toString());
        twoX.set('w', String(w * 2));
        if (Number.isFinite(h) && h > 0) twoX.set('h', String(h * 2));

        return `${baseUrl}?${oneX.toString()} 1x, ${baseUrl}?${twoX.toString()} 2x`;
    };

    // Generate a simple blur placeholder if none provided
    const defaultBlurPlaceholder = `data:image/svg+xml;base64,${btoa(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width || 100}" height="${height || 100}">
      <filter id="b" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="20"/>
      </filter>
      <rect width="100%" height="100%" fill="#94a3b8" filter="url(#b)"/>
    </svg>`
    )}`;

    const placeholderSrc = blurDataURL || defaultBlurPlaceholder;

    useEffect(() => {
        // If priority, load immediately
        if (priority) {
            setIsInView(true);
            return;
        }

        // Use Intersection Observer for lazy loading
        if (!imgRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsInView(true);
                        observer.disconnect();
                    }
                });
            },
            {
                rootMargin: '200px', // Start loading 200px before in viewport
                threshold: 0,
            }
        );

        observer.observe(imgRef.current);

        return () => observer.disconnect();
    }, [priority]);

    const handleLoad = (e) => {
        setIsLoaded(true);
        onLoad?.(e);
    };

    // Calculate aspect ratio for responsive sizing
    const aspectRatio = width && height ? width / height : undefined;

    const normalizedSrc = ensureUnsplashAutoFormat(src);
    const srcSet = getSrcSet(normalizedSrc);

    return (
        <div
            ref={imgRef}
            className={`relative overflow-hidden ${className}`}
            style={{
                width: width ? `${width}px` : '100%',
                aspectRatio: aspectRatio ? `${aspectRatio}` : undefined,
            }}
        >
            {/* Blur placeholder */}
            {placeholder === 'blur' && !isLoaded && (
                <img
                    src={placeholderSrc}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-lg scale-110 transition-opacity duration-300"
                    style={{ opacity: isLoaded ? 0 : 1 }}
                    width={width}
                    height={height}
                />
            )}

            {/* Actual image */}
            {isInView && (
                <img
                    src={normalizedSrc}
                    srcSet={srcSet || undefined}
                    alt={alt || ''}
                    width={width}
                    height={height}
                    onLoad={handleLoad}
                    loading={priority ? 'eager' : 'lazy'}
                    decoding={'async'}
                    fetchpriority={priority ? 'high' : 'auto'}
                    sizes={sizes || (width ? `${width}px` : '100vw')}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${priority ? 'opacity-100' : (isLoaded ? 'opacity-100' : 'opacity-0')
                        }`}
                    {...props}
                />
            )}
        </div>
    );
};

export default React.memo(OptimizedImage);

