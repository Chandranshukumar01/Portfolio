import { render, screen } from '@testing-library/react';
import ProjectMetrics from '../ProjectMetrics';

describe('ProjectMetrics', () => {
  it('renders default metrics when none provided', () => {
    render(<ProjectMetrics />);
    
    expect(screen.getByText('500+')).toBeInTheDocument();
    expect(screen.getByText('100/100')).toBeInTheDocument();
    expect(screen.getByText('99.9%')).toBeInTheDocument();
    expect(screen.getByText('< 2.5s')).toBeInTheDocument();
  });

  it('renders custom metrics when provided', () => {
    const metrics = {
      users: '1000+',
      performance: '95/100',
      uptime: '99.5%',
      loadTime: '< 1.8s'
    };
    
    render(<ProjectMetrics metrics={metrics} />);
    
    expect(screen.getByText('1000+')).toBeInTheDocument();
    expect(screen.getByText('95/100')).toBeInTheDocument();
    expect(screen.getByText('99.5%')).toBeInTheDocument();
    expect(screen.getByText('< 1.8s')).toBeInTheDocument();
  });

  it('renders optional impact metric when provided', () => {
    const metrics = {
      impact: 'Reduced churn by 15%'
    };
    
    render(<ProjectMetrics metrics={metrics} />);
    
    expect(screen.getByText('Reduced churn by 15%')).toBeInTheDocument();
    expect(screen.getByText('Impact')).toBeInTheDocument();
  });

  it('renders optional conversion metric when provided', () => {
    const metrics = {
      conversion: '+23%'
    };
    
    render(<ProjectMetrics metrics={metrics} />);
    
    expect(screen.getByText('+23%')).toBeInTheDocument();
    expect(screen.getByText('Conversion')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<ProjectMetrics className="custom-class" />);
    const metricsContainer = container.firstChild;
    
    expect(metricsContainer).toHaveClass('custom-class');
  });

  it('has proper accessibility attributes', () => {
    render(<ProjectMetrics />);
    
    const cards = screen.getAllByRole('generic');
    const metricCard = cards.find(card => 
      card.getAttribute('aria-label')?.includes('Users')
    );
    
    expect(metricCard).toHaveAttribute('aria-label', 'Users: 500+');
  });

  it('renders all metric labels', () => {
    render(<ProjectMetrics />);
    
    expect(screen.getByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Performance')).toBeInTheDocument();
    expect(screen.getByText('Uptime')).toBeInTheDocument();
    expect(screen.getByText('Load Time')).toBeInTheDocument();
  });
});
