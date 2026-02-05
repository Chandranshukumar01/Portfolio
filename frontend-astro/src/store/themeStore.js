import { atom, onMount } from 'nanostores';

// The theme atom holds the current theme state ('light' or 'dark')
export const $theme = atom('light');

// Function to toggle the theme
export function toggleTheme() {
    $theme.set($theme.get() === 'light' ? 'dark' : 'light');
}

// Function to set the theme explicitly
export function setTheme(newTheme) {
    $theme.set(newTheme);
}

// Logic to run on store initialization (client-side only)
onMount($theme, () => {
    if (typeof window === 'undefined') return;

    // 1. Check localStorage for saved preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
        $theme.set(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // 2. Check system preference
        $theme.set('dark');
    }

    // Apply theme to document
    const applyTheme = (theme) => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
            root.style.colorScheme = 'dark';
        } else {
            root.classList.remove('dark');
            root.style.colorScheme = 'light';
        }
        localStorage.setItem('portfolio-theme', theme);
    };

    // Apply initial theme
    applyTheme($theme.get());

    // Subscribe to changes to keep DOM in sync
    const unsubscribe = $theme.subscribe(applyTheme);

    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (!savedTheme) {
            $theme.set(e.matches ? 'dark' : 'light');
        }
    };
    mediaQuery.addEventListener('change', handleChange);

    return () => {
        unsubscribe();
        mediaQuery.removeEventListener('change', handleChange);
    };
});
