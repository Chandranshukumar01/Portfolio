import React, { createContext, useContext, useState, useEffect } from 'react';

// Theme context for global theme state
const ThemeContext = createContext(undefined);

/**
 * ThemeProvider - Provides theme switching functionality
 * Supports light/dark modes with system preference detection
 */
export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState('light');
    const [initialized, setInitialized] = useState(false);
    const isReactSnap = typeof navigator !== 'undefined' && navigator.userAgent.includes('ReactSnap');

    useEffect(() => {
        if (typeof window === 'undefined') return;

        if (isReactSnap) {
            setThemeState('light');
            setInitialized(true);
            return;
        }

        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme === 'light' || savedTheme === 'dark') {
            setThemeState(savedTheme);
            setInitialized(true);
            return;
        }

        if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setThemeState('dark');
        } else {
            setThemeState('light');
        }

        setInitialized(true);
    }, [isReactSnap]);

    // Apply theme to document
    useEffect(() => {
        if (!initialized) return;
        if (isReactSnap) return;
        const root = document.documentElement;

        if (theme === 'dark') {
            root.classList.add('dark');
            root.style.colorScheme = 'dark';
        } else {
            root.classList.remove('dark');
            root.style.colorScheme = 'light';
        }

        // Save preference
        localStorage.setItem('portfolio-theme', theme);
    }, [theme, initialized, isReactSnap]);

    // Listen for system preference changes
    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
        if (isReactSnap) return;
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const handleChange = (e) => {
            // Only auto-switch if user hasn't explicitly set a preference
            const savedTheme = localStorage.getItem('portfolio-theme');
            if (!savedTheme) {
                setThemeState(e.matches ? 'dark' : 'light');
            }
        };

        if (typeof mediaQuery.addEventListener === 'function') {
            mediaQuery.addEventListener('change', handleChange);
            return () => mediaQuery.removeEventListener('change', handleChange);
        }

        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
    }, [isReactSnap]);

    const setTheme = (newTheme) => {
        setThemeState(newTheme);
    };

    const toggleTheme = () => {
        setThemeState(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

/**
 * useTheme - Hook to access theme context
 */
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export default ThemeProvider;
