import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Badge } from './Badge';
import { defaultTheme } from '@/theme/default/themes.css';

// Test wrapper with theme applied
const renderWithTheme = (ui: React.ReactElement) => {
  return render(
    <div className={defaultTheme}>
      {ui}
    </div>
  );
};

// Test icon component
const TestIcon = () => (
  <svg viewBox="0 0 16 16">
    <circle cx="8" cy="8" r="4" />
  </svg>
);

describe('Badge', () => {
  describe('Rendering', () => {
    it('renders text content correctly', () => {
      renderWithTheme(<Badge>Test Badge</Badge>);
      expect(screen.getByText('Test Badge')).toBeInTheDocument();
    });

    it('renders as span by default', () => {
      renderWithTheme(<Badge>Test Badge</Badge>);
      const badge = screen.getByText('Test Badge');
      expect(badge.tagName).toBe('SPAN');
    });

    it('renders as button when clickable', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      const badge = screen.getByText('Clickable');
      expect(badge.tagName).toBe('BUTTON');
    });

    it('renders with custom className', () => {
      renderWithTheme(<Badge className="custom-class">Test</Badge>);
      const badge = screen.getByText('Test');
      expect(badge).toHaveClass('custom-class');
    });
  });

  describe('Colors', () => {
    it('applies default gray color', () => {
      renderWithTheme(<Badge>Default</Badge>);
      const badge = screen.getByText('Default');
      expect(badge.className).toContain('colorVariants_gray');
    });

    it('applies primary color variant', () => {
      renderWithTheme(<Badge color="primary">Primary</Badge>);
      const badge = screen.getByText('Primary');
      expect(badge.className).toContain('colorVariants_primary');
    });

    it('applies all color variants correctly', () => {
      const colors = [
        'primary', 'gray', 'success', 'warning', 'error',
        'blueGray', 'blueLight', 'blue', 'indigo', 'purple',
        'pink', 'rose', 'orange'
      ] as const;

      colors.forEach(color => {
        const { unmount } = renderWithTheme(
          <Badge color={color}>{color} Badge</Badge>
        );
        const badge = screen.getByText(`${color} Badge`);
        expect(badge.className).toContain(`colorVariants_${color}`);
        unmount();
      });
    });
  });

  describe('Sizes', () => {
    it('applies default medium size', () => {
      renderWithTheme(<Badge>Default</Badge>);
      const badge = screen.getByText('Default');
      expect(badge.className).toContain('sizeVariants_md');
    });

    it('applies small size variant', () => {
      renderWithTheme(<Badge size="sm">Small</Badge>);
      const badge = screen.getByText('Small');
      expect(badge.className).toContain('sizeVariants_sm');
    });

    it('applies medium size variant', () => {
      renderWithTheme(<Badge size="md">Medium</Badge>);
      const badge = screen.getByText('Medium');
      expect(badge.className).toContain('sizeVariants_md');
    });

    it('applies large size variant', () => {
      renderWithTheme(<Badge size="lg">Large</Badge>);
      const badge = screen.getByText('Large');
      expect(badge.className).toContain('sizeVariants_lg');
    });

    it('applies all size variants correctly', () => {
      const sizes = ['sm', 'md', 'lg'] as const;

      sizes.forEach(size => {
        const { unmount } = renderWithTheme(
          <Badge size={size}>{size} Badge</Badge>
        );
        const badge = screen.getByText(`${size} Badge`);
        expect(badge.className).toContain(`sizeVariants_${size}`);
        unmount();
      });
    });
  });

  describe('Icon functionality', () => {

    it('renders icon only when no text provided', () => {
      renderWithTheme(<Badge><Badge.Icon data-testid="test-icon">{<TestIcon />}</Badge.Icon></Badge>);
      
      const icon = screen.getByTestId('test-icon');
      expect(icon).toBeInTheDocument();
      
      // Should not contain any text
      const badge = icon.closest('span');
      expect(badge?.textContent).toBe('');
    });

    it('applies correct icon size class', () => {
      renderWithTheme(<Badge><Badge.Icon data-testid="test-icon">{<TestIcon />}</Badge.Icon>With Icon</Badge>);
      const icon = screen.getByTestId('test-icon');
      expect(icon.className).toContain('icon');
    });
  });

  describe('Click functionality', () => {
    it('calls onClick when clicked', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      
      const badge = screen.getByText('Clickable');
      fireEvent.click(badge);
      
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('calls onClick on Enter key press', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      
      const badge = screen.getByText('Clickable');
      fireEvent.keyDown(badge, { key: 'Enter' });
      
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('calls onClick on Space key press', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      
      const badge = screen.getByText('Clickable');
      fireEvent.keyDown(badge, { key: ' ' });
      
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick on other key presses', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      
      const badge = screen.getByText('Clickable');
      fireEvent.keyDown(badge, { key: 'Tab' });
      
      expect(onClick).not.toHaveBeenCalled();
    });

    it('applies clickable styling when onClick is provided', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      
      const badge = screen.getByText('Clickable');
      expect(badge.className).toContain('clickable');
    });

    it('is focusable when clickable', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      
      const badge = screen.getByText('Clickable');
      expect(badge).toHaveAttribute('tabIndex', '0');
    });

    it('is not focusable when not clickable', () => {
      renderWithTheme(<Badge>Not Clickable</Badge>);
      
      const badge = screen.getByText('Not Clickable');
      expect(badge).not.toHaveAttribute('tabIndex');
    });
  });

  describe('Accessibility', () => {
    it('has button role when clickable', () => {
      const onClick = vi.fn();
      renderWithTheme(<Badge onClick={onClick}>Clickable</Badge>);
      
      const badge = screen.getByRole('button');
      expect(badge).toBeInTheDocument();
    });

    it('applies custom role when provided', () => {
      renderWithTheme(<Badge role="status">Status</Badge>);
      
      const badge = screen.getByRole('status');
      expect(badge).toBeInTheDocument();
    });

    it('applies custom aria-label when provided', () => {
      renderWithTheme(<Badge><Badge.Icon aria-label="Custom Label">{<TestIcon  />}</Badge.Icon></Badge>);
      
      const badge = screen.getByLabelText('Custom Label');
      expect(badge).toBeInTheDocument();
    });

    it('includes icon in badge with text', () => {
      renderWithTheme(<Badge><Badge.Icon data-testid="test-icon">{<TestIcon />}</Badge.Icon> With Text</Badge>);

      const icon = screen.getByTestId('test-icon');
      const badge = screen.getByText('With Text');
      expect(icon).toBeInTheDocument();
      expect(badge).toBeInTheDocument();
    });

  });

  describe('Edge cases', () => {
    it('handles empty children', () => {
      renderWithTheme(<Badge>{''}</Badge>);
      
      // Should render but be empty
      const badge = screen.getByText('', { selector: 'span' });
      expect(badge).toBeInTheDocument();
    });

    it('handles null children', () => {
      renderWithTheme(<Badge>{null}</Badge>);
      
      // Should render but be empty
      const badges = screen.getAllByText('', { selector: 'span' });
      expect(badges.length).toBeGreaterThan(0);
    });

    it('works without theme wrapper', () => {
      render(<Badge>No Theme</Badge>);
      
      const badge = screen.getByText('No Theme');
      expect(badge).toBeInTheDocument();
    });

    it('forwards ref correctly', () => {
      const ref = React.createRef<HTMLElement>();
      renderWithTheme(<Badge ref={ref}>Ref Badge</Badge>);
      
      expect(ref.current).toBeInstanceOf(HTMLElement);
      expect(ref.current?.textContent).toBe('Ref Badge');
    });

    it('has correct display name', () => {
      expect(Badge.displayName).toBe('Badge');
    });
  });

  describe('Combined functionality', () => {
    it('renders clickable badge with icon and text', () => {
      const onClick = vi.fn();
      renderWithTheme(
        <Badge 
          color="primary" 
          onClick={onClick}
          aria-label="Primary action"
        >
          <Badge.Icon data-testid="test-icon">{<TestIcon />}</Badge.Icon>
          Action
        </Badge>
      );
      
      const badge = screen.getByRole('button');
      const icon = screen.getByTestId('test-icon');
      
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveTextContent('Action');
      expect(icon).toBeInTheDocument();
      expect(badge.className).toContain('colorVariants_primary');
      expect(badge.className).toContain('clickable');
      expect(badge).toHaveAttribute('aria-label', 'Primary action');
      
      fireEvent.click(badge);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('renders badge with size and color combinations', () => {
      renderWithTheme(
        <Badge size="lg" color="success">Large Success</Badge>
      );
      
      const badge = screen.getByText('Large Success');
      expect(badge.className).toContain('sizeVariants_lg');
      expect(badge.className).toContain('colorVariants_success');
    });

    it('renders clickable badge with size, color, and icon', () => {
      const onClick = vi.fn();
      renderWithTheme(
        <Badge 
          size="sm"
          color="error" 
          onClick={onClick}
        >
          <Badge.Icon data-testid="test-icon">{<TestIcon />}</Badge.Icon>
          Remove
        </Badge>
      );
      
      const badge = screen.getByRole('button');
      expect(badge.className).toContain('sizeVariants_sm');
      expect(badge.className).toContain('colorVariants_error');
      expect(badge.className).toContain('clickable');
    });
  });
});