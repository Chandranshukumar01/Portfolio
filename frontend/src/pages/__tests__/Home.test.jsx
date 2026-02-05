import React, { Suspense } from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders, mockMatchMedia } from '../../test-utils/mockProviders';
import Home from '../Home';

// Setup global mocks
beforeAll(() => {
  mockMatchMedia();
});

// Mock dependencies
jest.mock('../../components/KineticHero', () => ({
  __esModule: true,
  default: () => <div data-testid="kinetic-hero">Kinetic Hero</div>
}));

jest.mock('../../components/AuroraBackground', () => ({
  __esModule: true,
  default: () => <div data-testid="aurora-background">Aurora Background</div>
}));

jest.mock('../../components/GatedLottie', () => ({
  __esModule: true,
  default: () => <div data-testid="gated-lottie" />
}));

jest.mock('../../components/TiltCard', () => ({
  __esModule: true,
  default: ({ children }) => <div data-testid="tilt-card">{children}</div>
}));

jest.mock('../../components/Marquee', () => ({
  TechMarquee: () => <div data-testid="tech-marquee" />,
  TextMarquee: () => <div data-testid="text-marquee" />
}));

jest.mock('../../components/OptimizedImage', () => ({
  __esModule: true,
  default: ({ alt, ...props }) => <img data-testid="optimized-image" alt={alt} {...props} />
}));

jest.mock('../../pages/HomeDeferredSections', () => ({
  __esModule: true,
  default: () => (
    <div data-testid="home-deferred-sections">
      <h2>Customer Churn Prediction Engine</h2>
      <h3>Skills & Expertise</h3>
      <h4>What People Say</h4>
    </div>
  )
}));

describe('Home', () => {
  beforeEach(() => {
    window.requestIdleCallback = jest.fn((cb) => {
      cb();
      return 1;
    });
    window.cancelIdleCallback = jest.fn();
  });

  it('renders StaticHero initially', async () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );

    // Check for StaticHero content (default fallback)
    expect(await screen.findByText(/Hi, I'm/i)).toBeInTheDocument();
    expect(screen.getByText(/Chandranshu/i)).toBeInTheDocument();
  });

  it('renders pathway cards', async () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );

    // Should render pathway cards (Technical, Business, Integrated)
    expect(await screen.findByText(/Technical Portfolio/i)).toBeInTheDocument();
    expect(screen.getByText(/Business Strategy Portfolio/i)).toBeInTheDocument();
    expect(screen.getByText(/Integrated Projects/i)).toBeInTheDocument();
  });

  it('renders CTA buttons for pathways', async () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );

    // Wait for content to load
    await screen.findByText(/Technical Portfolio/i);

    // Should have links to different pathways
    const links = screen.getAllByRole('link');
    const pathwayLinks = links.filter(link =>
      link.getAttribute('href')?.includes('/technical') ||
      link.getAttribute('href')?.includes('/business') ||
      link.getAttribute('href')?.includes('/integrated')
    );

    expect(pathwayLinks.length).toBeGreaterThan(0);
  });
});
