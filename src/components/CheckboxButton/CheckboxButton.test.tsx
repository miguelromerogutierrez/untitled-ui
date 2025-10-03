import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CheckboxButton } from './CheckboxButton';

describe('CheckboxButton', () => {
  it('renders with text prop', () => {
    render(<CheckboxButton value="test" text="Test Checkbox" />);
    
    expect(screen.getByText('Test Checkbox')).toBeInTheDocument();
    expect(screen.getByDisplayValue('test')).toBeInTheDocument();
  });

  it('renders without text prop', () => {
    render(<CheckboxButton value="test" />);
    
    expect(screen.getByDisplayValue('test')).toBeInTheDocument();
    expect(screen.queryByText('Test Checkbox')).not.toBeInTheDocument();
  });

  it('can be disabled', () => {
    render(<CheckboxButton value="test" text="Test Checkbox" disabled />);
    
    const input = screen.getByDisplayValue('test');
    expect(input).toBeDisabled();
  });

  it('handles change events', () => {
    const handleChange = vi.fn();
    render(<CheckboxButton value="test" text="Test Checkbox" onChange={handleChange} />);
    
    const label = screen.getByText('Test Checkbox').closest('label');
    fireEvent.click(label!);
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('supports indeterminate state', () => {
    render(<CheckboxButton value="test" text="Test Checkbox" indeterminate />);
    
    const label = screen.getByText('Test Checkbox').closest('label');
    expect(label).toHaveAttribute('data-indeterminate', 'true');
  });

  it('applies correct data attributes', () => {
    render(<CheckboxButton value="test" text="Test Checkbox" disabled />);
    
    const label = screen.getByText('Test Checkbox').closest('label');
    expect(label).toHaveAttribute('data-disabled', 'true');
    expect(label).toHaveAttribute('data-checked', 'false');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<CheckboxButton ref={ref} value="test" />);
    
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.value).toBe('test');
  });
});