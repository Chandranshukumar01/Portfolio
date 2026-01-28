import { render, screen } from '@testing-library/react';
import { renderWithProviders } from '../../utils/testUtils';
import Home from '../Home';
import { Suspense } from 'react';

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

// Mock KineticHero to avoid GSAP issues in tests
jest.mock('../../components/KineticHero', () => ({
  __esModule: true,
  default: () => <div data-testid="kinetic-hero">Kinetic Hero</div>
}));

// Mock AuroraBackground (lazy-loaded component)
jest.mock('../../components/AuroraBackground', () => ({
  __esModule: true,
  default: () => <div data-testid="aurora-background">Aurora Background</div>
}));

// Mock GatedLottie
jest.mock('../../components/GatedLottie', () => ({
  __esModule: true,
  default: () => <div data-testid="gated-lottie" />
}));

// Mock TiltCard
jest.mock('../../components/TiltCard', () => ({
  __esModule: true,
  default: ({ children }) => <div data-testid="tilt-card">{children}</div>
}));

// Mock Marquee components
jest.mock('../../components/Marquee', () => ({
  TechMarquee: () => <div data-testid="tech-marquee" />,
  TextMarquee: () => <div data-testid="text-marquee" />
}));

// Mock OptimizedImage
jest.mock('../../components/OptimizedImage', () => ({
  __esModule: true,
  default: ({ alt, ...props }) => <img data-testid="optimized-image" alt={alt} {...props} />
}));

describe('Home', () => {
  beforeEach(() => {
    window.requestIdleCallback = jest.fn((cb) => {
      cb();
      return 1;
    });
    window.cancelIdleCallback = jest.fn();
  });

  it('renders KineticHero component', async () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );
    
    expect(await screen.findByTestId('kinetic-hero')).toBeInTheDocument();
  });

  it('renders pathway cards', () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );
    
    // Should render pathway cards (Technical, Business, Integrated)
    expect(screen.getByText(/Technical Portfolio/i)).toBeInTheDocument();
    expect(screen.getByText(/Business Strategy Portfolio/i)).toBeInTheDocument();
    expect(screen.getByText(/Integrated Projects/i)).toBeInTheDocument();
  });

  it('renders featured project section when featured project exists', async () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );
    
    // Should show featured project name
    expect(await screen.findByText(/Customer Churn Prediction Engine/i)).toBeInTheDocument();
  });

  it('renders skills overview section', async () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );
    
    // Should show skills section
    expect(await screen.findByText(/Skills & Expertise/i)).toBeInTheDocument();
  });

  it('renders testimonials section', async () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );
    
    // Should show testimonials
    expect(await screen.findByText(/What People Say/i)).toBeInTheDocument();
  });

  it('renders CTA buttons for pathways', () => {
    renderWithProviders(
      <Suspense fallback={<div>Loading...</div>}>
        <Home />
      </Suspense>
    );
    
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
