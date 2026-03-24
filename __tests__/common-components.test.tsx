import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import {
  Button,
  Input,
  Modal,
  Loading,
  ImageWithFallback,
} from '@/components/common';

// Mock IntersectionObserver
class MockIntersectionObserver {
  observe = jest.fn();
  disconnect = jest.fn();
  unobserve = jest.fn();
}

global.IntersectionObserver = MockIntersectionObserver as any;

describe('Button Component', () => {
  it('renders with children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('applies primary variant styles by default', () => {
    render(<Button>Primary</Button>);
    const button = screen.getByText('Primary');
    expect(button).toHaveClass('bg-primary');
  });

  it('applies secondary variant styles', () => {
    render(<Button variant="secondary">Secondary</Button>);
    const button = screen.getByText('Secondary');
    expect(button).toHaveClass('border-primary');
  });

  it('applies icon variant styles', () => {
    render(<Button variant="icon">Icon</Button>);
    const button = screen.getByText('Icon');
    expect(button).toHaveClass('bg-transparent');
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disables button when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByText('Disabled')).toBeDisabled();
  });

  it('shows loading state', () => {
    render(<Button isLoading>Loading</Button>);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('applies different sizes', () => {
    const { rerender } = render(<Button size="sm">Small</Button>);
    expect(screen.getByText('Small')).toHaveClass('text-sm');

    rerender(<Button size="lg">Large</Button>);
    expect(screen.getByText('Large')).toHaveClass('text-lg');
  });
});

describe('Input Component', () => {
  it('renders with label', () => {
    render(<Input label="Email" />);
    expect(screen.getByText('Email')).toBeInTheDocument();
  });

  it('shows required indicator', () => {
    render(<Input label="Name" required />);
    expect(screen.getByLabelText('required')).toBeInTheDocument();
  });

  it('displays error message', () => {
    render(<Input label="Email" error="Invalid email" />);
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('displays helper text', () => {
    render(<Input label="Password" helperText="Min 8 characters" />);
    expect(screen.getByText('Min 8 characters')).toBeInTheDocument();
  });

  it('applies error validation state', () => {
    render(<Input error="Error" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-red-500');
    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('applies success validation state', () => {
    render(<Input validationState="success" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-green-500');
  });

  it('handles input changes', () => {
    const handleChange = jest.fn();
    render(<Input onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test' } });
    expect(handleChange).toHaveBeenCalled();
  });

  it('disables input when disabled prop is true', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});

describe('Modal Component', () => {
  it('renders when open', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <p>Modal content</p>
      </Modal>
    );
    expect(screen.getByText('Modal content')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(
      <Modal isOpen={false} onClose={() => {}}>
        <p>Modal content</p>
      </Modal>
    );
    expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
  });

  it('displays title when provided', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} title="Test Modal">
        <p>Content</p>
      </Modal>
    );
    expect(screen.getByText('Test Modal')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Modal>
    );
    fireEvent.click(screen.getByLabelText('Close modal'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape key is pressed', () => {
    const handleClose = jest.fn();
    render(
      <Modal isOpen={true} onClose={handleClose}>
        <p>Content</p>
      </Modal>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when overlay is clicked', () => {
    const handleClose = jest.fn();
    const { container } = render(
      <Modal isOpen={true} onClose={handleClose} closeOnOverlayClick={true}>
        <p>Content</p>
      </Modal>
    );
    const overlay = container.firstChild as HTMLElement;
    fireEvent.click(overlay);
    expect(handleClose).toHaveBeenCalled();
  });

  it('does not close on overlay click when disabled', () => {
    const handleClose = jest.fn();
    const { container } = render(
      <Modal isOpen={true} onClose={handleClose} closeOnOverlayClick={false}>
        <p>Content</p>
      </Modal>
    );
    const overlay = container.firstChild as HTMLElement;
    fireEvent.click(overlay);
    expect(handleClose).not.toHaveBeenCalled();
  });

  it('applies different sizes', () => {
    const { rerender, container } = render(
      <Modal isOpen={true} onClose={() => {}} size="sm">
        <p>Small</p>
      </Modal>
    );
    const modal = container.querySelector('.max-w-sm');
    expect(modal).toBeInTheDocument();

    rerender(
      <Modal isOpen={true} onClose={() => {}} size="xl">
        <p>Extra Large</p>
      </Modal>
    );
    const modalXl = container.querySelector('.max-w-xl');
    expect(modalXl).toBeInTheDocument();
  });
});

describe('Loading Component', () => {
  it('renders spinner variant by default', () => {
    render(<Loading />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders dots variant', () => {
    render(<Loading variant="dots" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders pulse variant', () => {
    render(<Loading variant="pulse" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays loading text', () => {
    render(<Loading text="Loading data..." />);
    expect(screen.getByText('Loading data...')).toBeInTheDocument();
  });

  it('applies different sizes', () => {
    const { rerender } = render(<Loading size="sm" />);
    expect(screen.getByRole('status')).toHaveClass('w-4');

    rerender(<Loading size="lg" />);
    expect(screen.getByRole('status')).toHaveClass('w-12');
  });

  it('renders fullscreen when specified', () => {
    const { container } = render(<Loading fullScreen />);
    const fullscreenDiv = container.querySelector('.fixed');
    expect(fullscreenDiv).toBeInTheDocument();
  });
});

describe('ImageWithFallback Component', () => {
  it('renders with src and alt', () => {
    render(<ImageWithFallback src="/test.jpg" alt="Test image" priority />);
    const img = screen.getByAltText('Test image');
    expect(img).toBeInTheDocument();
  });

  it('shows loading skeleton initially', () => {
    render(<ImageWithFallback src="/test.jpg" alt="Test" priority />);
    const skeleton = document.querySelector('.animate-pulse');
    expect(skeleton).toBeInTheDocument();
  });

  it('calls onLoad when image loads', async () => {
    const handleLoad = jest.fn();
    render(
      <ImageWithFallback src="/test.jpg" alt="Test" onLoad={handleLoad} priority />
    );
    const img = screen.getByAltText('Test');
    fireEvent.load(img);
    await waitFor(() => {
      expect(handleLoad).toHaveBeenCalled();
    });
  });

  it('calls onError and uses fallback when image fails', async () => {
    const handleError = jest.fn();
    render(
      <ImageWithFallback
        src="/invalid.jpg"
        alt="Test"
        fallbackSrc="/fallback.jpg"
        onError={handleError}
        priority
      />
    );
    const img = screen.getByAltText('Test');
    fireEvent.error(img);
    await waitFor(() => {
      expect(handleError).toHaveBeenCalled();
    });
  });

  it('applies custom className', () => {
    render(
      <ImageWithFallback
        src="/test.jpg"
        alt="Test"
        className="custom-class"
        priority
      />
    );
    const img = screen.getByAltText('Test');
    expect(img).toHaveClass('custom-class');
  });
});
