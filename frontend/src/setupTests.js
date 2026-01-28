// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Mock window.matchMedia for all tests (used by ThemeContext and other components)
// This must be set up before any components try to use it
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: jest.fn().mockImplementation(query => ({
      matches: false, // Default to light mode
      media: query,
      onchange: null,
      addListener: jest.fn(), // deprecated
      removeListener: jest.fn(), // deprecated
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });

  // Mock ResizeObserver for components that use it
  global.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));

  // Mock IntersectionObserver for components that use it
  global.IntersectionObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));

  // Mock requestIdleCallback for performance-related tests
  global.requestIdleCallback = jest.fn((cb) => {
    setTimeout(cb, 0);
    return 1;
  });

  // Mock cancelIdleCallback
  global.cancelIdleCallback = jest.fn();

  if (typeof HTMLCanvasElement !== 'undefined') {
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      writable: true,
      configurable: true,
      value: jest.fn(() => null),
    });
  }

  // Mock navigator hardware/network APIs used by performance gating
  Object.defineProperty(window.navigator, 'hardwareConcurrency', {
    configurable: true,
    value: 4,
  });

  Object.defineProperty(window.navigator, 'deviceMemory', {
    configurable: true,
    value: 4,
  });

  Object.defineProperty(window.navigator, 'connection', {
    configurable: true,
    value: {
      effectiveType: '4g',
      saveData: false,
    },
  });
}

// Mock GSAP globally for all tests
jest.mock('gsap', () => require('./__mocks__/gsap'));
jest.mock('@gsap/react', () => require('./__mocks__/gsap').gsapReact);
jest.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {
    getAll: jest.fn(() => []),
    refresh: jest.fn(),
    kill: jest.fn(),
  },
}));

// Silence expected React warnings in tests
const originalConsoleError = console.error;
const originalConsoleLog = console.log;
console.error = (...args) => {
  const joined = args
    .map((arg) => (typeof arg === 'string' ? arg : String(arg)))
    .join(' ');
  if (
    joined.includes('viewTransition') ||
    joined.includes('viewtransition') ||
    joined.includes('incorrect casing') ||
    joined.includes('pointsMaterial') ||
    joined.includes('bufferGeometry') ||
    joined.includes('The tag <points> is unrecognized') ||
    joined.includes('The tag <group> is unrecognized') ||
    joined.includes('non-boolean attribute `transparent`') ||
    joined.includes('non-boolean attribute') ||
    joined.includes('emissiveIntensity') ||
    joined.includes('itemSize') ||
    (joined.includes('The tag <') && joined.includes('is unrecognized in this browser'))
  ) {
    return;
  }
  originalConsoleError(...args);
};

console.log = (...args) => {
  const joined = args
    .map((arg) => (typeof arg === 'string' ? arg : String(arg)))
    .join(' ');
  if (joined.includes('[PerformanceGate] Status')) {
    return;
  }
  originalConsoleLog(...args);
};
