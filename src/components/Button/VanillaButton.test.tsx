import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { VanillaButton } from './VanillaButton';
import { defaultTheme } from '@/theme/default/themes.css';

// Test wrapper with theme applied
const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <div className={defaultTheme}>
      {ui}
    </div>
  );
};

describe('VanillaButton', () => {
  it('renders children correctly', () => {
    renderWithTheme(<VanillaButton>Click me</VanillaButton>);
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('applies the correct variant class', () => {
    renderWithTheme(<VanillaButton variant="secondary">Secondary Button</VanillaButton>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('vanillaVariants_secondary');
  });

  it('applies the correct size class', () => {
    renderWithTheme(<VanillaButton size="lg">Large Button</VanillaButton>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('vanillaSizes_lg');
  });

  it('forwards additional props', () => {
    renderWithTheme(<VanillaButton disabled>Disabled Button</VanillaButton>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('merges custom className', () => {
    renderWithTheme(<VanillaButton className="custom-class">Custom Button</VanillaButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('applies base styles', () => {
    renderWithTheme(<VanillaButton>Base Button</VanillaButton>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('vanillaBase');
  });

  it('has correct display name', () => {
    expect(VanillaButton.displayName).toBe('VanillaButton');
  });

  it('supports all button variants', () => {
    const variants = ['primary', 'secondary', 'outline', 'success', 'warning', 'error'] as const;
    
    variants.forEach(variant => {
      const { unmount } = renderWithTheme(
        <VanillaButton variant={variant}>{variant} Button</VanillaButton>
      );
      const button = screen.getByRole('button');
      expect(button.className).toContain(`vanillaVariants_${variant}`);
      unmount();
    });
  });

  it('supports all button sizes', () => {
    const sizes = ['sm', 'md', 'lg'] as const;
    
    sizes.forEach(size => {
      const { unmount } = renderWithTheme(
        <VanillaButton size={size}>{size} Button</VanillaButton>
      );
      const button = screen.getByRole('button');
      expect(button.className).toContain(`vanillaSizes_${size}`);
      unmount();
    });
  });

  it('uses default props when not specified', () => {
    renderWithTheme(<VanillaButton>Default Button</VanillaButton>);
    const button = screen.getByRole('button');
    
    // Should have primary variant and md size by default
    expect(button.className).toContain('vanillaVariants_primary');
    expect(button.className).toContain('vanillaSizes_md');
  });

  it('works without theme wrapper (CSS variables not available)', () => {
    // This tests that the component renders even when theme variables aren't available
    render(<VanillaButton>No Theme Button</VanillaButton>);
    const button = screen.getByRole('button', { name: 'No Theme Button' });
    expect(button).toBeInTheDocument();
    expect(button.className).toContain('vanillaBase');
  });
});