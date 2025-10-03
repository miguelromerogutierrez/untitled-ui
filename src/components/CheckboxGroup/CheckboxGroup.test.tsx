import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CheckboxGroup } from './CheckboxGroup';
import { CheckboxButton } from '../CheckboxButton/CheckboxButton';

describe('CheckboxGroup', () => {
  it('renders children correctly', () => {
    render(
      <CheckboxGroup>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
      </CheckboxGroup>
    );
    
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  it('handles multiple selection mode', () => {
    const handleChange = vi.fn();
    render(
      <CheckboxGroup value={['option2']} onChange={handleChange}>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
      </CheckboxGroup>
    );
    
    const option2Input = screen.getByDisplayValue('option2');
    expect(option2Input).toBeChecked();
    
    const option1Label = screen.getByText('Option 1').closest('label');
    fireEvent.click(option1Label!);
    
    expect(handleChange).toHaveBeenCalledWith(['option2', 'option1']);
  });

  it('handles uncontrolled mode with defaultValue', () => {
    render(
      <CheckboxGroup defaultValue={['option1']}>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
      </CheckboxGroup>
    );
    
    const option1Input = screen.getByDisplayValue('option1');
    expect(option1Input).toBeChecked();
  });

  it('applies disabled state to children', () => {
    render(
      <CheckboxGroup disabled>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
      </CheckboxGroup>
    );
    
    const option1Input = screen.getByDisplayValue('option1');
    const option2Input = screen.getByDisplayValue('option2');
    
    expect(option1Input).toBeDisabled();
    expect(option2Input).toBeDisabled();
  });

  it('handles keyboard navigation', () => {
    const handleChange = vi.fn();
    render(
      <CheckboxGroup onChange={handleChange}>
        <CheckboxButton value="option1" text="Option 1" />
        <CheckboxButton value="option2" text="Option 2" />
      </CheckboxGroup>
    );
    
    const checkboxGroup = screen.getByRole('group');
    fireEvent.keyDown(checkboxGroup, { key: ' ' });
    
    // Since no checkbox is initially focused, space should not trigger change
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('applies correct ARIA attributes', () => {
    render(
      <CheckboxGroup required>
        <CheckboxButton value="option1" text="Option 1" />
      </CheckboxGroup>
    );
    
    const checkboxGroup = screen.getByRole('group');
    expect(checkboxGroup).toHaveAttribute('aria-required', 'true');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <CheckboxGroup ref={ref}>
        <CheckboxButton value="option1" text="Option 1" />
      </CheckboxGroup>
    );
    
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});