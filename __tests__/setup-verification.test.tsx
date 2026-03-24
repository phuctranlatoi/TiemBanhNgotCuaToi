/**
 * Setup verification test
 * This test verifies that Jest and React Testing Library are configured correctly
 */

import { render, screen } from '@/lib/test-utils';

// Simple test component
function TestComponent() {
  return (
    <div>
      <h1>Test Setup</h1>
      <p>Testing infrastructure is working</p>
    </div>
  );
}

describe('Testing Infrastructure Setup', () => {
  it('should render a component', () => {
    render(<TestComponent />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('Test Setup');
  });

  it('should find text content', () => {
    render(<TestComponent />);
    
    const paragraph = screen.getByText('Testing infrastructure is working');
    expect(paragraph).toBeInTheDocument();
  });

  it('should support custom matchers from jest-dom', () => {
    render(<TestComponent />);
    
    const heading = screen.getByRole('heading');
    expect(heading).toBeVisible();
    expect(heading).toHaveTextContent(/Test/);
  });
});
