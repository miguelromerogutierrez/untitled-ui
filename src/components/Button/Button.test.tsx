import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from './Button';
import { defaultTheme } from '@/theme/default/themes.css';

// Test wrapper with theme applied
const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <div className={defaultTheme}>
      {ui}
    </div>
  );
};

describe('Button', () => {
  it('renders children correctly', () => {
    renderWithTheme(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('applies the correct variant class', () => {
    renderWithTheme(<Button variant="secondary">Secondary Button</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('variants_secondary');
  });

  it('applies the correct size class', () => {
    renderWithTheme(<Button size="lg">Large Button</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('sizes_lg');
  });

  it('forwards additional props', () => {
    renderWithTheme(<Button disabled>Disabled Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('merges custom className', () => {
    renderWithTheme(<Button className="custom-class">Custom Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('applies base styles', () => {
    renderWithTheme(<Button>Base Button</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('base');
  });

  it('has correct display name', () => {
    expect(Button.displayName).toBe('Button');
  });

  it('supports all button variants', () => {
    const variants = ['primary', 'secondary', 'outline', 'success', 'warning', 'error'] as const;
    
    variants.forEach(variant => {
      const { unmount } = renderWithTheme(
        <Button variant={variant}>{variant} Button</Button>
      );
      const button = screen.getByRole('button');
      expect(button.className).toContain(`variants_${variant}`);
      unmount();
    });
  });

  it('supports all button sizes', () => {
    const sizes = ['sm', 'md', 'lg'] as const;
    
    sizes.forEach(size => {
      const { unmount } = renderWithTheme(
        <Button size={size}>{size} Button</Button>
      );
      const button = screen.getByRole('button');
      expect(button.className).toContain(`sizes_${size}`);
      unmount();
    });
  });

  it('uses default props when not specified', () => {
    renderWithTheme(<Button>Default Button</Button>);
    const button = screen.getByRole('button');
    
    // Should have primary variant and md size by default
    expect(button.className).toContain('variants_primary');
    expect(button.className).toContain('sizes_md');
  });

  it('works without theme wrapper (CSS variables not available)', () => {
    // This tests that the component renders even when theme variables aren't available
    render(<Button>No Theme Button</Button>);
    const button = screen.getByRole('button', { name: 'No Theme Button' });
    expect(button).toBeInTheDocument();
    expect(button.className).toContain('Button_base');
  });
});