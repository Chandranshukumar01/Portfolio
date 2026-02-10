import React, { useState, useMemo, useRef, useEffect } from 'react';

/**
 * OptimizedImage Component
 * 
 * Performance-optimized image component with:
 * - Native lazy loading via loading="lazy"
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
    const [hasError, setHasError] = useState(false);
    const imgRef = useRef(null);

    // Fix for hydration mismatch with cached images
    useEffect(() => {
        if (imgRef.current && imgRef.current.complete) {
            handleLoad();
        }
    }, []);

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

    // SSR-safe blur placeholder generation
    const placeholderSrc = useMemo(() => {
        if (blurDataURL) return blurDataURL;

        // Only generate if we're in browser environment
        if (typeof window === 'undefined' || typeof btoa === 'undefined') {
            return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>';
        }

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width || 100}" height="${height || 100}">
      <filter id="b" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="20"/>
      </filter>
      <rect width="100%" height="100%" fill="#94a3b8" filter="url(#b)"/>
    </svg>`;

        try {
            return `data:image/svg+xml;base64,${btoa(svg)}`;
        } catch {
            return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>';
        }
    }, [blurDataURL, width, height]);

    const handleLoad = (e) => {
        setIsLoaded(true);
        setHasError(false);
        onLoad?.(e);
    };

    const handleError = () => {
        setHasError(true);
        setIsLoaded(true);
    };

    // Calculate aspect ratio for responsive sizing
    const aspectRatio = width && height ? width / height : undefined;

    const normalizedSrc = ensureUnsplashAutoFormat(src);
    const srcSet = getSrcSet(normalizedSrc);

    return (
        <div
            className={`relative overflow-hidden ${className}`}
            style={{
                width: width ? `${width}px` : '100%',
                aspectRatio: aspectRatio ? `${aspectRatio}` : undefined,
            }}
        >
            {/* Blur placeholder */}
            {placeholder === 'blur' && (
                <img
                    src={placeholderSrc}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-lg scale-110 transition-opacity duration-300"
                    style={{ opacity: isLoaded ? 0 : 1 }}
                    width={width}
                    height={height}
                    suppressHydrationWarning
                />
            )}

            {/* Actual image or error fallback */}
            {hasError ? (
                <div
                    className="w-full h-full flex items-center justify-center bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500"
                    role="img"
                    aria-label={alt || 'Image unavailable'}
                >
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            ) : (
                <img
                    src={normalizedSrc}
                    srcSet={srcSet || undefined}
                    alt={alt || 'Image'}
                    width={width}
                    height={height}
                    ref={imgRef}
                    onLoad={handleLoad}
                    onError={handleError}
                    loading={priority ? 'eager' : 'lazy'}
                    decoding={'async'}
                    fetchPriority={priority ? 'high' : 'auto'}
                    sizes={sizes || (width ? `${width}px` : '100vw')}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${priority ? 'opacity-100' : (isLoaded ? 'opacity-100' : 'opacity-0')
                        }`}
                    suppressHydrationWarning
                    {...props}
                />
            )}
        </div>
    );
};

export default React.memo(OptimizedImage);

