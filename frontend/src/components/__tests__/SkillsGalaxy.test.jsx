import { render, screen } from '@testing-library/react';
import { renderWithProviders } from '../../utils/testUtils';
import SkillsGalaxy from '../SkillsGalaxy';

// Mock ThemeContext to avoid window.matchMedia dependency in tests
jest.mock('../../context/ThemeContext', () => {
  const React = require('react');
  const ThemeContext = React.createContext({
    theme: 'light',
    setTheme: () => {},
    toggleTheme: () => {},
  });

  const ThemeProvider = ({ children }) => (
    <ThemeContext.Provider value={{ theme: 'light', setTheme: () => {}, toggleTheme: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );

  const useTheme = () => React.useContext(ThemeContext);

  return {
    __esModule: true,
    default: ThemeProvider,
    ThemeProvider,
    useTheme,
  };
});

// Mock usePerformanceGate
jest.mock('../../hooks/usePerformanceGate', () => ({
  usePerformanceGate: jest.fn(() => ({ meetsThreshold: true, isLoading: false, systemMetrics: null }))
}));

// Mock Three.js and React Three Fiber
jest.mock('@react-three/fiber', () => ({
  Canvas: ({ children }) => <div data-testid="canvas">{children}</div>,
  useFrame: () => {}
}));

jest.mock('@react-three/drei', () => ({
  OrbitControls: () => <div data-testid="orbit-controls" />,
  Text: () => <div data-testid="text" />,
  Html: () => <div data-testid="html" />
}));

jest.mock('@react-three/drei/core/OrbitControls', () => ({
  OrbitControls: () => <div data-testid="orbit-controls" />
}));

jest.mock('three/examples/jsm/controls/OrbitControls', () => ({
  OrbitControls: class {
    constructor() {}
    dispose() {}
    update() {}
    set enableDamping(value) {}
  }
}));

jest.mock('@react-three/drei/core/Text', () => ({
  Text: () => <div data-testid="text" />
}));

jest.mock('@react-three/drei/web/Html', () => ({
  Html: () => <div data-testid="html" />
}));

jest.mock('../ParticleField', () => ({
  __esModule: true,
  default: () => <div data-testid="particle-field" />
}));

describe('SkillsGalaxy', () => {
  it('renders fallback UI when performance gate is false', () => {
    const { usePerformanceGate } = require('../../hooks/usePerformanceGate');
    usePerformanceGate.mockReturnValue({ meetsThreshold: false, isLoading: false, systemMetrics: null });
    
    const { rerender } = renderWithProviders(<SkillsGalaxy />);
    
    // Should show fallback message
    expect(screen.getByText(/Your device may not support/i)).toBeInTheDocument();
  });

  it('renders 3D canvas when performance gate is true', () => {
    const { usePerformanceGate } = require('../../hooks/usePerformanceGate');
    usePerformanceGate.mockReturnValue({ meetsThreshold: true, isLoading: false, systemMetrics: null });
    
    renderWithProviders(<SkillsGalaxy />);
    
    expect(screen.getByTestId('canvas')).toBeInTheDocument();
  });

  it('handles component unmounting gracefully', () => {
    const { usePerformanceGate } = require('../../hooks/usePerformanceGate');
    usePerformanceGate.mockReturnValue({ meetsThreshold: true, isLoading: false, systemMetrics: null });
    
    const { unmount } = renderWithProviders(<SkillsGalaxy />);
    
    expect(() => unmount()).not.toThrow();
  });
});
