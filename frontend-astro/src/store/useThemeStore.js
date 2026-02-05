import { useStore } from '@nanostores/react';
import { $theme, toggleTheme, setTheme } from './themeStore';

/**
 * useTheme - Hook for React components to access and update theme.
 * A direct replacement for the legacy useTheme hook from ThemeContext.
 */
export function useTheme() {
    const theme = useStore($theme);
    return { theme, toggleTheme, setTheme };
}
