import { atom, onMount } from 'nanostores';

/**
 * fastScanMode store - Manages the 'High Density / No Animation' state.
 * When true, global styles and components should minimize visual weight.
 */
export const $fastScanMode = atom(false);

/**
 * Toggle Fast Scan Mode persistence
 */
export function toggleFastScan() {
    $fastScanMode.set(!$fastScanMode.get());
}

// Client-side initialization for persistence
onMount($fastScanMode, () => {
    if (typeof window === 'undefined') return;

    const saved = localStorage.getItem('portfolio-fast-scan');
    if (saved === 'true') {
        $fastScanMode.set(true);
    }

    // Subscribe to changes
    const unsubscribe = $fastScanMode.subscribe((value) => {
        localStorage.setItem('portfolio-fast-scan', String(value));

        // Apply class to document for global CSS overrides
        if (value) {
            document.documentElement.setAttribute('data-fast-scan', 'true');
            // Force reduced motion for accessibility and performance
            document.documentElement.style.setProperty('--reduced-motion', '1');
        } else {
            document.documentElement.removeAttribute('data-fast-scan');
            document.documentElement.style.setProperty('--reduced-motion', '0');
        }
    });

    return () => {
        unsubscribe();
    };
});
