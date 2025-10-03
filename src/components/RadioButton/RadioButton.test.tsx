import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { RadioButton } from './RadioButton';

describe('RadioButton', () => {
  it('renders with text prop', () => {
    render(<RadioButton value="test" text="Test Radio" />);
    
    expect(screen.getByText('Test Radio')).toBeInTheDocument();
    expect(screen.getByDisplayValue('test')).toBeInTheDocument();
  });

  it('renders without text prop', () => {
    render(<RadioButton value="test" />);
    
    expect(screen.getByDisplayValue('test')).toBeInTheDocument();
    expect(screen.queryByText('Test Radio')).not.toBeInTheDocument();
  });

  it('can be disabled', () => {
    render(<RadioButton value="test" text="Test Radio" disabled />);
    
    const input = screen.getByDisplayValue('test');
    expect(input).toBeDisabled();
  });

  it('handles change events', () => {
    const handleChange = vi.fn();
    render(<RadioButton value="test" text="Test Radio" onChange={handleChange} />);
    
    const label = screen.getByText('Test Radio').closest('label');
    fireEvent.click(label!);
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('applies correct data attributes', () => {
    render(<RadioButton value="test" text="Test Radio" disabled />);
    
    const label = screen.getByText('Test Radio').closest('label');
    expect(label).toHaveAttribute('data-disabled', 'true');
    expect(label).toHaveAttribute('data-checked', 'false');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<RadioButton ref={ref} value="test" />);
    
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.value).toBe('test');
  });
});