import { renderHook, act, waitFor } from '@testing-library/react';
import { usePerformanceGate } from '../usePerformanceGate';
import { mockMatchMedia } from '../../utils/testUtils';

// Helper to mock navigator properties properly
const mockNavigatorProperty = (property, value) => {
  Object.defineProperty(navigator, property, {
    writable: true,
    configurable: true,
    value: value,
  });
};

const unmockNavigatorProperty = (property) => {
  try {
    Object.defineProperty(navigator, property, {
      writable: true,
      configurable: true,
      value: undefined,
    });
  } catch (e) {
    // Property might not exist, ignore
  }
};

describe('usePerformanceGate', () => {
  beforeEach(() => {
    // Reset navigator mocks
    unmockNavigatorProperty('hardwareConcurrency');
    unmockNavigatorProperty('deviceMemory');
    unmockNavigatorProperty('connection');
  });

  it('returns false when reduced motion is preferred', () => {
    mockMatchMedia(true); // prefers-reduced-motion: reduce
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(false));
  });

  it('returns false when data saver is enabled', () => {
    mockMatchMedia(false);
    mockNavigatorProperty('connection', { saveData: true });
    mockNavigatorProperty('hardwareConcurrency', 8);
    mockNavigatorProperty('deviceMemory', 8);
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(false));
  });

  it('returns false when device has insufficient resources', () => {
    mockMatchMedia(false);
    mockNavigatorProperty('hardwareConcurrency', 2); // Less than 6
    mockNavigatorProperty('deviceMemory', 2); // Less than 4GB
    mockNavigatorProperty('connection', { effectiveType: '4g' });
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(false));
  });

  it('returns false when connection is slow', () => {
    mockMatchMedia(false);
    mockNavigatorProperty('hardwareConcurrency', 8);
    mockNavigatorProperty('deviceMemory', 8);
    mockNavigatorProperty('connection', { effectiveType: '2g' });
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(false));
  });

  it('returns true when device meets all requirements', () => {
    mockMatchMedia(false);
    mockNavigatorProperty('hardwareConcurrency', 8);
    mockNavigatorProperty('deviceMemory', 8);
    mockNavigatorProperty('connection', { effectiveType: '4g', saveData: false });
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(true));
  });

  it('handles missing navigator properties gracefully', () => {
    mockMatchMedia(false);
    // Don't set hardwareConcurrency or deviceMemory
    mockNavigatorProperty('connection', { effectiveType: '4g' });
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(false));
  });

  it('respects e2eForceCapability query param (high)', () => {
    mockMatchMedia(false);
    // Set low-end device
    mockNavigatorProperty('hardwareConcurrency', 2);
    mockNavigatorProperty('deviceMemory', 2);
    
    // Mock URL with query param
    const originalSearch = window.location.search;
    Object.defineProperty(window, 'location', {
      value: { search: '?e2eForceCapability=high' },
      writable: true,
      configurable: true,
    });
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(true)).finally(() => {
      // Restore
      Object.defineProperty(window, 'location', {
        value: { search: originalSearch },
        writable: true,
        configurable: true,
      });
    });
  });

  it('respects e2eForceCapability query param (low)', () => {
    mockMatchMedia(false);
    // Set high-end device
    mockNavigatorProperty('hardwareConcurrency', 8);
    mockNavigatorProperty('deviceMemory', 8);
    mockNavigatorProperty('connection', { effectiveType: '4g' });
    
    // Mock URL with query param
    const originalSearch = window.location.search;
    Object.defineProperty(window, 'location', {
      value: { search: '?e2eForceCapability=low' },
      writable: true,
      configurable: true,
    });
    
    const { result } = renderHook(() => usePerformanceGate());
    
    return waitFor(() => expect(result.current.meetsThreshold).toBe(false)).finally(() => {
      // Restore
      Object.defineProperty(window, 'location', {
        value: { search: originalSearch },
        writable: true,
        configurable: true,
      });
    });
  });
});
