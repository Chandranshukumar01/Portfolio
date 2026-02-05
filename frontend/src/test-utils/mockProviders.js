import React from 'react';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';

// Common Mocks
export const mockMatchMedia = (matches = false) => {
    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation(query => ({
            matches,
            media: query,
            onchange: null,
            addListener: jest.fn(), // Deprecated
            removeListener: jest.fn(), // Deprecated
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
            dispatchEvent: jest.fn(),
        })),
    });
};

export const mockIntersectionObserver = () => {
    const mock = jest.fn();
    mock.mockReturnValue({
        observe: jest.fn(),
        unobserve: jest.fn(),
        disconnect: jest.fn(),
    });
    window.IntersectionObserver = mock;
};

export const mockResizeObserver = () => {
    const mock = jest.fn();
    mock.mockReturnValue({
        observe: jest.fn(),
        unobserve: jest.fn(),
        disconnect: jest.fn(),
    });
    window.ResizeObserver = mock;
};

// Custom Render with Providers
export const renderWithProviders = (ui, { route = '/' } = {}) => {
    window.history.pushState({}, 'Test page', route);

    return render(
        <BrowserRouter>
            <ThemeProvider>
                {ui}
            </ThemeProvider>
        </BrowserRouter>
    );
};

// Mock Animation Preference Hook for tests
export const mockUseAnimationPreference = (shouldAnimate = true) => {
    return jest.fn(() => ({
        shouldAnimate,
        isLighthouse: false,
        isSaveData: false
    }));
};
