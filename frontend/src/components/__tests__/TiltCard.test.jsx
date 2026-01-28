import { render, screen } from '@testing-library/react';
import { renderWithProviders, mockMatchMedia } from '../../utils/testUtils';
import TiltCard from '../TiltCard';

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

// Mock motion/react to avoid framer-motion issues in tests
jest.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
  },
}));

describe('TiltCard', () => {
  beforeEach(() => {
    // Set up matchMedia mock before each test
    mockMatchMedia(false);
  });

  it('renders children content', () => {
    renderWithProviders(
      <TiltCard>
        <div>Test Content</div>
      </TiltCard>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = renderWithProviders(
      <TiltCard className="custom-class">
        <div>Content</div>
      </TiltCard>
    );
    
    const card = container.querySelector('.custom-class');
    expect(card).toBeInTheDocument();
  });

  it('renders with default props', () => {
    renderWithProviders(
      <TiltCard>
        <div>Content</div>
      </TiltCard>
    );
    
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('accepts tiltAmount prop', () => {
    const { container } = renderWithProviders(
      <TiltCard tiltAmount={20}>
        <div>Content</div>
      </TiltCard>
    );
    
    // Component should render without errors
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('accepts spotlightColor prop', () => {
    renderWithProviders(
      <TiltCard spotlightColor="rgba(255, 0, 0, 0.5)">
        <div>Content</div>
      </TiltCard>
    );
    
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('handles showGlare prop', () => {
    renderWithProviders(
      <TiltCard showGlare={false}>
        <div>Content</div>
      </TiltCard>
    );
    
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('handles showSpotlight prop', () => {
    renderWithProviders(
      <TiltCard showSpotlight={false}>
        <div>Content</div>
      </TiltCard>
    );
    
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});
