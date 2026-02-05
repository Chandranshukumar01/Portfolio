/**
 * Test Utilities - Shared testing helpers
 * 
 * Provides common utilities for testing React components with providers
 */

import { render } from '@testing-library/react';
import { ThemeProvider } from '../context/ThemeContext';
import { BrowserRouter } from 'react-router-dom';

/**
 * Renders a component with all necessary providers
 * @param {ReactElement} ui - Component to render
 * @param {Object} options - Testing library options
 * @returns {Object} - Render result with utilities
 */
export const renderWithProviders = (ui, options = {}) => {
  const Wrapper = ({ children }) => (
    <BrowserRouter>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </BrowserRouter>
  );
  
  return render(ui, { wrapper: Wrapper, ...options });
};

/**
 * Creates a mock function that can be used in tests
 * @param {*} returnValue - Value to return when called
 * @returns {Function} - Mock function
 */
export const createMockFunction = (returnValue = undefined) => {
  const mockFn = jest.fn(() => returnValue);
  return mockFn;
};

/**
 * Waits for async operations to complete
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise} - Promise that resolves after delay
 */
export const wait = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Mocks window.matchMedia for testing media queries
 * @param {boolean} matches - Whether media query matches
 * @returns {Object} - Mock matchMedia
 */
export const mockMatchMedia = (matches = false) => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
      matches,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
};
