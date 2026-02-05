/**
 * useLenis - Smooth scroll hook (wrapper around LenisContext)
 * 
 * @deprecated Use LenisContext directly for new code:
 * import { useLenisContext, useLenisScroll } from '../context/LenisContext';
 * 
 * This file is kept for backwards compatibility.
 */
import { useLenisContext, useLenisScroll } from '../context/LenisContext';

/**
 * useLenis - Initialize Lenis smooth scroll
 * @returns {Object} - Object with lenis instance ref
 * @deprecated Use LenisProvider in App.js instead
 */
export const useLenis = () => {
    // LenisProvider now handles initialization at app level
    // This hook returns the context for backwards compatibility
    const { lenis } = useLenisContext();
    return { current: lenis };
};

/**
 * useLenisScroll - Hook to programmatically scroll
 * @returns {Function} scrollTo function
 */
export { useLenisScroll };

export default useLenis;
