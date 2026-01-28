import { render, screen } from '@testing-library/react';
import { usePerformanceGate } from '../hooks/usePerformanceGate';
import GateTest from '../components/GateTest';

// Mock the hook if we were testing valid components using it, 
// but here we want to test the hook's integration via the component,
// OR we can test the hook directly. 
// For simplicity in this environment, we'll test the GateTest component which uses the hook.

describe('Performance Gating System', () => {
    const originalNavigator = { ...window.navigator };
    const originalLocation = { ...window.location };

    beforeEach(() => {
        // Reset mocks
        Object.defineProperty(window, 'navigator', {
            value: { ...originalNavigator, hardwareConcurrency: 8, deviceMemory: 8, connection: { effectiveType: '4g' } },
            writable: true
        });

        Object.defineProperty(window, 'location', {
            value: { ...originalLocation, search: '' },
            writable: true
        });

        Object.defineProperty(window, 'matchMedia', {
            writable: true,
            value: jest.fn().mockImplementation(query => ({
                matches: false,
                media: query,
                onchange: null,
                addListener: jest.fn(), // Deprecated
                removeListener: jest.fn(), // Deprecated
                addEventListener: jest.fn(),
                removeEventListener: jest.fn(),
                dispatchEvent: jest.fn(),
            })),
        });
    });

    test('High-end device defaults to ENABLED', () => {
        render(<GateTest />);
        expect(screen.getByTestId('gate-status')).toHaveTextContent('Heavy Visuals: ENABLED');
    });

    test('Low capability (cores) defaults to DISABLED', () => {
        Object.defineProperty(window, 'navigator', {
            value: { ...window.navigator, hardwareConcurrency: 2 },
            writable: true
        });
        render(<GateTest />);
        expect(screen.getByTestId('gate-status')).toHaveTextContent('Heavy Visuals: DISABLED');
    });

    test('URL override force low', () => {
        Object.defineProperty(window, 'location', {
            value: { ...window.location, search: '?e2eForceCapability=low' },
            writable: true
        });
        render(<GateTest />);
        expect(screen.getByTestId('gate-status')).toHaveTextContent('Heavy Visuals: DISABLED');
    });

    test('URL override force high', () => {
        // Set device to low first
        Object.defineProperty(window, 'navigator', {
            value: { ...window.navigator, hardwareConcurrency: 2 },
            writable: true
        });
        // Force high via URL
        Object.defineProperty(window, 'location', {
            value: { ...window.location, search: '?e2eForceCapability=high' },
            writable: true
        });
        render(<GateTest />);
        expect(screen.getByTestId('gate-status')).toHaveTextContent('Heavy Visuals: ENABLED');
    });

    test('Prefers reduced motion disables visuals', () => {
        window.matchMedia.mockImplementation(query => ({
            matches: query === '(prefers-reduced-motion: reduce)',
            media: query,
            onchange: null,
            addListener: jest.fn(),
            removeListener: jest.fn(),
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
            dispatchEvent: jest.fn(),
        }));

        render(<GateTest />);
        expect(screen.getByTestId('gate-status')).toHaveTextContent('Heavy Visuals: DISABLED');
    });
});
